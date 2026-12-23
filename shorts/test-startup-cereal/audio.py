"""Synthesized upbeat startup music bed + SFX stems for 'The Cereal Boxes That Saved Airbnb' (13.94 s, 418 f)."""
import wave
import numpy as np

SR = 48000
DUR = 418 / 30.0  # matches voice.mp3 (13.94 s)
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
BPM = 114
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


MUSIC_STOP = 10.85  # dead-stop right before "and raised thirty thousand dollars to save Airbnb."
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

# Subtle tension drone under the reveal + bright payoff chord at 11.45s
dn = N - i1
td = np.arange(dn) / SR
drone = (np.sin(2 * np.pi * 65.4 * td) + 0.4 * np.sin(2 * np.pi * 98.0 * td)) * np.minimum(1, td / 0.3)
place(music, lp_fast(drone.astype(np.float32), 450), MUSIC_STOP, 0.14)

chord_t = np.arange(int(2.45 * SR)) / SR
pay_chord = sum(np.sin(2 * np.pi * midi(m) * chord_t) for m in [60, 64, 67, 72]) / 4.0
pay_chord *= np.minimum(1, chord_t / 0.05) * np.exp(-chord_t * 1.1)
place(music, pay_chord.astype(np.float32), 11.45, 0.45)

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
    n = int(0.85 * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 55 * t) * np.exp(-t * 3.5) * 0.7 + lp_fast(rng.standard_normal(n).astype(np.float32), 650) * np.exp(-t * 9) * 0.5).astype(np.float32)


def keys(t0, count=8):
    for k in range(count):
        n = int(0.03 * SR)
        t = np.arange(n) / SR
        click = hp_fast(rng.standard_normal(n).astype(np.float32) * np.exp(-t * 140), 1800) * 0.25
        place(sfx, click, t0 + k * 0.18, 0.7)


F = lambda f: f / 30.0
keys(0.35, 9)                         # late-night typing under hook
place(sfx, whoosh(0.4), F(166), 0.55) # cut to VC boardroom ("Investors laughed and passed.")
place(sfx, whoosh(0.4), F(226), 0.55) # cut to bright morning loft
place(sfx, ping(1760, 0.6), F(242), 0.7)  # lightbulb idea!
place(sfx, whoosh(0.35), F(288), 0.50)# push to cereal box macro
place(sfx, thunk(0.3), F(300), 0.95)  # SOLD OUT stamp slam (right on "sold out")
place(sfx, kaching(), F(306), 0.65)   # $40 sale chime
place(sfx, sting(), 10.88, 0.85)      # twist silence hit
place(sfx, whoosh(0.55), F(330), 0.65)# crane up to golden rooftop payoff
place(sfx, kaching(), F(348), 0.75)   # $30K bar chart rockets up

save_wav("music.wav", music)
save_wav("sfx.wav", sfx)
print(f"wrote music.wav + sfx.wav ({DUR:.2f}s @ {SR} Hz)")
