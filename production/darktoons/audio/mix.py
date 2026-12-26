#!/usr/bin/env python3
"""Gated-RMS audio mixer for cartoon-audio-short.

Usage:
  python3 mix.py voice.mp3 music.wav sfx.wav [out.wav]

Spec (from SKILL.md):
- Voice is kept untouched (100% original timing & dynamics).
- Music bed sits at exactly 50% of the voice's gated RMS (-6.0 dB).
- SFX sits at 50% of the voice's gated RMS (-6.0 dB) or slightly less,
  with peaks capped at 0.7x the voice peak so no hit pokes out over narration.
- No ducking or compression that changes the voice-to-bed ratio.
- Outputs mix_raw.wav (48 kHz mono/stereo float-scaled 16-bit PCM) ready for finish.sh.
"""
import subprocess
import sys
import wave
import numpy as np

SR = 48000


def load_audio(path, target_len=None):
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
        capture_output=True,
        check=True,
    ).stdout
    arr = np.frombuffer(raw, dtype=np.float32).copy()
    if target_len is not None:
        out = np.zeros(target_len, dtype=np.float32)
        n = min(len(arr), target_len)
        out[:n] = arr[:n]
        return out
    return arr


def gated_rms(sig, frame_ms=50, rel_db=-20.0):
    """RMS computed over active frames above (peak_frame_rms + rel_db)."""
    hop = max(1, int(SR * frame_ms / 1000))
    n_frames = len(sig) // hop
    if n_frames == 0:
        return float(np.sqrt(np.mean(sig ** 2) + 1e-12))
    frames = sig[: n_frames * hop].reshape(n_frames, hop)
    rms = np.sqrt(np.mean(frames ** 2, axis=1) + 1e-12)
    peak_rms = float(np.max(rms))
    if peak_rms < 1e-6:
        return 0.0
    thresh = peak_rms * (10.0 ** (rel_db / 20.0))
    active = rms[rms >= thresh]
    if len(active) == 0:
        return float(np.sqrt(np.mean(rms ** 2)))
    return float(np.sqrt(np.mean(active ** 2)))


def db_vs(a, b):
    if a <= 1e-9 or b <= 1e-9:
        return float("-inf")
    return 20.0 * np.log10(a / b)


def main():
    if len(sys.argv) < 4:
        print("Usage: python3 mix.py voice.mp3 music.wav sfx.wav [out.wav]", file=sys.stderr)
        sys.exit(1)

    voice_path, music_path, sfx_path = sys.argv[1], sys.argv[2], sys.argv[3]
    out_path = sys.argv[4] if len(sys.argv) > 4 else "mix_raw.wav"

    voice = load_audio(voice_path)
    N = len(voice)
    music = load_audio(music_path, N)
    sfx = load_audio(sfx_path, N)

    v_rms = gated_rms(voice)
    v_peak = float(np.max(np.abs(voice)))
    if v_rms < 1e-6:
        print("ERROR: voice track appears silent", file=sys.stderr)
        sys.exit(1)

    # Music: exactly 50% of voice gated RMS (-6.02 dB)
    m_rms_raw = gated_rms(music)
    if m_rms_raw > 1e-6:
        music_gain = (0.5 * v_rms) / m_rms_raw
        music = music * music_gain
    else:
        music = np.zeros_like(music)

    # SFX: target 50% of voice gated RMS, capped so peaks <= 0.7x voice peak
    s_rms_raw = gated_rms(sfx)
    if s_rms_raw > 1e-6:
        sfx_gain = (0.5 * v_rms) / s_rms_raw
        s_peak_raw = float(np.max(np.abs(sfx)))
        if s_peak_raw * sfx_gain > 0.7 * v_peak:
            sfx_gain = (0.7 * v_peak) / s_peak_raw
        sfx = sfx * sfx_gain
    else:
        sfx = np.zeros_like(sfx)

    m_rms = gated_rms(music)
    s_rms = gated_rms(sfx)
    s_peak = float(np.max(np.abs(sfx)))

    mix = voice + music + sfx
    # Leave gentle headroom; finish.sh applies linear loudness normalization + limiter
    max_abs = float(np.max(np.abs(mix)))
    if max_abs > 0.99:
        mix = mix * (0.99 / max_abs)

    pcm = (np.clip(mix, -1.0, 1.0) * 32767.0).astype(np.int16)
    with wave.open(out_path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())

    print(f"wrote {out_path} ({N / SR:.2f}s @ {SR} Hz)")
    print(f"  voice gated RMS: {v_rms:.5f}  peak: {v_peak:.4f}")
    print(f"  music gated RMS: {m_rms:.5f}  ({db_vs(m_rms, v_rms):+.2f} dB vs voice, target -6.02 dB)")
    print(f"  sfx   gated RMS: {s_rms:.5f}  ({db_vs(s_rms, v_rms):+.2f} dB vs voice)  peak: {s_peak:.4f} ({s_peak / v_peak:.2f}x voice peak, cap 0.70x)")


if __name__ == "__main__":
    main()
