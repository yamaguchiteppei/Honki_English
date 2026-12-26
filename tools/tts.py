"""tools/speech.json の台本から audio/*.mp3 と data/audio.js（各文の開始・終了秒）を作る。

準備:
  pip install onnxruntime numpy num2words spacy misaki espeakng-loader phonemizer-fork
  python -m spacy download en_core_web_sm
  Kokoro v1.0 の ONNX 版（Apache-2.0）を取得:
  https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_0.tar.bz2
使い方:
  KOKORO_DIR=/path/to/model python tools/tts.py
"""
import hashlib, json, os, re, subprocess, sys
from multiprocessing import Pool
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
MODEL = Path(os.environ.get('KOKORO_DIR', ROOT / 'model'))
CACHE = Path(os.environ.get('TTS_CACHE', '/tmp/honki-tts-cache')); CACHE.mkdir(parents=True, exist_ok=True)
SR = 24000
# 話者番号と発音（米 / 英）
VOICES = {'W1': (3, False), 'W2': (21, True), 'W3': (2, False), 'M1': (16, False), 'M2': (26, True)}
ONES = 'zero one two three four five six seven eight nine ten eleven twelve'.split()

def clock(m):
    from num2words import num2words
    h, mi = int(m[1]), int(m[2])
    return num2words(h) + (" o'clock" if mi == 0 else (' oh ' if mi < 10 else ' ') + num2words(mi))

def norm(t):
    t = t.replace('’', "'").replace('—', ', ').replace('é', 'é')
    t = re.sub(r'(\d{1,2}):(\d\d)', clock, t)
    return t

_s = {}
def setup():
    import onnxruntime as ort
    from misaki import en, espeak
    o = ort.SessionOptions(); o.intra_op_num_threads = 1; o.inter_op_num_threads = 1
    _s['ort'] = ort.InferenceSession(str(MODEL / 'model.onnx'), o)
    _s['v'] = np.fromfile(MODEL / 'voices.bin', dtype=np.float32).reshape(-1, 510, 1, 256)
    _s['tok'] = {}
    for l in open(MODEL / 'tokens.txt', encoding='utf8'):
        l = l.rstrip('\n'); k, i = l.rsplit(' ', 1); _s['tok'][k] = int(i)
    _s['g'] = {b: en.G2P(trf=False, british=b, fallback=espeak.EspeakFallback(british=b)) for b in (False, True)}

def trim(a, keep=0.06):
    e = np.abs(a); th = max(0.006, e.max() * 0.012); i = np.where(e > th)[0]
    if not len(i): return a
    k = int(keep * SR); return a[max(0, i[0] - k): i[-1] + k * 2]

def raw(voice, text, speed, idx=None):
    sid, brit = VOICES[voice]
    ph, _ = _s['g'][brit](norm(text))
    miss = {c for c in ph if c not in _s['tok']}
    if miss: print('記号スキップ', miss, text, file=sys.stderr)
    ids = [_s['tok'][c] for c in ph if c in _s['tok']]
    x = np.array([[0, *ids, 0]], dtype=np.int64)
    a = _s['ort'].run(None, {'tokens': x, 'style': _s['v'][sid][idx or len(ids)], 'speed': np.array([speed], dtype=np.float32)})[0].squeeze()
    return trim(a)

# 1語だけの音声は不安定なので、音声認識で正しく聞き取れた設定（話し方の番号・速度）を使う
WV = ROOT / 'tools/word-voices.json'
WORD = json.loads(WV.read_text(encoding='utf8')) if WV.exists() else {}
def cut(voice, lead, w):
    """「Please repeat after me: 単語」と読ませ、最後の無音区間のあとだけを切り出す"""
    a = raw(voice, f'{lead}{w}.', .9)
    h = SR // 100; e = np.array([np.abs(a[i:i + h]).max() for i in range(0, len(a) - h, h)]); q = e < e.max() * .04
    runs, st = [], None
    for i, x in enumerate(q):
        if x and st is None: st = i
        if not x and st is not None: runs.append((i - st, st, i)); st = None
    runs = [r for r in runs if r[0] >= 6 and r[1] > 30 and len(q) - r[2] > 18]
    if not runs: return None
    return a, a[max(0, max(runs)[2] * h - SR // 25):]

def word(voice, w):
    idx, sp = WORD.get(w, [60, .92])
    a = cut(voice, sp, w)[1] if idx == 'carrier' else raw(voice, w + '.' if idx else w, sp, idx)
    return a * (0.89 / max(1e-3, np.abs(a).max()))

def synth(voice, text, speed):
    f = CACHE / (hashlib.sha1(f'{voice}|{text}|{speed}|2'.encode()).hexdigest() + '.npy')
    if f.exists(): return np.load(f)
    parts, cur = [], ''
    for s in re.split(r'(?<=[.!?])\s+', norm(text)):
        if len(cur) + len(s) > 260 and cur: parts.append(cur); cur = s
        else: cur = (cur + ' ' + s).strip()
    parts.append(cur); out = []
    for p in parts:
        out += [raw(voice, p, speed), np.zeros(int(.28 * SR), dtype=np.float32)]
    a = np.concatenate(out[:-1]); a = a * (0.89 / max(1e-3, np.abs(a).max()))
    np.save(f, a.astype(np.float32)); return a

def job(it):
    if not _s: setup()
    i = it['id']; vocab = i[0] == 'v'; gap = .45 if i.startswith('p3') else .4 if i.startswith('p4') else .8
    buf = [np.zeros(int(.15 * SR), dtype=np.float32)]; n = len(buf[0]); segs = []
    def push(a):
        nonlocal n; buf.append(a); n += len(a)
    for k, sg in enumerate(it['segs']):
        st = n
        if len(sg) > 2:
            push(synth(sg[0], f'{sg[2]}.', .9)); push(np.zeros(int(.3 * SR), dtype=np.float32))
        push(word(sg[0], sg[1]) if vocab and k % 2 == 0 else synth(sg[0], sg[1], 1.0))
        segs.append([round(max(0, st / SR - .03), 2), round(n / SR + .05, 2)]); push(np.zeros(int(gap * SR), dtype=np.float32))
    a = np.concatenate(buf); out = ROOT / 'audio' / f'{i}.mp3'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-18:TP=-2:LRA=11',
                    '-ar', str(SR), '-b:a', '40k', '-write_xing', '0', str(out)], input=a.tobytes(), check=True)
    print(i, round(n / SR, 1), flush=True); return i, segs

if __name__ == '__main__':
    items = json.load(open(ROOT / 'tools/speech.json', encoding='utf8'))
    if len(sys.argv) > 1: items = [x for x in items if re.match(sys.argv[1], x['id'])]
    with Pool(2) as p: res = dict(p.imap_unordered(job, items))
    f = ROOT / 'data/audio.js'; old = {}
    if f.exists(): old = json.loads(f.read_text().split('=', 1)[1].rstrip().rstrip(';'))
    old.update(res)
    f.write_text('window.HONKI_AUDIO=' + json.dumps(old, separators=(',', ':')) + ';\n')
    print('done', len(res))
