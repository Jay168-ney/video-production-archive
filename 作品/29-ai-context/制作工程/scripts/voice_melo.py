"""Local MeloTTS sid0 adapter; models and runtime remain outside the skill."""
import array
import os
from pathlib import Path
import sys
import wave

runtime = Path(os.environ.get('AI_KEPU_SHERPA_DIR', r'D:\sounds\pyvo'))
sys.path.insert(0, str(runtime))
import sherpa_onnx


def build_tts():
    base = Path(os.environ.get('AI_KEPU_MODEL_DIR', r'D:\sounds\vits-melo-zh-en\vits-melo-tts-zh_en'))
    required = ['model.onnx', 'tokens.txt', 'lexicon.txt', 'date.fst', 'number.fst', 'phone.fst', 'new_heteronym.fst']
    missing = [str(base / item) for item in required if not (base / item).is_file()]
    if missing or not (base / 'dict').is_dir():
        raise FileNotFoundError('MeloTTS model incomplete: ' + ', '.join(missing or [str(base / 'dict')]))
    config = sherpa_onnx.OfflineTtsConfig(
        model=sherpa_onnx.OfflineTtsModelConfig(
            vits=sherpa_onnx.OfflineTtsVitsModelConfig(
                model=str(base / 'model.onnx'), tokens=str(base / 'tokens.txt'),
                lexicon=str(base / 'lexicon.txt'), dict_dir=str(base / 'dict')),
            num_threads=2),
        rule_fsts=','.join(str(base / name) for name in required[3:]))
    engine = sherpa_onnx.OfflineTts(config)
    class PronunciationAdapter:
        def generate(self, text, **kwargs):
            # The bundled English lexicon maps the whole word AI to one syllable.
            # Speak both letter names with the same sid0 voice; visible text stays AI.
            return engine.generate(text.replace('AI', '诶爱'), **kwargs)
    return PronunciationAdapter()


def save_wav(filename, samples, sample_rate):
    values = [max(-32768, min(32767, round(float(v) * 32767))) for v in samples]
    with wave.open(str(filename), 'wb') as output:
        output.setnchannels(1)
        output.setsampwidth(2)
        output.setframerate(sample_rate)
        output.writeframes(array.array('h', values).tobytes())
