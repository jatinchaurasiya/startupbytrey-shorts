"""High-stakes 124 BPM synth-jazz heist groove + crisp casino/jet SFX for FedEx (#13).

Locked strictly to production/darktoons/work/fedex/phrases.json (43.703 s = 1311 f @ 30 fps).
Includes a 0.37s dead-air music drop right before the twist (f848..859)
and a soaring major payoff chord on the $11M rescue (f1035).
"""
import argparse
import wave
import numpy as np

SR = 48000
DEFAULT_FRAMES = 1311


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


def add(buf, sig, t0, gain=1.0):
    i0 = int(round(t0 * SR))
    if i0 >= len(buf):
        return
    if i0 < 0:
        sig = sig[-i0:]
        i0 = 0
    n = min(len(sig), len(buf) - i0)
    buf[i0 : i0 + n] += sig[:n] * gain


def make_music(dur):
    n = int(round(dur * SR))
    out = np.zeros(n, dtype=np.float32)
    rng = np.random.default_rng(73)
    beat = 60.0 / 124.0
    bar = 4 * beat

    # Walking minor-blues heist bass (C minor -> F minor -> G7 -> Ab)
    roots = [65.41, 65.41, 87.31, 98.00, 103.83, 98.00, 87.31, 65.41]
    walk_ratios = [1.0, 1.189, 1.335, 1.498]
    chords = [
        [261.63, 311.13, 392.00, 466.16],
        [261.63, 311.13, 392.00, 466.16],
        [349.23, 415.30, 523.25, 622.25],
        [392.00, 493.88, 587.33, 698.46],
        [415.30, 523.25, 622.25, 783.99],
        [392.00, 493.88, 587.33, 698.46],
        [349.23, 415.30, 523.25, 622.25],
        [261.63, 329.63, 392.00, 523.25],
    ]

    t = 0.0
    b_idx = 0
    while t < dur:
        root = roots[b_idx % len(roots)]
        ch = chords[b_idx % len(chords)]

        # Warm electric piano stab on beats 1 and 2.5
        for off, g in [(0.0, 0.085), (1.5 * beat, 0.06), (3.0 * beat, 0.05)]:
            L = int(beat * 1.1 * SR)
            lt = np.arange(L, dtype=np.float32) / SR
            env = np.exp(-lt * 4.8)
            pad = sum(np.sin(2 * np.pi * f * lt) + 0.25 * np.sin(4 * np.pi * f * lt) for f in ch) / len(ch)
            add(out, (pad * env).astype(np.float32), t + off, g)

        # Walking bassline
        for q in range(4):
            bf = root * walk_ratios[q]
            L = int(beat * 0.92 * SR)
            lt = np.arange(L, dtype=np.float32) / SR
            env = (1 - np.exp(-lt * 90)) * np.exp(-lt * 5.2)
            bass = np.sin(2 * np.pi * bf * lt) + 0.35 * np.sin(4 * np.pi * bf * lt)
            add(out, (bass * env).astype(np.float32), t + q * beat, 0.22)

            # Snappy kick on 1 & 3
            if q in (0, 2):
                kL = int(0.14 * SR)
                kt = np.arange(kL, dtype=np.float32) / SR
                kf = 125 * np.exp(-kt * 28) + 46
                kick = np.sin(2 * np.pi * np.cumsum(kf) / SR) * np.exp(-kt * 22)
                add(out, kick.astype(np.float32), t + q * beat, 0.32)

            # Crisp rim/snare on 2 & 4
            if q in (1, 3):
                sL = int(0.09 * SR)
                st = np.arange(sL, dtype=np.float32) / SR
                sn = hp_fast(rng.standard_normal(sL).astype(np.float32), 1400) * np.exp(-st * 36)
                add(out, sn, t + q * beat, 0.14)

            # Swung hi-hat eighths
            for sub in (0.0, 0.62 * beat):
                hL = int(0.035 * SR)
                ht = np.arange(hL, dtype=np.float32) / SR
                hat = hp_fast(rng.standard_normal(hL).astype(np.float32), 6200) * np.exp(-ht * 85)
                add(out, hat, t + q * beat + sub, 0.045)

        t += bar
        b_idx += 1

    # Hard dead-air twist drop at f848..859 (28.267s .. 28.633s)
    d0 = int(848 / 30.0 * SR)
    d1 = int(859 / 30.0 * SR)
    out[d0:d1] = 0.0
    # Smooth tiny ramp on cut edges
    rf = int(0.008 * SR)
    if d0 > rf:
        out[d0 - rf : d0] *= np.linspace(1, 0, rf, dtype=np.float32)
    if d1 + rf < n:
        out[d1 : d1 + rf] *= np.linspace(0, 1, rf, dtype=np.float32)

    # Low suspense hit on twist return (f859)
    L = int(1.0 * SR)
    lt = np.arange(L, dtype=np.float32) / SR
    sting = (np.sin(2 * np.pi * 65.41 * lt) + 0.5 * np.sin(2 * np.pi * 130.81 * lt)) * np.exp(-lt * 2.5)
    add(out, sting.astype(np.float32), 859 / 30.0, 0.34)

    # Soaring C-major triumph chord on $11M rescue (f1035)
    Lt = int(2.6 * SR)
    tt = np.arange(Lt, dtype=np.float32) / SR
    triumph = sum(np.sin(2 * np.pi * f * tt) for f in [261.63, 329.63, 392.0, 523.25]) / 4.0
    add(out, (triumph * (1 - np.exp(-tt * 20)) * np.exp(-tt * 1.1)).astype(np.float32), 1035 / 30.0, 0.25)

    return lp_fast(out, 7500)


def make_sfx(dur):
    n = int(round(dur * SR))
    out = np.zeros(n, dtype=np.float32)
    rng = np.random.default_rng(1973)

    def whoosh(t_end, length=0.22, gain=0.22):
        L = int(length * SR)
        lt = np.linspace(0, 1, L, dtype=np.float32)
        env = np.maximum(0.0, np.sin(np.pi * lt)) ** 1.6
        sig = hp_fast(lp_fast(rng.standard_normal(L).astype(np.float32), 2800), 320) * env
        add(out, sig, t_end - length, gain)

    def stamp(t0, gain=0.36):
        L = int(0.16 * SR)
        lt = np.arange(L, dtype=np.float32) / SR
        thud = np.sin(2 * np.pi * (140 * np.exp(-lt * 32) + 48) * lt) * np.exp(-lt * 26)
        snap = hp_fast(rng.standard_normal(L).astype(np.float32), 1200) * np.exp(-lt * 55) * 0.45
        add(out, (thud + snap).astype(np.float32), t0, gain)

    def chip_click(t0, pitch=2600, gain=0.18):
        L = int(0.05 * SR)
        lt = np.arange(L, dtype=np.float32) / SR
        sig = np.sin(2 * np.pi * pitch * lt) * np.exp(-lt * 95)
        add(out, sig.astype(np.float32), t0, gain)

    def cash_ding(t0, gain=0.26):
        L = int(0.55 * SR)
        lt = np.arange(L, dtype=np.float32) / SR
        sig = (np.sin(2 * np.pi * 1318.5 * lt) + 0.6 * np.sin(2 * np.pi * 1975.5 * lt)) * np.exp(-lt * 5.2)
        add(out, sig.astype(np.float32), t0, gain)

    # Cuts matching SHOTS in FedexFilm.tsx
    for cut_f in [108, 151, 286, 333, 362, 388, 499, 535, 615, 713, 771, 848, 888, 996, 1035, 1125, 1227]:
        whoosh(cut_f / 30.0, 0.2, 0.18)

    # Stamps & big moments
    stamp(286 / 30.0, 0.36)   # $24K invoice
    stamp(333 / 30.0, 0.38)   # UPFRONT slam
    stamp(499 / 30.0, 0.40)   # DENIED
    stamp(848 / 30.0, 0.42)   # WAIT. twist slam

    # Blackjack chip clacks & $32K cash payoff
    for cf, p in [(635, 2500), (655, 2900), (680, 2700), (700, 3100)]:
        chip_click(cf / 30.0, p, 0.20)
    cash_ding(718 / 30.0, 0.24)
    cash_ding(776 / 30.0, 0.28)
    cash_ding(1042 / 30.0, 0.30)  # $11M investor funding

    return out


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--frames", type=int, default=DEFAULT_FRAMES)
    ap.add_argument("--out", default=".")
    args = ap.parse_args()
    dur = args.frames / 30.0
    m_path = f"{args.out}/music.wav"
    s_path = f"{args.out}/sfx.wav"
    save_wav(m_path, make_music(dur))
    save_wav(s_path, make_sfx(dur))
    print(f"Synthesized {dur:.3f}s ({args.frames}f) -> {m_path}, {s_path}")
