"""High-energy 128 BPM music bed + tight rapid-cut SFX for Dropbox (#4).

Locked strictly to production/darktoons/work/dropbox/phrases.json (36.70 s = 1101 f @ 30 fps).
Includes a 0.25s dead-air music drop right before "Five thousand. To seventy-five thousand people." (f725)
per viral-shortform-storytelling.
"""
import argparse
import wave
import numpy as np

SR = 48000
DEFAULT_FRAMES = 1101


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
    rng = np.random.default_rng(2008)

    def place(buf, sig, t0, gain=1.0):
        i = int(t0 * SR)
        j = min(N, i + len(sig))
        if i < N and j > i:
            buf[i:j] += sig[: j - i] * gain

    music = np.zeros(N, dtype=np.float32)
    BPM = 128
    beat = 60.0 / BPM
    prog = [
        (48, [60, 64, 67]),
        (45, [57, 60, 64]),
        (41, [53, 57, 60]),
        (43, [55, 59, 62]),
    ]

    def pluck(f, d=0.20):
        n = int(d * SR)
        t = np.arange(n) / SR
        s = np.sin(2 * np.pi * f * t) + 0.42 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 16)
        return (s * np.minimum(1, t / 0.003) * np.exp(-t * 12)).astype(np.float32)

    def kick():
        n = int(0.18 * SR)
        t = np.arange(n) / SR
        f = 58 + 115 * np.exp(-t * 36)
        return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 13)).astype(np.float32)

    def hat():
        n = int(0.048 * SR)
        t = np.arange(n) / SR
        return hp_fast(rng.standard_normal(n).astype(np.float32) * np.exp(-t * 62), 6200) * 0.28

    def clap():
        n = int(0.09 * SR)
        t = np.arange(n) / SR
        return hp_fast(rng.standard_normal(n).astype(np.float32) * np.exp(-t * 38), 1600) * 0.24

    # Dead-air drop right before "Five thousand. To seventy-five thousand people." (f725)
    MUSIC_STOP = 716 / 30.0
    MUSIC_BACK = 750 / 30.0
    bar = 0
    tt = 0.0
    while tt < dur - 0.1:
        if MUSIC_STOP <= tt < MUSIC_BACK:
            tt = MUSIC_BACK
            continue
        root, ch = prog[bar % 4]
        for b in range(4):
            tb = tt + b * beat
            if MUSIC_STOP <= tb < MUSIC_BACK or tb >= dur:
                continue
            place(music, kick(), tb, 0.56 if b % 2 == 0 else 0.38)
            if b in (1, 3):
                place(music, clap(), tb, 0.45)
            place(music, hat(), tb + beat * 0.5, 0.38)
            place(music, pluck(midi(root), 0.22), tb, 0.34)
            place(music, pluck(midi(ch[b % 3]), 0.16), tb + beat * 0.5, 0.24)
            place(music, pluck(midi(ch[(b + 1) % 3] + 12), 0.12), tb + beat * 0.25, 0.14)
        bar += 1
        tt += beat * 4

    # Crisp silence pocket between MUSIC_STOP and MUSIC_BACK
    music[int(MUSIC_STOP * SR) : int(MUSIC_BACK * SR)] = 0.0

    # Payoff chord on "75,000 people" slam
    ct = np.arange(int(1.8 * SR)) / SR
    pay = sum(np.sin(2 * np.pi * midi(m) * ct) for m in [48, 55, 60, 64, 67]) / 5.0
    pay *= np.minimum(1, ct / 0.03) * np.exp(-ct * 1.4)
    place(music, pay.astype(np.float32), MUSIC_BACK, 0.45)

    sfx = np.zeros(N, dtype=np.float32)

    def whoosh(d=0.28):
        n = int(d * SR)
        t = np.arange(n) / SR
        return (lp_fast(rng.standard_normal(n).astype(np.float32), 2400) * np.sin(np.pi * t / d) ** 2 * 0.62).astype(np.float32)

    def snap():
        n = int(0.08 * SR)
        t = np.arange(n) / SR
        return (hp_fast(rng.standard_normal(n).astype(np.float32) * np.exp(-t * 95), 2200) * 0.55 + np.sin(2 * np.pi * 240 * t) * np.exp(-t * 50) * 0.45).astype(np.float32)

    def ping(f=1320, d=0.32):
        n = int(d * SR)
        t = np.arange(n) / SR
        return ((np.sin(2 * np.pi * f * t) + 0.48 * np.sin(2 * np.pi * f * 1.5 * t)) * np.exp(-t * 8.0) * 0.46).astype(np.float32)

    def thunk(d=0.34):
        n = int(d * SR)
        t = np.arange(n) / SR
        return (np.sin(2 * np.pi * (80 + 98 * np.exp(-t * 36)) * t) * np.exp(-t * 14) + lp_fast(rng.standard_normal(n).astype(np.float32), 1100) * np.exp(-t * 24) * 0.56).astype(np.float32)

    def kaching():
        return np.concatenate([ping(1568, 0.12), ping(2093, 0.44)]).astype(np.float32)

    def sting():
        n = int(0.55 * SR)
        t = np.arange(n) / SR
        return (np.sin(2 * np.pi * 55 * t) * np.exp(-t * 4.5) * 0.78 + lp_fast(rng.standard_normal(n).astype(np.float32), 680) * np.exp(-t * 11) * 0.5).astype(np.float32)

    F = lambda f: f / 30.0
    place(sfx, snap(), F(2), 0.7)            # instant frame-0 hook hit
    place(sfx, ping(1760, 0.30), F(14), 0.5) # 75K hook chime
    place(sfx, whoosh(), F(94), 0.68)        # MIT cutscene
    place(sfx, whoosh(), F(157), 0.68)       # USB drive cutscene
    place(sfx, whoosh(), F(234), 0.66)       # coding cutscene
    place(sfx, whoosh(), F(314), 0.68)       # debug room
    place(sfx, thunk(0.32), F(389), 0.96)    # CRASHED! slam
    place(sfx, whoosh(), F(446), 0.65)       # demo apt
    place(sfx, ping(1568, 0.25), F(532), 0.5)
    place(sfx, whoosh(), F(589), 0.65)       # Digg macro code
    place(sfx, snap(), F(631), 0.62)         # "Wait for the jump."
    place(sfx, whoosh(), F(648), 0.74)       # Earth lights explode
    place(sfx, sting(), F(716), 0.85)        # dead-air drop
    place(sfx, kaching(), F(752), 0.90)      # 75,000 SLAM!
    place(sfx, whoosh(), F(803), 0.65)
    place(sfx, ping(2093, 0.35), F(958), 0.55)
    place(sfx, whoosh(0.28), F(968), 0.72)   # loop transition

    save_wav(args.music_out, music)
    save_wav(args.sfx_out, sfx)
    print(f"wrote {args.music_out} + {args.sfx_out} ({dur:.2f}s @ {SR} Hz)")


if __name__ == "__main__":
    main()
