"""High-energy 128 BPM music bed + tight rapid-cut SFX stems for Craigslist v2 (42.672 s, 1280 f @ 30 fps).

Locked strictly to production/darktoons/work/craigslist_v2/phrases.json.
Mixed under craigslist_v2.mp3 via audio/mix.py (-6.0 dB gated RMS music, SFX peak <= 0.7x voice peak).
"""
import argparse
import wave
import numpy as np

SR = 48000
DEFAULT_FRAMES = 1280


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
    rng = np.random.default_rng(1995)

    def place(buf, sig, t0, gain=1.0):
        i = int(t0 * SR)
        j = min(N, i + len(sig))
        if i < N and j > i:
            buf[i:j] += sig[: j - i] * gain

    # ---------------- High-energy 128 BPM groove ----------------
    music = np.zeros(N, dtype=np.float32)
    BPM = 128
    beat = 60.0 / BPM
    prog = [
        (53, [65, 69, 72]),  # F
        (50, [62, 65, 69]),  # Dm
        (46, [58, 62, 65]),  # Bb
        (48, [60, 64, 67]),  # C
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
        return hp_fast(rng.standard_normal(n).astype(np.float32) * np.exp(-t * 62), 6200) * 0.30

    def clap():
        n = int(0.09 * SR)
        t = np.arange(n) / SR
        return hp_fast(rng.standard_normal(n).astype(np.float32) * np.exp(-t * 38), 1600) * 0.24

    # Dead-stop before "So did staying ugly kill it?" (f886)
    MUSIC_STOP = 886 / 30.0
    bar = 0
    tt = 0.0
    while tt < MUSIC_STOP:
        root, ch = prog[bar % 4]
        for b in range(4):
            tb = tt + b * beat
            if tb >= MUSIC_STOP:
                break
            place(music, kick(), tb, 0.56 if b % 2 == 0 else 0.38)
            if b in (1, 3):
                place(music, clap(), tb, 0.45)
            place(music, hat(), tb + beat * 0.5, 0.40)
            place(music, pluck(midi(root), 0.22), tb, 0.34)
            place(music, pluck(midi(ch[b % 3]), 0.16), tb + beat * 0.5, 0.24)
            place(music, pluck(midi(ch[(b + 1) % 3] + 12), 0.12), tb + beat * 0.25, 0.13)
        bar += 1
        tt += beat * 4

    i0 = max(0, int((MUSIC_STOP - 0.05) * SR))
    i1 = max(i0 + 1, int(MUSIC_STOP * SR))
    music[i0:i1] *= np.linspace(1, 0, i1 - i0)
    music[i1:] = 0.0

    # Tension drone under question + triumphant chord hit on "$1.03B*" + payoff chord on "ugly, fast, and profitable."
    dn = N - i1
    if dn > 0:
        td = np.arange(dn) / SR
        drone = (np.sin(2 * np.pi * 65.4 * td) + 0.42 * np.sin(2 * np.pi * 98.0 * td)) * np.minimum(1, td / 0.20)
        place(music, lp_fast(drone.astype(np.float32), 450), MUSIC_STOP, 0.15)

    ct1 = np.arange(int(1.8 * SR)) / SR
    rev_hit = sum(np.sin(2 * np.pi * midi(m) * ct1) for m in [53, 60, 65, 69]) / 4.0
    rev_hit *= np.minimum(1, ct1 / 0.02) * np.exp(-ct1 * 1.6)
    place(music, rev_hit.astype(np.float32), 927 / 30.0, 0.36)

    ct2 = np.arange(int(2.6 * SR)) / SR
    pay_chord = sum(np.sin(2 * np.pi * midi(m) * ct2) for m in [53, 57, 60, 65, 69, 72]) / 6.0
    pay_chord *= np.minimum(1, ct2 / 0.04) * np.exp(-ct2 * 1.0)
    place(music, pay_chord.astype(np.float32), 1206 / 30.0, 0.48)

    # ---------------- Punchy rapid-cut SFX ----------------
    sfx = np.zeros(N, dtype=np.float32)

    def whoosh(d=0.28):
        n = int(d * SR)
        t = np.arange(n) / SR
        return (lp_fast(rng.standard_normal(n).astype(np.float32), 2400) * np.sin(np.pi * t / d) ** 2 * 0.62).astype(np.float32)

    def snap():
        n = int(0.08 * SR)
        t = np.arange(n) / SR
        return (hp_fast(rng.standard_normal(n).astype(np.float32) * np.exp(-t * 95), 2200) * 0.55 + np.sin(2 * np.pi * 240 * t) * np.exp(-t * 50) * 0.45).astype(np.float32)

    def ping(f=1320, d=0.35):
        n = int(d * SR)
        t = np.arange(n) / SR
        return ((np.sin(2 * np.pi * f * t) + 0.48 * np.sin(2 * np.pi * f * 1.5 * t)) * np.exp(-t * 8.0) * 0.46).astype(np.float32)

    def thunk(d=0.32):
        n = int(d * SR)
        t = np.arange(n) / SR
        return (np.sin(2 * np.pi * (80 + 95 * np.exp(-t * 36)) * t) * np.exp(-t * 14) + lp_fast(rng.standard_normal(n).astype(np.float32), 1100) * np.exp(-t * 25) * 0.55).astype(np.float32)

    def kaching():
        return np.concatenate([ping(1568, 0.12), ping(2093, 0.44)]).astype(np.float32)

    def sting():
        n = int(0.75 * SR)
        t = np.arange(n) / SR
        return (np.sin(2 * np.pi * 55 * t) * np.exp(-t * 3.8) * 0.78 + lp_fast(rng.standard_normal(n).astype(np.float32), 680) * np.exp(-t * 9.5) * 0.52).astype(np.float32)

    F = lambda f: f / 30.0
    place(sfx, snap(), F(2), 0.7)                # instant frame-0 hook punch
    place(sfx, ping(1568, 0.30), F(10), 0.48)    # "billions" chime
    place(sfx, snap(), F(90), 0.65)              # "Plain blue links."
    place(sfx, snap(), F(123), 0.65)             # "White background."
    place(sfx, snap(), F(150), 0.65)             # "Zero banner ads."
    place(sfx, whoosh(0.28), F(184), 0.72)       # server-racks cutscene (~50 PEOPLE)
    place(sfx, ping(1760, 0.30), F(188), 0.55)
    place(sfx, whoosh(0.22), F(242), 0.60)       # "That was Craigslist."
    place(sfx, whoosh(0.28), F(274), 0.70)       # SF cable car cutscene
    place(sfx, snap(), F(341), 0.55)             # email_list cut
    place(sfx, whoosh(0.28), F(383), 0.72)       # first-server 1996 cutscene
    place(sfx, whoosh(0.24), F(439), 0.58)       # CRT track slide
    place(sfx, whoosh(0.30), F(502), 0.80)       # golden dot-com boom whip!
    place(sfx, ping(2093, 0.22), F(552), 0.52)   # pop-up 1
    place(sfx, ping(1864, 0.22), F(572), 0.52)   # pop-up 2
    place(sfx, ping(2349, 0.22), F(594), 0.50)   # pop-up 3
    place(sfx, whoosh(0.28), F(624), 0.68)       # advertisers knock cut
    place(sfx, thunk(0.34), F(744), 0.98)        # BIG "NO." stamp slam!
    place(sfx, snap(), F(765), 0.62)             # "No banners. No clutter."
    place(sfx, whoosh(0.30), F(806), 0.74)       # SF pyramid cutscene
    place(sfx, sting(), F(886), 0.92)            # dead-stop sting: "So did staying ugly kill it?"
    place(sfx, kaching(), F(927), 0.86)          # $100 bill cutscene "$1.03B*"
    place(sfx, whoosh(0.26), F(1017), 0.68)      # night studio hero reveal
    place(sfx, ping(1760, 0.30), F(1024), 0.52)
    place(sfx, snap(), F(1083), 0.56)            # dispute close-up
    place(sfx, whoosh(0.25), F(1144), 0.70)      # ironic dot-com flashback
    place(sfx, whoosh(0.30), F(1204), 0.75)      # Dutch roll twist reveal
    place(sfx, ping(2093, 0.45), F(1216), 0.60)  # payoff sparkle

    save_wav(args.music_out, music)
    save_wav(args.sfx_out, sfx)
    print(f"wrote {args.music_out} + {args.sfx_out} ({dur:.2f}s @ {SR} Hz)")


if __name__ == "__main__":
    main()
