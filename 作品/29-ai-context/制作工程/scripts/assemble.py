"""Mix local narration, an original chip score, and timeline-synced game cues."""
from pathlib import Path
import json
import wave

import numpy as np


ROOT = Path(__file__).resolve().parent.parent
RATE = 48000


def write_wav(path, signal):
    samples = np.round(np.clip(signal, -1, 1) * 32767).astype('<i2')
    with wave.open(str(path), 'wb') as out:
        out.setparams((1, 2, RATE, 0, 'NONE', 'not compressed'))
        out.writeframes(samples.tobytes())


def mix(timeline):
    length = round((timeline['seconds'] + 1.6) * RATE)
    voice = np.zeros(length)
    score = np.zeros(length)
    sfx = np.zeros(length)
    fps = timeline['fps']
    scenes = {s['id']: s for s in timeline['scenes']}

    def cue(scene, index):
        selected = scenes[scene]
        return (selected['from'] + selected['lines'][index]['from']) / fps

    def stamp(destination, at, samples):
        start = round(at * RATE)
        end = min(length, start + len(samples))
        if end > start:
            destination[start:end] += samples[:end - start]

    def note(destination, at, midi, dur, gain, timbre='pulse', fall=0):
        time = np.arange(round(dur * RATE)) / RATE
        freq = 440 * 2 ** ((midi-69)/12)
        phase = 2*np.pi*(freq*time + .5*fall*time*time)
        if timbre == 'triangle':
            wave_shape = (2/np.pi)*np.arcsin(np.sin(phase))
        else:
            wave_shape = (np.sin(phase)+.28*np.sin(3*phase)+.12*np.sin(5*phase))/1.4
        envelope = np.minimum(time/.009, 1) * np.minimum((dur-time)/.035, 1) * np.exp(-time*(5.5 if timbre=='pulse' else 1.1))
        stamp(destination, at, gain*wave_shape*envelope)

    for s in timeline['scenes']:
        for line in s['lines']:
            with wave.open(str(ROOT/line['src']), 'rb') as handle:
                assert handle.getframerate() == RATE and handle.getnchannels() == 1
                pcm = np.frombuffer(handle.readframes(handle.getnframes()),dtype='<i2') / 32768
            stamp(voice, (s['from'] + line['from']) / fps, pcm)

    phrases = {
        'intro': (45, [69,72,76,None,79,76,74,None,67,69,72,74,76,None,72,None]),
        'missing': (48, [72,None,76,79,76,None,74,76,67,72,None,74,76,None,79,None]),
        'send': (48, [72,76,79,None,81,79,76,None,74,76,79,81,84,None,79,None]),
        'window': (43, [67,70,None,67,65,None,63,65,67,None,70,72,70,67,None,65]),
        'conflict': (46, [70,None,74,77,74,72,None,70,67,70,None,72,74,77,None,74]),
        'clear': (48, [72,76,79,84,None,83,81,79,76,79,81,84,88,None,84,None])
    }
    for scene, (bass, phrase) in phrases.items():
        s=scenes[scene]
        start=s['from']/fps
        end=start+s['durationInFrames']/fps+(.9 if scene=='clear' else 0)
        beat=.235 if scene=='window' else .278
        for tick, at in enumerate(np.arange(start+.08,end-.23,beat)):
            melody = phrase[tick%len(phrase)]
            if melody is not None:
                note(score, at, melody, .225, .015 if scene=='window' else .019)
            if tick%4 in (0,2):
                chord_step=[0,0,5,7][(tick//8)%4]
                note(score, at, bass+chord_step, .37, .024, 'triangle')
            if tick%4==3:
                note(score, at, bass+19, .1, .009)

    def arp(at, pitches, gain=.047, step=.086):
        for i,pitch in enumerate(pitches):
            note(sfx,at+i*step,pitch,.19,gain)

    arp(.17,[60,67,72],.028)
    arp(cue('intro',1)+.34,[69,64,58],.046)
    for i in range(3):
        arp(cue('missing',1)+[.19,1.27,2.38][i],[71+i*2,79+i*2],.036)
    arp(cue('send',1)+1.57,[67,72,76,79],.052)
    for i in range(11):
        note(sfx,cue('window',0)+.67+i*.228,52+i,.12,.023,'triangle')
    note(sfx,cue('window',0)+3.42,47,.31,.058,'pulse',-115)
    arp(cue('window',1)+1.69,[65,72,74],.036)
    arp(cue('conflict',1)+.72,[60,53],.044)
    arp(cue('conflict',1)+1.93,[72,79],.044)
    arp(cue('clear',0)+.12,[65,69,72,77,81],.057,.112)
    arp(cue('clear',1)+.63,[79,84],.036)

    fade=np.minimum(1,np.arange(length)/(.28*RATE))*np.minimum(1,np.arange(length)[::-1]/(.72*RATE))
    mixed = voice + score*fade + sfx
    assert np.max(np.abs(mixed)) < 1, 'Mix clipping'
    out=ROOT/'output'
    out.mkdir(exist_ok=True)
    write_wav(out/'mix.wav', mixed)
    write_wav(out/'music.wav',score*fade)
    write_wav(out/'effects.wav',sfx)
    print(f'Mix {length/RATE:.3f}s, peak {np.max(np.abs(mixed)):.4f}')


if __name__=='__main__':
    mix(json.loads((ROOT/'timeline.json').read_text(encoding='utf-8')))
