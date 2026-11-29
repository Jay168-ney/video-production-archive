"""Choose a working headless shell and run checked HyperFrames production."""
import argparse
import json
import os
from pathlib import Path
import shutil
import subprocess


def pick_browser(explicit):
    options = [explicit, os.environ.get('HYPERFRAMES_BROWSER_PATH'), os.environ.get('PRODUCER_HEADLESS_SHELL_PATH')]
    cache = Path.home() / '.cache' / 'puppeteer' / 'chrome-headless-shell'
    if cache.exists():
        options.extend(sorted(cache.glob('*/chrome-headless-shell-win64/chrome-headless-shell.exe'), reverse=True))
    for value in options:
        if not value or not Path(value).is_file():
            continue
        try:
            subprocess.run([str(value), '--version'], check=True, capture_output=True, timeout=8)
            return str(Path(value).resolve())
        except (OSError, subprocess.SubprocessError):
            continue
    raise RuntimeError('No working chrome-headless-shell. Install one or pass --browser <binary>.')


def cli_path(project):
    local = project / 'node_modules' / 'hyperframes' / 'bin' / 'hyperframes.mjs'
    if local.exists():
        return local
    caches = [Path(os.environ.get('LOCALAPPDATA', '')) / 'npm-cache' / '_npx', Path.home() / 'AppData' / 'Local' / 'npm-cache' / '_npx']
    for cache in caches:
        for candidate in cache.glob('*/node_modules/hyperframes/bin/hyperframes.mjs'):
            data = json.loads(candidate.parents[1].joinpath('package.json').read_text(encoding='utf-8'))
            if data.get('version') == '0.8.41':
                return candidate
    raise RuntimeError('HyperFrames 0.8.41 unavailable. Run npm install in the project.')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--project', type=Path, required=True)
    parser.add_argument('--output', type=Path)
    parser.add_argument('--workers', type=int, default=4)
    parser.add_argument('--browser', type=Path)
    parser.add_argument('--check-only', action='store_true')
    args = parser.parse_args()
    project = args.project.resolve()
    if not (project / 'index.html').is_file():
        parser.error('Build index.html before checking or rendering.')
    if not 1 <= args.workers <= 8:
        parser.error('workers must be between 1 and 8')
    node = shutil.which('node')
    if not node:
        raise RuntimeError('Node.js is missing.')
    browser = pick_browser(args.browser)
    env = os.environ.copy()
    env['PRODUCER_HEADLESS_SHELL_PATH'] = browser
    env['HYPERFRAMES_BROWSER_PATH'] = browser
    cli = str(cli_path(project))
    result = subprocess.run([node, cli, 'check', '--json', '--snapshots'], cwd=project, env=env, capture_output=True, text=True, encoding='utf-8', errors='replace')
    start = result.stdout.find('{')
    if start < 0:
        raise RuntimeError('HyperFrames check did not return JSON: ' + result.stderr[-1600:])
    report = json.loads(result.stdout[start:])
    (project / 'check-report.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
    if result.returncode or not report.get('ok'):
        raise RuntimeError('Composition check failed. Read check-report.json before rendering.')
    print('HyperFrames check PASS', flush=True)
    if args.check_only:
        return
    timeline = json.loads((project / 'timeline.json').read_text(encoding='utf-8'))
    if timeline.get('visualOnly'):
        raise RuntimeError('Generate measured narration before delivering a video.')
    if args.output is None:
        parser.error('--output is required for video rendering')
    target = args.output.resolve()
    if target.exists():
        parser.error(f'Output exists; choose a sibling version: {target}')
    target.parent.mkdir(parents=True, exist_ok=True)
    log = project / 'render.log'
    with log.open('w', encoding='utf-8') as handle:
        subprocess.run([node, cli, 'render', '--output', str(target), '--fps', str(timeline['fps']), '--quality', 'standard', '--workers', str(args.workers)], cwd=project, env=env, stdout=handle, stderr=subprocess.STDOUT, check=True)
    print(f'Rendered {target}', flush=True)


if __name__ == '__main__':
    main()
