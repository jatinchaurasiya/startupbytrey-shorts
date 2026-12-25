"""Synthesized music bed + SFX stems for 'Side Projects That Outlived The Whole Company' (60.77 s, 1823 f)."""
import wave
import numpy as np

SR = 48000
DUR = 1823 / 30.0  # matches voice.mp3 (60.77 s)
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


MUSIC_STOP = 1655 / 30.0  # dead-stop right before "Glitch died in 2012." (twist)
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

i0 = int((MUSIC_STOP - 0.06) * SR)
i1 = int(MUSIC_STOP * SR)
music[i0:i1] *= np.linspace(1, 0, i1 - i0)
music[i1:] = 0.0

# Tension drone under the twist + payoff chord on the final line (f1710)
dn = N - i1
td = np.arange(dn) / SR
drone = (np.sin(2 * np.pi * 65.4 * td) + 0.4 * np.sin(2 * np.pi * 98.0 * td)) * np.minimum(1, td / 0.3)
place(music, lp_fast(drone.astype(np.float32), 450), MUSIC_STOP, 0.14)

chord_t = np.arange(int(3.4 * SR)) / SR
pay_chord = sum(np.sin(2 * np.pi * midi(m) * chord_t) for m in [60, 64, 67, 72]) / 4.0
pay_chord *= np.minimum(1, chord_t / 0.08) * np.exp(-chord_t * 0.9)
place(music, pay_chord.astype(np.float32), 1710 / 30.0, 0.42)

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
keys(0.35, 9)                              # late-night typing under hook
place(sfx, whoosh(0.4), F(180), 0.55)      # cut to bright loft ("second chance")
place(sfx, ping(1760, 0.6), F(200), 0.6)   # hopeful lift
place(sfx, whoosh(0.4), F(269), 0.55)      # cut to shutdown boardroom
place(sfx, thunk(0.3), F(300), 0.95)       # SHUT DOWN slam on "shut down Glitch"
place(sfx, whoosh(0.4), F(419), 0.50)      # players leaving
place(sfx, whoosh(0.4), F(506), 0.55)      # cut to bank board
place(sfx, kaching(), F(565), 0.55)        # $5M left chime
place(sfx, whoosh(0.4), F(665), 0.50)      # investors backed a game
place(sfx, whoosh(0.4), F(780), 0.55)      # "Except one thing."
place(sfx, ping(1760, 0.6), F(792), 0.7)   # lightbulb: the internal chat
place(sfx, ping(2093, 0.4), F(856), 0.6)   # first chat notification
place(sfx, ping(2093, 0.4), F(1028), 0.6)  # searchable messages ding
place(sfx, ping(1760, 0.4), F(1107), 0.55) # saved forever ding
keys(1167 / 30.0, 7)                       # living inside the tool
place(sfx, ping(2200, 0.6), F(1241), 0.7)  # dangerous question bulb
place(sfx, whoosh(0.5), F(1376), 0.6)      # release crane to rooftop
place(sfx, ping(1568, 0.5), F(1400), 0.65) # SLACK sign pop
place(sfx, kaching(), F(1502), 0.75)       # $1M sign slam / bars rocket
place(sfx, ping(2093, 0.5), F(1605), 0.55) # "just three days" sparkle
place(sfx, sting(), F(1655), 0.85)         # twist silence hit: "Glitch died in 2012."

save_wav("music.wav", music)
save_wav("sfx.wav", sfx)
print(f"wrote music.wav + sfx.wav ({DUR:.2f}s @ {SR} Hz)")
