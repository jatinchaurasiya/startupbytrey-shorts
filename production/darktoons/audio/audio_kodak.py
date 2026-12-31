"""Retro-punchy 124 BPM synth bed + tight rapid-cut SFX for Kodak (#3).

Locked strictly to production/darktoons/work/kodak/phrases.json (44.02 s = 1320 f @ 30 fps).
Includes a 0.30s dead-air music drop right before "January 2012. Eastman Kodak filed for bankruptcy." (f983)
and a dramatic low brass/drone sting at f983.
"""
import argparse
import wave
import numpy as np

SR = 48000
DEFAULT_FRAMES = 1320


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
    t = np.arange(N, dtype=np.float32) / SR
    rng = np.random.default_rng(1975)

    def place(buf, start_s, sig, gain=1.0):
        i = int(round(start_s * SR))
        if i < 0 or i >= N:
            return
        m = min(len(sig), N - i)
        buf[i : i + m] += sig[:m] * gain

    def kick():
        L = int(0.18 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        f = 148.0 * np.exp(-tt * 28.0) + 46.0
        ph = 2 * np.pi * np.cumsum(f) / SR
        return (np.sin(ph) * np.exp(-tt * 15.0)).astype(np.float32)

    def hat():
        L = int(0.05 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        return (hp_fast(rng.standard_normal(L).astype(np.float32), 6800) * np.exp(-tt * 75.0) * 0.42).astype(np.float32)

    def bass_note(note, d=0.22):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        f = midi(note)
        sig = 0.65 * np.sin(2 * np.pi * f * tt) + 0.35 * np.tanh(2.1 * np.sin(2 * np.pi * f * tt))
        env = np.minimum(1.0, tt / 0.008) * np.exp(-tt * 5.8)
        return (lp_fast(sig, 580) * env).astype(np.float32)

    def synth_pluck(note, d=0.18):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        f = midi(note)
        sig = np.sin(2 * np.pi * f * tt) + 0.38 * np.sin(4 * np.pi * f * tt) + 0.14 * np.sin(6 * np.pi * f * tt)
        env = np.minimum(1.0, tt / 0.004) * np.exp(-tt * 12.0)
        return (sig * env * 0.36).astype(np.float32)

    def chord_sting(notes, d=2.0):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        sig = np.zeros(L, dtype=np.float32)
        for m in notes:
            f = midi(m)
            sig += np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(4 * np.pi * f * tt)
        env = np.minimum(1.0, tt / 0.03) * np.exp(-tt * 1.4)
        return (lp_fast(sig / len(notes), 1400) * env * 0.65).astype(np.float32)

    # ---------- Music Bed (124 BPM moody retro minor groove: D minor -> Bb -> C -> A) ----------
    music = np.zeros(N, dtype=np.float32)
    beat = 60.0 / 124.0
    prog = [50, 50, 46, 48]  # D3, D3, Bb2, C3
    kk = kick()
    ht = hat()
    # Dead-air drop right before "January 2012. Eastman Kodak filed for bankruptcy." (f972..983 = 32.40..32.77s)
    drop_s, drop_e = 972 / 30.0, 983 / 30.0

    b_idx = 0
    while b_idx * beat < dur - 0.1:
        bt = b_idx * beat
        if not (drop_s - 0.04 <= bt < drop_e):
            root = prog[(b_idx // 4) % len(prog)]
            place(music, bt, kk, 0.55)
            place(music, bt + beat * 0.5, ht, 0.32)
            place(music, bt, bass_note(root - 12, beat * 0.92), 0.42)
            arp = [0, 3, 7, 10][b_idx % 4]
            place(music, bt + beat * 0.25, synth_pluck(root + 12 + arp), 0.35)
        b_idx += 1

    # Hard mask dead air right before bankruptcy drop
    music[int(drop_s * SR) : int(drop_e * SR)] *= 0.0
    # Dramatic low D-minor bankruptcy sting at f983!
    place(music, 983 / 30.0, chord_sting([38, 45, 50, 53], 2.4), 0.85)
    # Warm reflective chord on final loop line
    place(music, 1186 / 30.0, chord_sting([50, 53, 57, 62], 2.2), 0.58)
    # Subtle fade-out last 0.25s
    fo = int(0.25 * SR)
    music[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)

    # ---------- SFX Stem (whooshes on cuts, camera shutter clicks, stamp slam, crash boom) ----------
    sfx = np.zeros(N, dtype=np.float32)

    def whoosh(d=0.22):
        L = int(d * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        n = hp_fast(lp_fast(rng.standard_normal(L).astype(np.float32), 2600), 280)
        env = np.sin(np.pi * tt / d) ** 1.7
        return (n * env * 0.55).astype(np.float32)

    def shutter():
        L = int(0.09 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        c1 = hp_fast(rng.standard_normal(L).astype(np.float32), 1900) * np.exp(-tt * 95.0)
        c2 = np.roll(c1, int(0.032 * SR)) * 0.6
        return ((c1 + c2) * 0.7).astype(np.float32)

    def slam():
        L = int(0.32 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        f = 120.0 * np.exp(-tt * 14.0) + 34.0
        tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9.0)
        burst = lp_fast(rng.standard_normal(L).astype(np.float32), 900) * np.exp(-tt * 28.0) * 0.55
        return (tone * 0.8 + burst).astype(np.float32)

    def ping(freq=1046.5):
        L = int(0.28 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        return (np.sin(2 * np.pi * freq * tt) * np.exp(-tt * 11.0) * 0.5).astype(np.float32)

    cut_frames = [119, 209, 275, 333, 450, 538, 636, 703, 734, 839, 956, 983, 1078, 1186]
    for cf in cut_frames:
        place(sfx, max(0.0, cf / 30.0 - 0.14), whoosh(0.22), 0.42)

    # Camera shutter clicks on invention & sketch reveals
    for sf in [138, 215, 345]:
        place(sfx, sf / 30.0, shutter(), 0.72)

    # Stamp & impact slams ("SHELVED", "A THREAT.", "JANUARY 2012")
    for sf in [464, 703, 983]:
        place(sfx, sf / 30.0, slam(), 0.88)

    # Subtle cash/profit ding on ~70% margin & loop start
    for sf in [545, 740, 1192]:
        place(sfx, sf / 30.0, ping(1174.6), 0.42)

    save_wav(f"{args.out}/music.wav", music)
    save_wav(f"{args.out}/sfx.wav", sfx)
    print(f"Wrote {args.out}/music.wav and {args.out}/sfx.wav ({args.frames} frames, {dur:.2f}s)")


if __name__ == "__main__":
    main()
