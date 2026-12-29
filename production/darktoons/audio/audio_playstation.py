"""High-energy 128 BPM synth-gaming music bed + tight rapid-cut SFX for PlayStation short (#10).

Locked strictly to production/darktoons/work/playstation/phrases.json (46.80 s = 1404 f @ 30 fps).
Mixed under playstation_v2.mp3 via audio/mix.py (-6.0 dB gated RMS music, SFX peak <= 0.7x voice peak).
"""
import argparse
import wave
import numpy as np

SR = 48000
DEFAULT_FRAMES = 1404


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
    rng = np.random.default_rng(1994)

    def place(buf, sig, t0, gain=1.0):
        i = int(t0 * SR)
        j = min(N, i + len(sig))
        if i < N and j > i:
            buf[i:j] += sig[: j - i] * gain

    # ---------------- 128 BPM retro-tech groove (Am - F - C - G) ----------------
    music = np.zeros(N, dtype=np.float32)
    BPM = 128
    beat = 60.0 / BPM
    prog = [
        (45, [57, 60, 64]),  # Am
        (41, [53, 57, 60]),  # F
        (48, [60, 64, 67]),  # C
        (43, [55, 59, 62]),  # G
    ]

    def synth_arp(f, d=0.18):
        n = int(d * SR)
        t = np.arange(n) / SR
        s = np.sin(2 * np.pi * f * t) + 0.35 * np.sign(np.sin(2 * np.pi * f * t)) * 0.25
        return (lp_fast(s.astype(np.float32), 2600) * np.minimum(1, t / 0.003) * np.exp(-t * 13)).astype(np.float32)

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

    # Dead-stop before "They almost fired the rebel engineer." (f1281)
    MUSIC_STOP = 1281 / 30.0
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
            place(music, synth_arp(midi(root), 0.22), tb, 0.34)
            place(music, synth_arp(midi(ch[b % 3]), 0.16), tb + beat * 0.5, 0.24)
            place(music, synth_arp(midi(ch[(b + 1) % 3] + 12), 0.12), tb + beat * 0.25, 0.14)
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
    pay_chord = sum(np.sin(2 * np.pi * midi(m) * ct) for m in [57, 60, 64, 69, 72]) / 5.0
    pay_chord *= np.minimum(1, ct / 0.04) * np.exp(-ct * 1.0)
    place(music, pay_chord.astype(np.float32), 1342 / 30.0, 0.5)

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
    place(sfx, whoosh(), F(96), 0.65)
    place(sfx, whoosh(), F(163), 0.72)         # Famicom cutscene
    place(sfx, ping(880, 0.18), F(175), 0.48)  # retro 8-bit beep nod
    place(sfx, ping(1174, 0.18), F(182), 0.48)
    place(sfx, snap(), F(231), 0.58)
    place(sfx, whoosh(), F(305), 0.70)
    place(sfx, whoosh(), F(373), 0.72)
    place(sfx, whoosh(), F(453), 0.72)         # SNES board cutscene
    place(sfx, ping(1760, 0.30), F(511), 0.62) # SPC700 chip reveal
    place(sfx, thunk(0.32), F(590), 0.88)      # "exploded"
    place(sfx, thunk(0.36), F(630), 0.98)      # "FIRE HIM!" slam
    place(sfx, whoosh(), F(695), 0.62)         # Ohga steps in
    place(sfx, thunk(0.32), F(782), 0.85)      # CES 1991 shock
    place(sfx, snap(), F(856), 0.58)
    place(sfx, snap(), F(935), 0.55)
    place(sfx, ping(1568, 0.35), F(992), 0.60) # GREEN LIGHT
    place(sfx, whoosh(0.30), F(1092), 0.78)    # PS1 console launch cutscene
    place(sfx, ping(2093, 0.38), F(1100), 0.62)
    place(sfx, whoosh(), F(1175), 0.68)        # Tokyo neon cutscene
    place(sfx, kaching(), F(1228), 0.86)       # 100M+ billboard
    place(sfx, sting(), F(1281), 0.94)         # dead-stop sting!
    place(sfx, whoosh(0.30), F(1340), 0.78)    # Dutch roll payoff
    place(sfx, ping(2093, 0.48), F(1352), 0.62)

    save_wav(args.music_out, music)
    save_wav(args.sfx_out, sfx)
    print(f"wrote {args.music_out} + {args.sfx_out} ({dur:.2f}s @ {SR} Hz)")


if __name__ == "__main__":
    main()
