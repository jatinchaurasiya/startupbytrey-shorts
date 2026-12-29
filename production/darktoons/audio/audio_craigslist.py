"""Synthesized music bed + SFX stems for 'Companies That Made Billions By Looking Cheap' (Craigslist, pick #9).

Locked strictly to production/darktoons/work/craigslist/phrases.json (53.376 s = 1601 f @ 30 fps).
Mixed under narration via audio/mix.py (-6.0 dB gated RMS for music, SFX peak <= 0.7x voice peak).
"""
import argparse
import wave
import numpy as np

SR = 48000
DEFAULT_FRAMES = 1601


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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--frames", type=int, default=DEFAULT_FRAMES)
    ap.add_argument("--music-out", default="music.wav")
    ap.add_argument("--sfx-out", default="sfx.wav")
    args = ap.parse_args()

    dur = args.frames / 30.0
    N = int(dur * SR)
    rng = np.random.default_rng(9)

    def place(buf, sig, t0, gain=1.0):
        i = int(t0 * SR)
        j = min(N, i + len(sig))
        if i < N and j > i:
            buf[i:j] += sig[: j - i] * gain

    music = np.zeros(N, dtype=np.float32)
    BPM = 118
    beat = 60.0 / BPM
    # Bright witty groove: F - Dm - Bb - C
    prog = [
        (53, [65, 69, 72]),
        (50, [62, 65, 69]),
        (46, [58, 62, 65]),
        (48, [60, 64, 67]),
    ]

    def pluck(f, d=0.25):
        n = int(d * SR)
        t = np.arange(n) / SR
        s = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 16)
        return (s * np.minimum(1, t / 0.004) * np.exp(-t * 11)).astype(np.float32)

    def kick():
        n = int(0.22 * SR)
        t = np.arange(n) / SR
        f = 54 + 98 * np.exp(-t * 34)
        return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12)).astype(np.float32)

    def hat():
        n = int(0.055 * SR)
        t = np.arange(n) / SR
        return hp_fast(rng.standard_normal(n).astype(np.float32) * np.exp(-t * 58), 5800) * 0.24

    # Dead-stop before "So did staying ugly kill it?" (f1123)
    MUSIC_STOP = 1123 / 30.0
    bar = 0
    tt = 0.0
    while tt < MUSIC_STOP:
        root, ch = prog[bar % 4]
        for b in range(4):
            tb = tt + b * beat
            if tb >= MUSIC_STOP:
                break
            place(music, kick(), tb, 0.44 if b % 2 == 0 else 0.20)
            place(music, hat(), tb + beat * 0.5, 0.32)
            place(music, pluck(midi(root), 0.30), tb, 0.30)
            place(music, pluck(midi(ch[b % 3]), 0.19), tb + beat * 0.5, 0.21)
        bar += 1
        tt += beat * 4

    i0 = max(0, int((MUSIC_STOP - 0.06) * SR))
    i1 = max(i0 + 1, int(MUSIC_STOP * SR))
    music[i0:i1] *= np.linspace(1, 0, i1 - i0)
    music[i1:] = 0.0

    # Tension drone under question + payoff chord on "Craigslist left it ugly, fast, and profitable." (f1513)
    dn = N - i1
    if dn > 0:
        td = np.arange(dn) / SR
        drone = (np.sin(2 * np.pi * 65.4 * td) + 0.38 * np.sin(2 * np.pi * 98.0 * td)) * np.minimum(1, td / 0.25)
        place(music, lp_fast(drone.astype(np.float32), 420), MUSIC_STOP, 0.14)

    chord_t = np.arange(int(3.2 * SR)) / SR
    pay_chord = sum(np.sin(2 * np.pi * midi(m) * chord_t) for m in [53, 57, 60, 65, 69]) / 5.0
    pay_chord *= np.minimum(1, chord_t / 0.06) * np.exp(-chord_t * 0.95)
    place(music, pay_chord.astype(np.float32), 1513 / 30.0, 0.42)

    sfx = np.zeros(N, dtype=np.float32)

    def whoosh(d=0.38):
        n = int(d * SR)
        t = np.arange(n) / SR
        return (lp_fast(rng.standard_normal(n).astype(np.float32), 1850) * np.sin(np.pi * t / d) ** 2 * 0.52).astype(np.float32)

    def ping(f=1320, d=0.45):
        n = int(d * SR)
        t = np.arange(n) / SR
        return ((np.sin(2 * np.pi * f * t) + 0.45 * np.sin(2 * np.pi * f * 1.5 * t)) * np.exp(-t * 7.0) * 0.42).astype(np.float32)

    def thunk(d=0.28):
        n = int(d * SR)
        t = np.arange(n) / SR
        return (np.sin(2 * np.pi * (82 + 72 * np.exp(-t * 36)) * t) * np.exp(-t * 15) + lp_fast(rng.standard_normal(n).astype(np.float32), 900) * np.exp(-t * 28) * 0.45).astype(np.float32)

    def kaching():
        return np.concatenate([ping(1568, 0.14), ping(2093, 0.52)]).astype(np.float32)

    def sting():
        n = int(0.85 * SR)
        t = np.arange(n) / SR
        return (np.sin(2 * np.pi * 55 * t) * np.exp(-t * 3.5) * 0.7 + lp_fast(rng.standard_normal(n).astype(np.float32), 620) * np.exp(-t * 9) * 0.48).astype(np.float32)

    F = lambda f: f / 30.0
    place(sfx, ping(1568, 0.35), F(12), 0.42)    # hook reveal
    place(sfx, whoosh(), F(115), 0.50)           # "Plain blue links."
    place(sfx, ping(1760, 0.30), F(161), 0.40)   # "White background."
    place(sfx, ping(1975, 0.30), F(196), 0.40)   # "Zero banner ads."
    place(sfx, ping(1568, 0.35), F(245), 0.48)   # "~50 employees" card pop
    place(sfx, whoosh(), F(325), 0.50)           # "That was Craigslist."
    place(sfx, whoosh(), F(498), 0.48)           # CRT push-in ("moved to the web in 1996")
    place(sfx, whoosh(), F(647), 0.58)           # "When the dot-com boom hit"
    place(sfx, ping(2093, 0.25), F(700), 0.42)   # pop-up ping 1
    place(sfx, ping(1864, 0.25), F(724), 0.42)   # pop-up ping 2
    place(sfx, whoosh(), F(792), 0.52)           # "Advertisers knocked..."
    place(sfx, thunk(0.32), F(938), 0.95)        # "NO." stamp slam on "said no."
    place(sfx, whoosh(), F(968), 0.46)           # "No banners. No clutter."
    place(sfx, sting(), F(1123), 0.85)           # dead-stop sting: "So did staying ugly kill it?"
    place(sfx, kaching(), F(1185), 0.78)         # "$1.03B*" estimated billboard pop
    place(sfx, ping(1760, 0.35), F(1202), 0.48)  # Craigslist logo lockup
    place(sfx, whoosh(), F(1440), 0.48)          # "Everyone else rebuilt..."
    place(sfx, ping(2093, 0.48), F(1513), 0.55)  # "ugly, fast, and profitable."

    save_wav(args.music_out, music)
    save_wav(args.sfx_out, sfx)
    print(f"wrote {args.music_out} + {args.sfx_out} ({dur:.2f}s @ {SR} Hz)")


if __name__ == "__main__":
    main()
