"""High-energy 128 BPM music bed + tight rapid-cut SFX for Blockbuster vs Netflix (#1).

Locked strictly to production/darktoons/work/netflix/phrases.json (41.59 s = 1248 f @ 30 fps).
Mixed under netflix_v2.mp3 via audio/mix.py (-6.0 dB gated RMS music, SFX peak <= 0.7x voice peak).
"""
import argparse
import wave
import numpy as np

SR = 48000
DEFAULT_FRAMES = 1248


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
    rng = np.random.default_rng(2000)

    def place(buf, sig, t0, gain=1.0):
        i = int(t0 * SR)
        j = min(N, i + len(sig))
        if i < N and j > i:
            buf[i:j] += sig[: j - i] * gain

    # ---------------- 128 BPM cinematic-tension groove (Dm - Bb - F - C) ----------------
    music = np.zeros(N, dtype=np.float32)
    BPM = 128
    beat = 60.0 / BPM
    prog = [
        (50, [62, 65, 69]),  # Dm
        (46, [58, 62, 65]),  # Bb
        (41, [53, 57, 60]),  # F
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
        return hp_fast(rng.standard_normal(n).astype(np.float32) * np.exp(-t * 62), 6200) * 0.28

    def clap():
        n = int(0.09 * SR)
        t = np.arange(n) / SR
        return hp_fast(rng.standard_normal(n).astype(np.float32) * np.exp(-t * 38), 1600) * 0.24

    # Dead-stop before "By September 2010, Blockbuster filed for bankruptcy." (f1056)
    MUSIC_STOP = 1056 / 30.0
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
            place(music, hat(), tb + beat * 0.5, 0.38)
            place(music, pluck(midi(root), 0.22), tb, 0.34)
            place(music, pluck(midi(ch[b % 3]), 0.16), tb + beat * 0.5, 0.24)
            place(music, pluck(midi(ch[(b + 1) % 3] + 12), 0.12), tb + beat * 0.25, 0.14)
        bar += 1
        tt += beat * 4

    i0 = max(0, int((MUSIC_STOP - 0.05) * SR))
    i1 = max(i0 + 1, int(MUSIC_STOP * SR))
    music[i0:i1] *= np.linspace(1, 0, i1 - i0)
    music[i1:] = 0.0

    dn = N - i1
    if dn > 0:
        td = np.arange(dn) / SR
        drone = (np.sin(2 * np.pi * 55.0 * td) + 0.42 * np.sin(2 * np.pi * 82.4 * td)) * np.minimum(1, td / 0.2)
        place(music, lp_fast(drone.astype(np.float32), 420), MUSIC_STOP, 0.16)

    ct = np.arange(int(2.4 * SR)) / SR
    pay_chord = sum(np.sin(2 * np.pi * midi(m) * ct) for m in [50, 57, 62, 65, 69]) / 5.0
    pay_chord *= np.minimum(1, ct / 0.04) * np.exp(-ct * 1.0)
    place(music, pay_chord.astype(np.float32), 1143 / 30.0, 0.5)

    # ---------------- Rapid-cut SFX ----------------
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
        n = int(0.75 * SR)
        t = np.arange(n) / SR
        return (np.sin(2 * np.pi * 55 * t) * np.exp(-t * 3.8) * 0.8 + lp_fast(rng.standard_normal(n).astype(np.float32), 680) * np.exp(-t * 9.5) * 0.52).astype(np.float32)

    F = lambda f: f / 30.0
    place(sfx, snap(), F(2), 0.7)
    place(sfx, thunk(0.32), F(88), 0.90)       # hook "bankrupt"
    place(sfx, whoosh(), F(116), 0.68)         # loft
    place(sfx, whoosh(), F(178), 0.70)         # DVD cutscene
    place(sfx, whoosh(), F(245), 0.60)
    place(sfx, whoosh(), F(304), 0.72)         # Dallas skyline cutscene
    place(sfx, whoosh(), F(369), 0.70)         # pitch room
    place(sfx, kaching(), F(395), 0.72)        # $50M offer
    place(sfx, whoosh(), F(494), 0.74)         # Blockbuster storefront cutscene
    place(sfx, whoosh(), F(559), 0.65)
    place(sfx, thunk(0.36), F(624), 0.98)      # "They passed." REJECTED slam!
    place(sfx, snap(), F(643), 0.60)
    place(sfx, whoosh(), F(728), 0.62)
    place(sfx, whoosh(0.30), F(844), 0.78)     # Netflix wins switch!
    place(sfx, ping(1568, 0.30), F(880), 0.55) # no late fees
    place(sfx, ping(1760, 0.30), F(917), 0.55) # subscriptions
    place(sfx, ping(2093, 0.36), F(950), 0.60) # streaming
    place(sfx, whoosh(), F(1004), 0.72)        # VHS tapes cutscene
    place(sfx, sting(), F(1056), 0.94)         # dead-stop sting: Sept 2010
    place(sfx, thunk(0.36), F(1096), 0.98)     # BANKRUPT stamp slam
    place(sfx, whoosh(0.30), F(1141), 0.78)    # Dutch roll payoff
    place(sfx, ping(2093, 0.48), F(1156), 0.62)

    save_wav(args.music_out, music)
    save_wav(args.sfx_out, sfx)
    print(f"wrote {args.music_out} + {args.sfx_out} ({dur:.2f}s @ {SR} Hz)")


if __name__ == "__main__":
    main()
