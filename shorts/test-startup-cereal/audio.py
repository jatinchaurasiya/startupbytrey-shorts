"""Synthesized upbeat startup music bed + SFX stems for 'The Cereal Boxes That Saved Airbnb' (10 s test)."""
import wave
import numpy as np

SR = 48000
DUR = 300 / 30.0  # 10.0 s
N = int(DUR * SR)
rng = np.random.default_rng(42)


def lp_fast(x, cutoff):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / (1 + (f / cutoff) ** 4)
    return np.fft.irfft(X, len(x)).astype(np.float32)


def hp_fast(x, cutoff):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 - 1 / (1 + (f / cutoff) ** 4)
    return np.fft.irfft(X, len(x)).astype(np.float32)


def place(buf, sig, t0, gain=1.0):
    i = int(t0 * SR)
    j = min(N, i + len(sig))
    if i < N and j > i:
        buf[i:j] += sig[: j - i] * gain


def save_wav(path, sig):
    peak = float(np.max(np.abs(sig)))
    if peak > 0.98:
        sig = sig * (0.98 / peak)
    pcm = (np.clip(sig, -1.0, 1.0) * 32767.0).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


midi = lambda m: 440.0 * 2.0 ** ((m - 69) / 12.0)

# ---------------- music ----------------
music = np.zeros(N, dtype=np.float32)
BPM = 116
beat = 60.0 / BPM
prog = [
    (48, [60, 64, 67]),  # C
    (45, [57, 60, 64]),  # Am
    (41, [53, 57, 60]),  # F
    (43, [55, 59, 62]),  # G
]


def marimba(f, dur=0.28):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 14)
    return (s * np.minimum(1, t / 0.004) * np.exp(-t * 10)).astype(np.float32)


def kick():
    n = int(0.24 * SR)
    t = np.arange(n) / SR
    f = 52 + 100 * np.exp(-t * 32)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11)).astype(np.float32)


def hat():
    n = int(0.06 * SR)
    t = np.arange(n) / SR
    return hp_fast(rng.standard_normal(n).astype(np.float32) * np.exp(-t * 55), 5500) * 0.25


MUSIC_STOP = 7.65  # dead-stop before payoff twist!
bar = 0
tt = 0.0
while tt < MUSIC_STOP:
    root, ch = prog[bar % 4]
    for b in range(4):
        tb = tt + b * beat
        if tb >= MUSIC_STOP:
            break
        place(music, kick(), tb, 0.45 if b % 2 == 0 else 0.22)
        place(music, hat(), tb + beat * 0.5, 0.35)
        place(music, marimba(midi(root), 0.32), tb, 0.30)
        place(music, marimba(midi(ch[b % 3]), 0.20), tb + beat * 0.5, 0.20)
    bar += 1
    tt += beat * 4

# Crisp fade at stop
i0 = int((MUSIC_STOP - 0.06) * SR)
i1 = int(MUSIC_STOP * SR)
music[i0:i1] *= np.linspace(1, 0, i1 - i0)
music[i1:] = 0.0

# Bright uplifting payoff chord at f=244 (~8.13 s)
chord_t = np.arange(int(1.85 * SR)) / SR
pay_chord = sum(np.sin(2 * np.pi * midi(m) * chord_t) for m in [60, 64, 67, 72]) / 4.0
pay_chord *= np.minimum(1, chord_t / 0.04) * np.exp(-chord_t * 1.4)
place(music, pay_chord.astype(np.float32), 8.13, 0.45)

# ---------------- sfx ----------------
sfx = np.zeros(N, dtype=np.float32)


def whoosh(d=0.42):
    n = int(d * SR)
    t = np.arange(n) / SR
    return (lp_fast(rng.standard_normal(n).astype(np.float32), 1800) * np.sin(np.pi * t / d) ** 2 * 0.55).astype(np.float32)


def ping(f=1320, d=0.55):
    n = int(d * SR)
    t = np.arange(n) / SR
    return ((np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t)) * np.exp(-t * 6.5) * 0.45).astype(np.float32)


def thunk(d=0.28):
    n = int(d * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * (85 + 70 * np.exp(-t * 36)) * t) * np.exp(-t * 15) + lp_fast(rng.standard_normal(n).astype(np.float32), 900) * np.exp(-t * 28) * 0.45).astype(np.float32)


def kaching():
    return np.concatenate([ping(1568, 0.14), ping(2093, 0.55)]).astype(np.float32)


def sting():
    n = int(0.8 * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 55 * t) * np.exp(-t * 3.5) * 0.7 + lp_fast(rng.standard_normal(n).astype(np.float32), 650) * np.exp(-t * 9) * 0.5).astype(np.float32)


def keys(t0, count=6):
    for k in range(count):
        n = int(0.03 * SR)
        t = np.arange(n) / SR
        click = hp_fast(rng.standard_normal(n).astype(np.float32) * np.exp(-t * 140), 1800) * 0.25
        place(sfx, click, t0 + k * 0.16, 0.7)


keys(0.2, 7)                  # late-night typing
place(sfx, whoosh(0.4), 1.92, 0.6)   # cut to bright loft
place(sfx, ping(1760, 0.6), 2.55, 0.7)  # lightbulb idea!
place(sfx, whoosh(0.35), 3.92, 0.55) # push to cereal box macro
place(sfx, thunk(0.3), 4.86, 0.95)   # SOLD OUT stamp slam (f=146)
place(sfx, kaching(), 5.05, 0.65)    # $40 sale chime
place(sfx, whoosh(0.35), 5.95, 0.5)  # cut to VC boardroom
place(sfx, sting(), 7.66, 0.85)      # twist silence hit
place(sfx, whoosh(0.55), 7.98, 0.65) # crane up to rooftop payoff
place(sfx, kaching(), 8.35, 0.75)    # $30K bar chart rockets up

save_wav("music.wav", music)
save_wav("sfx.wav", sfx)
print(f"wrote music.wav + sfx.wav ({DUR:.2f}s @ {SR} Hz)")
