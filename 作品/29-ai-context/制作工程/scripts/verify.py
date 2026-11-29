"""Verify the rendered MP4 and sample its actual image and audio."""
import argparse
import json
from pathlib import Path
import subprocess

import numpy as np
from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parent.parent


def run(*args):
    return subprocess.run(args, check=True, capture_output=True).stdout


def extract_pcm(file):
    data = run('ffmpeg', '-v', 'error', '-i', str(file), '-vn', '-ac', '1', '-ar', '48000', '-f', 'f32le', 'pipe:1')
    return np.frombuffer(data, dtype='<f4')


def correlate(reference, measured):
    x, y = reference[::4], measured[::4]
    fft_size = 1 << (len(x)+len(y)-1).bit_length()
    corr = np.fft.irfft(np.fft.rfft(y, fft_size)*np.conj(np.fft.rfft(x, fft_size)), fft_size)
    search = np.concatenate((corr[-600:], corr[:601]))
    lag = int(np.argmax(search))-600
    a = x[:len(x)-lag] if lag >= 0 else x[-lag:]
    b = y[lag:] if lag >= 0 else y[:len(y)+lag]
    return lag/12, np.dot(a,b)/(np.linalg.norm(a)*np.linalg.norm(b)+1e-9)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('video', type=Path)
    parser.add_argument('--report-dir', type=Path, default=ROOT/'output')
    args = parser.parse_args()
    video = args.video.resolve()
    out = args.report_dir.resolve()
    out.mkdir(parents=True, exist_ok=True)
    timeline = json.loads((ROOT/'timeline.json').read_text(encoding='utf-8'))
    meta = json.loads(run('ffprobe','-v','error','-show_streams','-show_format','-of','json',str(video)))
    visual = next(s for s in meta['streams'] if s['codec_type']=='video')
    sound = next(s for s in meta['streams'] if s['codec_type']=='audio')
    assert (visual['width'],visual['height'],visual['r_frame_rate'],visual['codec_name'])==(1920,1080,'30/1','h264')
    assert (sound['codec_name'],sound['sample_rate'])==('aac','48000')
    duration = float(meta['format']['duration'])
    assert abs(duration-timeline['seconds']-1.6)<.04
    run('ffmpeg','-xerror','-v','error','-i',str(video),'-f','null','-')
    reference, measured = extract_pcm(ROOT/'output/mix.wav'), extract_pcm(video)
    results=[]
    for cue in timeline['captions']:
        start, end = (round(cue[k]*48) for k in ('startMs','endMs'))
        lag, corr = correlate(reference[start:end],measured[start:end])
        results.append({'caption':cue['text'],'lag_ms':round(lag,3),'correlation':round(float(corr),5)})
    assert all(abs(x['lag_ms'])<33.34 and x['correlation']>.94 for x in results),results

    samples=[]
    for s in timeline['scenes']:
        t=(s['from']+s['lines'][1]['from']+round(s['lines'][1]['durationInFrames']*.82))/timeline['fps']
        samples.append((s['id'],t))
        if s['id']=='window':samples.append(('window-full',(s['from']+s['lines'][0]['from'])/timeline['fps']+4.21))
    samples.extend([('stage-wipe',timeline['scenes'][4]['from']/timeline['fps']+.09),('end',duration-.22)])
    stills=out/'final-stills'
    stills.mkdir(exist_ok=True)
    contact=Image.new('RGB',(1440,885),'#ECDABD')
    draw=ImageDraw.Draw(contact)
    for i,(name,t) in enumerate(samples):
        dest=stills/(name+'.jpg')
        run('ffmpeg','-y','-v','error','-ss',str(t),'-i',str(video),'-frames:v','1','-q:v','2',str(dest))
        img=Image.open(dest);img.thumbnail((480,270))
        x,y=i%3*480,i//3*295
        contact.paste(img,(x,y));draw.text((x+8,y+275),f'{name} {t:.2f}s',fill='#263B36')
    contact.save(out/'final-contact.jpg',quality=92)
    report={'ok':True,'duration':duration,'video':visual,'audio':sound,'full_decode':True,'cue_comparisons':results}
    (out/'final-check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
    print(f'PASS {duration:.3f}s, {len(results)} audio cues, lowest correlation {min(x["correlation"] for x in results):.4f}')


if __name__=='__main__':
    main()
