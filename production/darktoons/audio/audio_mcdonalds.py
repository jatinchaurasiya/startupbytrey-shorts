"""Tense courtroom-groove 122 BPM music bed + tight rapid-cut SFX for McDonald's Hot Coffee (#8).

Locked strictly to production/darktoons/work/mcdonalds/phrases.json (51.82 s = 1554 f @ 30 fps).
Includes a 0.30s dead-air music drop right before "Over 700 prior burn complaints." (f885)
plus gavel slams on "$800" (f695), "700+" (f885), "$2.7M" (f956), and "SETTLED" (f1143).
"""
import argparse
import wave
import numpy as np

SR = 48000
DEFAULT_FRAMES = 1554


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
    rng = np.random.default_rng(1992)

    def place(buf, start_s, sig, gain=1.0):
        i = int(round(start_s * SR))
        if i < 0 or i >= N:
            return
        m = min(len(sig), N - i)
        buf[i : i + m] += sig[:m] * gain

    def kick():
        L = int(0.18 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        f = 140.0 * np.exp(-tt * 26.0) + 44.0
        ph = 2 * np.pi * np.cumsum(f) / SR
        return (np.sin(ph) * np.exp(-tt * 14.0)).astype(np.float32)

    def hat():
        L = int(0.05 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        return (hp_fast(rng.standard_normal(L).astype(np.float32), 6500) * np.exp(-tt * 72.0) * 0.4).astype(np.float32)

    def bass_note(note, d=0.25):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        f = midi(note)
        sig = 0.65 * np.sin(2 * np.pi * f * tt) + 0.35 * np.tanh(2.0 * np.sin(2 * np.pi * f * tt))
        env = np.minimum(1.0, tt / 0.008) * np.exp(-tt * 5.2)
        return (lp_fast(sig, 540) * env).astype(np.float32)

    def pluck(note, d=0.2):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        f = midi(note)
        sig = np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(4 * np.pi * f * tt)
        env = np.minimum(1.0, tt / 0.005) * np.exp(-tt * 11.0)
        return (sig * env * 0.34).astype(np.float32)

    def chord_sting(notes, d=2.2):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        sig = np.zeros(L, dtype=np.float32)
        for m in notes:
            f = midi(m)
            sig += np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(4 * np.pi * f * tt)
        env = np.minimum(1.0, tt / 0.03) * np.exp(-tt * 1.45)
        return (lp_fast(sig / len(notes), 1350) * env * 0.68).astype(np.float32)

    # ---------- Music Bed (122 BPM dramatic E-minor -> C -> D -> B) ----------
    music = np.zeros(N, dtype=np.float32)
    beat = 60.0 / 122.0
    prog = [52, 52, 48, 50]  # E3, E3, C3, D3
    kk = kick()
    ht = hat()
    # Dead-air drop right before "Over 700 prior burn complaints." (f874..885)
    drop_s, drop_e = 874 / 30.0, 885 / 30.0

    b_idx = 0
    while b_idx * beat < dur - 0.1:
        bt = b_idx * beat
        if not (drop_s - 0.04 <= bt < drop_e):
            root = prog[(b_idx // 4) % len(prog)]
            place(music, bt, kk, 0.56)
            place(music, bt + beat * 0.5, ht, 0.3)
            place(music, bt, bass_note(root - 12, beat * 0.92), 0.44)
            arp = [0, 3, 7, 10][b_idx % 4]
            place(music, bt + beat * 0.25, pluck(root + 12 + arp), 0.34)
        b_idx += 1

    music[int(drop_s * SR) : int(drop_e * SR)] *= 0.0
    # Dramatic sting on "Over 700 prior burn complaints" (f885) & loop return (f1418)
    place(music, 885 / 30.0, chord_sting([40, 47, 52, 55], 2.2), 0.85)
    place(music, 1418 / 30.0, chord_sting([52, 55, 59, 64], 2.0), 0.55)
    fo = int(0.25 * SR)
    music[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)

    # ---------- SFX Stem (whooshes + courtroom gavel slams + warning dings) ----------
    sfx = np.zeros(N, dtype=np.float32)

    def whoosh(d=0.22):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        n = hp_fast(lp_fast(rng.standard_normal(L).astype(np.float32), 2500), 280)
        return (n * (np.sin(np.pi * tt / d) ** 1.7) * 0.54).astype(np.float32)

    def gavel():
        L = int(0.28 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        wood = np.sin(2 * np.pi * 165.0 * tt * np.exp(-tt * 4.0)) * np.exp(-tt * 14.0)
        knock = lp_fast(rng.standard_normal(L).astype(np.float32), 1100) * np.exp(-tt * 34.0) * 0.65
        return (wood * 0.8 + knock).astype(np.float32)

    def ping(freq=987.77):
        L = int(0.26 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        return (np.sin(2 * np.pi * freq * tt) * np.exp(-tt * 11.0) * 0.48).astype(np.float32)

    for cf in [119, 266, 315, 451, 586, 695, 733, 809, 885, 956, 1129, 1286, 1418]:
        place(sfx, max(0.0, cf / 30.0 - 0.14), whoosh(0.22), 0.4)

    # Gavel / stamp impacts
    for gf in [695, 885, 956, 1143]:
        place(sfx, gf / 30.0, gavel(), 0.9)

    # Warning pings
    for pf in [325, 460, 1424]:
        place(sfx, pf / 30.0, ping(1046.5), 0.42)

    save_wav(f"{args.out}/music.wav", music)
    save_wav(f"{args.out}/sfx.wav", sfx)
    print(f"Wrote {args.out}/music.wav and {args.out}/sfx.wav ({args.frames} frames, {dur:.2f}s)")


if __name__ == "__main__":
    main()
