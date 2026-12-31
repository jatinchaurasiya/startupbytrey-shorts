"""Upbeat 128 BPM indie-tech groove + crisp rapid-cut SFX for Airbnb Cereal Boxes (#11).

Locked strictly to production/darktoons/work/airbnb/phrases.json (43.42 s = 1302 f @ 30 fps).
Includes a 0.30s dead-air music drop right before "They handed him a box of Obama O's." (f954)
and a celebratory major chord on "$20,000 for 6%" (f1009).
"""
import argparse
import wave
import numpy as np

SR = 48000
DEFAULT_FRAMES = 1302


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
    rng = np.random.default_rng(2008)

    def place(buf, start_s, sig, gain=1.0):
        i = int(round(start_s * SR))
        if i < 0 or i >= N:
            return
        m = min(len(sig), N - i)
        buf[i : i + m] += sig[:m] * gain

    def kick():
        L = int(0.16 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        f = 152.0 * np.exp(-tt * 30.0) + 48.0
        return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 16.0)).astype(np.float32)

    def hat():
        L = int(0.045 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        return (hp_fast(rng.standard_normal(L).astype(np.float32), 7000) * np.exp(-tt * 80.0) * 0.4).astype(np.float32)

    def bass_note(note, d=0.22):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        f = midi(note)
        sig = 0.65 * np.sin(2 * np.pi * f * tt) + 0.35 * np.tanh(2.2 * np.sin(2 * np.pi * f * tt))
        return (lp_fast(sig, 620) * np.minimum(1.0, tt / 0.008) * np.exp(-tt * 6.0)).astype(np.float32)

    def pluck(note, d=0.18):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        f = midi(note)
        sig = np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(4 * np.pi * f * tt)
        return (sig * np.minimum(1.0, tt / 0.004) * np.exp(-tt * 12.0) * 0.36).astype(np.float32)

    def chord(notes, d=2.0):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        sig = np.zeros(L, dtype=np.float32)
        for m in notes:
            f = midi(m)
            sig += np.sin(2 * np.pi * f * tt) + 0.22 * np.sin(4 * np.pi * f * tt)
        return (lp_fast(sig / len(notes), 1600) * np.minimum(1.0, tt / 0.02) * np.exp(-tt * 1.5) * 0.65).astype(np.float32)

    # ---------- 128 BPM upbeat major groove: F -> C -> Dm -> Bb ----------
    music = np.zeros(N, dtype=np.float32)
    beat = 60.0 / 128.0
    prog = [53, 48, 50, 46]
    kk, ht = kick(), hat()
    drop_s, drop_e = 944 / 30.0, 954 / 30.0

    b_idx = 0
    while b_idx * beat < dur - 0.1:
        bt = b_idx * beat
        if not (drop_s - 0.04 <= bt < drop_e):
            root = prog[(b_idx // 4) % len(prog)]
            place(music, bt, kk, 0.56)
            place(music, bt + beat * 0.5, ht, 0.32)
            place(music, bt, bass_note(root - 12, beat * 0.9), 0.42)
            arp = [0, 4, 7, 12][b_idx % 4]
            place(music, bt + beat * 0.25, pluck(root + 12 + arp), 0.36)
        b_idx += 1

    music[int(drop_s * SR) : int(drop_e * SR)] *= 0.0
    # Payoff chords on "$20,000 for 6%" (f1009) and loop return (f1181)
    place(music, 1009 / 30.0, chord([53, 57, 60, 65], 2.2), 0.85)
    place(music, 1181 / 30.0, chord([53, 57, 60, 64], 2.0), 0.6)
    fo = int(0.25 * SR)
    music[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)

    # ---------- SFX Stem ----------
    sfx = np.zeros(N, dtype=np.float32)

    def whoosh(d=0.22):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        n = hp_fast(lp_fast(rng.standard_normal(L).astype(np.float32), 2600), 280)
        return (n * (np.sin(np.pi * tt / d) ** 1.7) * 0.54).astype(np.float32)

    def cash_ding():
        L = int(0.28 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        return ((np.sin(2 * np.pi * 1318.5 * tt) + 0.5 * np.sin(2 * np.pi * 1975.5 * tt)) * np.exp(-tt * 11.0) * 0.45).astype(np.float32)

    def slam():
        L = int(0.28 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        f = 130.0 * np.exp(-tt * 16.0) + 38.0
        return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 10.0) * 0.82).astype(np.float32)

    for cf in [101, 173, 327, 577, 634, 671, 787, 929, 955, 1010, 1078, 1181]:
        place(sfx, max(0.0, cf / 30.0 - 0.14), whoosh(0.22), 0.4)

    for sf in [634, 955, 1022]:
        place(sfx, sf / 30.0, slam(), 0.85)

    for df in [675, 1010, 1188]:
        place(sfx, df / 30.0, cash_ding(), 0.65)

    save_wav(f"{args.out}/music.wav", music)
    save_wav(f"{args.out}/sfx.wav", sfx)
    print(f"Wrote {args.out}/music.wav and {args.out}/sfx.wav ({args.frames} frames, {dur:.2f}s)")


if __name__ == "__main__":
    main()
