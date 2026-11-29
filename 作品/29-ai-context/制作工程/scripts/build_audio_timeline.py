"""Build sentence WAVs and a shared HyperFrames audio/caption timeline."""
import argparse
import hashlib
import importlib.util
import json
import math
from pathlib import Path
import subprocess
import wave


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--storyboard', type=Path, required=True)
    parser.add_argument('--work-dir', type=Path, required=True)
    parser.add_argument('--public-dir', type=Path, required=True)
    parser.add_argument('--timeline-dir', type=Path, required=True)
    parser.add_argument('--namespace', default='audio')
    parser.add_argument('--voice-helper', type=Path, default=Path(__file__).with_name('voice_melo.py'))
    parser.add_argument('--ffmpeg', default='ffmpeg')
    parser.add_argument('--fps', type=int, default=30)
    parser.add_argument('--speed', type=float, default=0.97)
    parser.add_argument('--atempo', type=float, default=1.0)
    parser.add_argument('--visual-only', action='store_true', help='Estimated silent timeline for static previews only')
    args = parser.parse_args()
    if args.fps <= 0 or args.speed <= 0 or not 0.5 <= args.atempo <= 2:
        parser.error('fps/speed must be positive and atempo must be between 0.5 and 2')
    if not args.namespace or '/' in args.namespace or '\\' in args.namespace or args.namespace in ('.', '..'):
        parser.error('namespace must be a single directory name')
    story = json.loads(args.storyboard.read_text(encoding='utf-8-sig'))
    if not isinstance(story, list) or not story:
        raise ValueError('storyboard must be a nonempty list')
    for scene in story:
        if not isinstance(scene.get('lines'), list) or not scene['lines'] or not all(isinstance(x, str) and x.strip() for x in scene['lines']):
            raise ValueError('each scene must have nonempty spoken lines')
    if not args.visual_only:
        spec = importlib.util.spec_from_file_location('ai_kepu_voice', args.voice_helper)
        voice = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(voice)
        tts = voice.build_tts()
    raw_dir = args.work_dir / 'audio-raw'
    audio_dir = args.public_dir / args.namespace
    for directory in (args.work_dir, raw_dir, audio_dir, args.timeline_dir):
        directory.mkdir(parents=True, exist_ok=True)
    scenes, captions, cursor = [], [], 0
    lead = round(args.fps * 0.4)
    gap = max(1, round(args.fps * 4 / 30))
    tail = max(1, round(args.fps * 8 / 30))
    for i, scene in enumerate(story):
        local, cues = lead, []
        for j, spoken in enumerate(scene['lines']):
            name = f'{i:02d}-{j:02d}'
            helper_hash = hashlib.sha256(args.voice_helper.read_bytes()).hexdigest()
            role = 'player' if (i, j) in {(0, 0), (4, 0)} else 'guide'
            speed = args.speed + (.04 if role == 'player' else 0)
            cache_key = f'{helper_hash}|sid0|{speed}|{spoken}'
            digest = hashlib.sha256(cache_key.encode()).hexdigest()[:12]
            raw = raw_dir / f'{name}-{digest}.wav'
            if not args.visual_only and not raw.exists():
                result = tts.generate(spoken, sid=0, speed=speed)
                voice.save_wav(str(raw), result.samples, result.sample_rate)
            target = audio_dir / f'{name}.wav'
            if args.visual_only:
                duration = max(1.2, len(spoken) / 5.5)
            else:
                with wave.open(str(raw), 'rb') as wav:
                    sample_rate = wav.getframerate()
                pitch = 1.065 if role == 'player' else .988
                effect = f'asetrate={round(sample_rate*pitch)},aresample=48000,atempo={args.atempo/pitch},loudnorm=I=-16:TP=-1.5:LRA=9'
                subprocess.run([args.ffmpeg, '-y', '-loglevel', 'error', '-i', str(raw), '-af', effect, '-ar', '48000', '-ac', '1', str(target)], check=True)
                with wave.open(str(target), 'rb') as wav:
                    duration = wav.getnframes() / wav.getframerate()
            frames = math.ceil(duration * args.fps)
            cues.append({'text': spoken, 'src': f'{args.namespace}/{name}.wav', 'from': local, 'durationInFrames': frames, 'index': j})
            captions.append({'text': spoken, 'startMs': (cursor + local) / args.fps * 1000, 'endMs': (cursor + local + frames) / args.fps * 1000, 'timestampMs': None, 'confidence': 1})
            local += frames + gap
            print(name, round(duration, 3), spoken, flush=True)
        total = max(round(args.fps * 3.5), local + tail)
        scenes.append({**scene, 'lines': cues, 'from': cursor, 'durationInFrames': total})
        cursor += total
    timeline = {'fps': args.fps, 'durationInFrames': cursor, 'seconds': cursor / args.fps, 'visualOnly': args.visual_only, 'scenes': scenes, 'captions': captions}
    data = json.dumps(timeline, ensure_ascii=False, indent=2)
    (args.work_dir / 'timeline.json').write_text(data, encoding='utf-8')
    (args.timeline_dir / 'timeline.json').write_text(data, encoding='utf-8')
    (args.timeline_dir / 'timeline.ts').write_text('export default ' + data + ';\n', encoding='utf-8')
    print('TOTAL_SECONDS', timeline['seconds'], flush=True)


if __name__ == '__main__':
    main()
