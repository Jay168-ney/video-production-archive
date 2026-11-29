"""Check WAV sample durations against scene/caption cues and export SRT."""
import argparse
import json
import math
from pathlib import Path
import wave


def require(condition, message):
    if not condition:
        raise ValueError(message)


def stamp(ms):
    ms = round(ms)
    hours, ms = divmod(ms, 3600000)
    minutes, ms = divmod(ms, 60000)
    seconds, ms = divmod(ms, 1000)
    return f'{hours:02}:{minutes:02}:{seconds:02},{ms:03}'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--timeline', type=Path, required=True)
    parser.add_argument('--public-dir', type=Path, required=True)
    parser.add_argument('--output-dir', type=Path, required=True)
    parser.add_argument('--name', default='视频')
    parser.add_argument('--max-seconds', type=float, default=180)
    args = parser.parse_args()
    require(Path(args.name).name == args.name and '/' not in args.name and '\\' not in args.name, 'name must not contain directories')
    t = json.loads(args.timeline.read_text(encoding='utf-8-sig'))
    require(not t.get('visualOnly'), 'Estimated visual-only timeline cannot certify audio synchronization')
    fps, captions = t['fps'], t['captions']
    require(fps > 0 and t['scenes'] and captions, 'empty or invalid timeline')
    k, cursor = 0, 0
    for scene in t['scenes']:
        require(scene['from'] == cursor and scene['durationInFrames'] > 0, 'scene gap, overlap or empty scene')
        cursor += scene['durationInFrames']
        previous_end = 0
        for cue in scene['lines']:
            with wave.open(str(args.public_dir / cue['src']), 'rb') as wav:
                require(wav.getnframes() > 0 and wav.getnchannels() == 1, 'empty or non-mono narration')
                duration = wav.getnframes() / wav.getframerate()
            require(cue['durationInFrames'] == math.ceil(duration * fps), 'cue duration differs from WAV samples')
            require(cue['from'] >= previous_end, 'audio overlap')
            previous_end = cue['from'] + cue['durationInFrames']
            require(previous_end <= scene['durationInFrames'], 'audio runs past scene end')
            require(k < len(captions), 'caption missing')
            caption = captions[k]
            require(caption['text'] == cue['text'], 'caption/narration text mismatch')
            start = (scene['from'] + cue['from']) / fps * 1000
            end = start + cue['durationInFrames'] / fps * 1000
            require(abs(caption['startMs'] - start) < 0.01 and abs(caption['endMs'] - end) < 0.01, 'caption/audio timing mismatch')
            require(not k or caption['startMs'] >= captions[k - 1]['endMs'], 'caption overlap')
            k += 1
    require(cursor == t['durationInFrames'] and k == len(captions), 'total frame/caption count mismatch')
    require(abs(t['seconds'] - cursor / fps) < 0.001, 'seconds/frame mismatch')
    require(t['seconds'] <= args.max_seconds, 'exceeds requested maximum duration')
    args.output_dir.mkdir(parents=True, exist_ok=True)
    srt = '\n\n'.join(f"{i + 1}\n{stamp(c['startMs'])} --> {stamp(c['endMs'])}\n{c['text']}" for i, c in enumerate(captions)) + '\n'
    (args.output_dir / f'{args.name}-字幕.srt').write_text(srt, encoding='utf-8-sig')
    report = {'audit': 'PASS', 'seconds': t['seconds'], 'fps': fps, 'scenes': len(t['scenes']), 'sentence_cues': k, 'scope': 'WAV samples, cue text, timing and scene boundaries; content and final render require inspection'}
    (args.output_dir / 'timing-audit.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps(report, ensure_ascii=False))


if __name__ == '__main__':
    main()
