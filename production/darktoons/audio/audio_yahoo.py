"""Crisp late-90s Silicon Valley tech pulse (126 BPM) + punchy SFX for Yahoo/Google (#14).

Locked strictly to production/darktoons/work/yahoo/phrases.json (46.498 s = 1395 f @ 30 fps).
Includes a 0.37s dead-air music drop right before Yahoo's real blunder (f613..624)
and a soaring triumph lift on Google's 2004 IPO (f904).
"""
import argparse
import wave
import numpy as np

SR = 48000
DEFAULT_FRAMES = 1395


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
    rng = np.random.default_rng(1999)
    beat = 60.0 / 126.0
    bar = 4 * beat

    roots = [110.0, 87.31, 98.0, 82.41]  # A minor -> F -> G -> E
    arps = [
        [220.0, 261.63, 329.63, 440.0],
        [174.61, 220.0, 261.63, 349.23],
        [196.0, 246.94, 293.66, 392.0],
        [164.81, 207.65, 246.94, 329.63],
    ]

    t = 0.0
    b_idx = 0
    while t < dur:
        root = roots[b_idx % len(roots)]
        arp = arps[b_idx % len(arps)]

        # Pulsing eighth-note bass
        for s in range(8):
            L = int(beat * 0.45 * SR)
            lt = np.arange(L, dtype=np.float32) / SR
            env = (1 - np.exp(-lt * 100)) * np.exp(-lt * 9.0)
            freq = root if s % 2 == 0 else root * 1.5
            sig = np.sin(2 * np.pi * freq * lt) + 0.3 * np.sin(4 * np.pi * freq * lt)
            add(out, (sig * env).astype(np.float32), t + s * beat * 0.5, 0.21)

            # Tech pluck arp
            af = arp[(s + b_idx) % len(arp)] * 2
            aL = int(beat * 0.38 * SR)
            at = np.arange(aL, dtype=np.float32) / SR
            aenv = (1 - np.exp(-at * 150)) * np.exp(-at * 12.0)
            add(out, (np.sin(2 * np.pi * af * at) * aenv).astype(np.float32), t + s * beat * 0.5, 0.065)

        for q in range(4):
            if q in (0, 2):
                kL = int(0.13 * SR)
                kt = np.arange(kL, dtype=np.float32) / SR
                kf = 135 * np.exp(-kt * 30) + 48
                add(out, (np.sin(2 * np.pi * np.cumsum(kf) / SR) * np.exp(-kt * 22)).astype(np.float32), t + q * beat, 0.33)
            if q in (1, 3):
                sL = int(0.08 * SR)
                st = np.arange(sL, dtype=np.float32) / SR
                sn = hp_fast(rng.standard_normal(sL).astype(np.float32), 1800) * np.exp(-st * 38)
                add(out, sn, t + q * beat, 0.14)
            for off in (0.0, 0.5 * beat):
                hL = int(0.03 * SR)
                ht = np.arange(hL, dtype=np.float32) / SR
                hat = hp_fast(rng.standard_normal(hL).astype(np.float32), 6800) * np.exp(-ht * 90)
                add(out, hat, t + q * beat + off, 0.045)

        t += bar
        b_idx += 1

    # Hard dead-air twist drop at f613..624 (20.43s .. 20.80s)
    d0 = int(613 / 30.0 * SR)
    d1 = int(624 / 30.0 * SR)
    out[d0:d1] = 0.0
    rf = int(0.008 * SR)
    if d0 > rf:
        out[d0 - rf : d0] *= np.linspace(1, 0, rf, dtype=np.float32)
    if d1 + rf < n:
        out[d1 : d1 + rf] *= np.linspace(0, 1, rf, dtype=np.float32)

    # Low sting on Yahoo twist return (f624)
    L = int(0.95 * SR)
    lt = np.arange(L, dtype=np.float32) / SR
    sting = (np.sin(2 * np.pi * 65.41 * lt) + 0.5 * np.sin(2 * np.pi * 130.81 * lt)) * np.exp(-lt * 2.6)
    add(out, sting.astype(np.float32), 624 / 30.0, 0.34)

    # Triumph chord on Google 2004 IPO (f904)
    Lt = int(2.6 * SR)
    tt = np.arange(Lt, dtype=np.float32) / SR
    triumph = sum(np.sin(2 * np.pi * f * tt) for f in [261.63, 329.63, 392.0, 523.25]) / 4.0
    add(out, (triumph * (1 - np.exp(-tt * 20)) * np.exp(-tt * 1.1)).astype(np.float32), 904 / 30.0, 0.25)

    return lp_fast(out, 7800)


def make_sfx(dur):
    n = int(round(dur * SR))
    out = np.zeros(n, dtype=np.float32)
    rng = np.random.default_rng(2002)

    def whoosh(t_end, length=0.2, gain=0.18):
        L = int(length * SR)
        lt = np.linspace(0, 1, L, dtype=np.float32)
        env = np.maximum(0.0, np.sin(np.pi * lt)) ** 1.6
        sig = hp_fast(lp_fast(rng.standard_normal(L).astype(np.float32), 2800), 340) * env
        add(out, sig, t_end - length, gain)

    def stamp(t0, gain=0.38):
        L = int(0.16 * SR)
        lt = np.arange(L, dtype=np.float32) / SR
        thud = np.sin(2 * np.pi * (145 * np.exp(-lt * 32) + 48) * lt) * np.exp(-lt * 26)
        snap = hp_fast(rng.standard_normal(L).astype(np.float32), 1300) * np.exp(-lt * 55) * 0.45
        add(out, (thud + snap).astype(np.float32), t0, gain)

    def ding(t0, freq=1318.5, gain=0.25):
        L = int(0.5 * SR)
        lt = np.arange(L, dtype=np.float32) / SR
        sig = (np.sin(2 * np.pi * freq * lt) + 0.5 * np.sin(2 * np.pi * freq * 1.5 * lt)) * np.exp(-lt * 5.8)
        add(out, sig.astype(np.float32), t0, gain)

    for cut_f in [93, 123, 168, 297, 355, 435, 485, 613, 695, 804, 866, 904, 1017, 1179, 1268]:
        whoosh(cut_f / 30.0, 0.2, 0.18)

    stamp(93 / 30.0, 0.36)    # WRONG CO.
    stamp(435 / 30.0, 0.40)   # EXCITE.
    stamp(613 / 30.0, 0.42)   # WAIT.
    stamp(804 / 30.0, 0.38)   # $5B REJECTED
    ding(908 / 30.0, 1318.5, 0.28)   # Google IPO 2004
    ding(1182 / 30.0, 987.77, 0.22)  # 2017 compare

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
