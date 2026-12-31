"""Sleek 128 BPM synthwave-pop groove + crisp rapid-cut SFX for Instagram Burbn Pivot (#12).

Locked strictly to production/darktoons/work/instagram/phrases.json (47.28 s = 1418 f @ 30 fps).
Includes a 0.33s dead-air music drop right before Facebook's $1B exit (f1050..1061)
and shimmering major chord payoff at f1061.
"""
import argparse
import wave
import numpy as np

SR = 48000
DEFAULT_FRAMES = 1418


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
    ap.add_argument("--out", default=".")
    ap.add_argument("--frames", type=int, default=DEFAULT_FRAMES)
    args = ap.parse_args()

    dur = args.frames / 30.0
    N = int(round(dur * SR))
    rng = np.random.default_rng(2010)

    def place(buf, start_s, sig, gain=1.0):
        i = int(round(start_s * SR))
        if i < 0 or i >= N:
            return
        m = min(len(sig), N - i)
        buf[i : i + m] += sig[:m] * gain

    def kick():
        L = int(0.16 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        f = 156.0 * np.exp(-tt * 30.0) + 46.0
        return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 15.0)).astype(np.float32)

    def hat():
        L = int(0.045 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        return (hp_fast(rng.standard_normal(L).astype(np.float32), 7200) * np.exp(-tt * 82.0) * 0.42).astype(np.float32)

    def bass_note(note, d=0.22):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        f = midi(note)
        sig = 0.65 * np.sin(2 * np.pi * f * tt) + 0.35 * np.tanh(2.3 * np.sin(2 * np.pi * f * tt))
        return (lp_fast(sig, 640) * np.minimum(1.0, tt / 0.008) * np.exp(-tt * 6.0)).astype(np.float32)

    def pluck(note, d=0.18):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        f = midi(note)
        sig = np.sin(2 * np.pi * f * tt) + 0.42 * np.sin(4 * np.pi * f * tt)
        return (sig * np.minimum(1.0, tt / 0.004) * np.exp(-tt * 12.0) * 0.36).astype(np.float32)

    def chord(notes, d=2.2):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        sig = np.zeros(L, dtype=np.float32)
        for m in notes:
            f = midi(m)
            sig += np.sin(2 * np.pi * f * tt) + 0.24 * np.sin(4 * np.pi * f * tt)
        return (lp_fast(sig / len(notes), 1700) * np.minimum(1.0, tt / 0.02) * np.exp(-tt * 1.45) * 0.68).astype(np.float32)

    # ---------- 128 BPM synthwave groove: Am -> F -> C -> G ----------
    music = np.zeros(N, dtype=np.float32)
    beat = 60.0 / 128.0
    prog = [57, 53, 48, 55]
    kk, ht = kick(), hat()
    drop_s, drop_e = 1050 / 30.0, 1061 / 30.0

    b_idx = 0
    while b_idx * beat < dur - 0.1:
        bt = b_idx * beat
        if not (drop_s - 0.04 <= bt < drop_e):
            root = prog[(b_idx // 4) % len(prog)]
            place(music, bt, kk, 0.56)
            place(music, bt + beat * 0.5, ht, 0.32)
            place(music, bt, bass_note(root - 12, beat * 0.9), 0.43)
            arp = [0, 3, 7, 12][b_idx % 4]
            place(music, bt + beat * 0.25, pluck(root + 12 + arp), 0.36)
        b_idx += 1

    music[int(drop_s * SR) : int(drop_e * SR)] *= 0.0
    # Payoff chords on "$1 Billion" Facebook acquisition (f1061) & loop return (f1277)
    place(music, 1061 / 30.0, chord([48, 55, 60, 64], 2.4), 0.88)
    place(music, 1277 / 30.0, chord([57, 60, 64, 69], 2.0), 0.6)
    fo = int(0.25 * SR)
    music[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)

    # ---------- SFX Stem ----------
    sfx = np.zeros(N, dtype=np.float32)

    def whoosh(d=0.22):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        n = hp_fast(lp_fast(rng.standard_normal(L).astype(np.float32), 2600), 280)
        return (n * (np.sin(np.pi * tt / d) ** 1.7) * 0.52).astype(np.float32)

    def shutter():
        L = int(0.08 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        c1 = hp_fast(rng.standard_normal(L).astype(np.float32), 2000) * np.exp(-tt * 95.0)
        return (c1 * 0.72).astype(np.float32)

    def slam():
        L = int(0.28 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        f = 135.0 * np.exp(-tt * 16.0) + 38.0
        return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 10.0) * 0.82).astype(np.float32)

    def ping(freq=1318.5):
        L = int(0.26 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        return (np.sin(2 * np.pi * freq * tt) * np.exp(-tt * 11.0) * 0.48).astype(np.float32)

    for cf in [131, 180, 290, 367, 474, 547, 618, 752, 858, 1020, 1061, 1183, 1277]:
        place(sfx, max(0.0, cf / 30.0 - 0.14), whoosh(0.22), 0.4)

    for sf in [290, 752, 1061]:
        place(sfx, sf / 30.0, slam(), 0.85)

    for pf in [522, 862, 1065, 1284]:
        place(sfx, pf / 30.0, ping(1318.5), 0.5)

    for cf in [267, 526, 758]:
        place(sfx, cf / 30.0, shutter(), 0.7)

    save_wav(f"{args.out}/music.wav", music)
    save_wav(f"{args.out}/sfx.wav", sfx)
    print(f"Wrote {args.out}/music.wav and {args.out}/sfx.wav ({args.frames} frames, {dur:.2f}s)")


if __name__ == "__main__":
    main()
