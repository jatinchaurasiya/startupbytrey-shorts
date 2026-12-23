#!/usr/bin/env python3
"""Generate narration audio (voice.mp3) via OpenRouter TTS API.

Uses POST https://openrouter.ai/api/v1/audio/speech (OpenAI-compatible).
Default model: inworld/inworld-tts-2-flash-realtime:free

Usage:
  export OPENROUTER_API_KEY=sk-or-...
  python3 tts_openrouter.py script.txt voice.mp3 [--model MODEL] [--voice VOICE] [--format mp3]
"""
import argparse
import json
import os
import sys
import urllib.error
import urllib.request

API_URL = "https://openrouter.ai/api/v1/audio/speech"
DEFAULT_MODEL = "inworld/inworld-tts-2-flash-realtime:free"
DEFAULT_VOICE = "Tyler"


def generate_speech(text, out_path, model=DEFAULT_MODEL, voice=DEFAULT_VOICE, fmt="mp3", api_key=None):
    key = api_key or os.environ.get("OPENROUTER_API_KEY")
    if not key:
        print("ERROR: OPENROUTER_API_KEY is not set in the environment.", file=sys.stderr)
        sys.exit(2)

    payload = {
        "model": model,
        "input": text.strip(),
        "voice": voice,
        "response_format": fmt,
    }
    req = urllib.request.Request(
        API_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {key}",
            "Content-Type": "application/json",
            "HTTP-Referer": "https://github.com/startupbytrey-shorts",
            "X-Title": "StartupByTrey Cartoon Shorts",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            data = resp.read()
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        print(f"ERROR: OpenRouter HTTP {e.code}: {body}", file=sys.stderr)
        sys.exit(1)

    if not data:
        print("ERROR: OpenRouter returned empty audio response.", file=sys.stderr)
        sys.exit(1)

    with open(out_path, "wb") as f:
        f.write(data)
    print(f"wrote {out_path} ({len(data)} bytes) using {model} (voice={voice})")


def main():
    p = argparse.ArgumentParser(description="Generate TTS audio via OpenRouter")
    p.add_argument("script", help="Path to script text file (or raw text string)")
    p.add_argument("out", nargs="?", default="voice.mp3", help="Output audio path (default: voice.mp3)")
    p.add_argument("--model", default=os.environ.get("OPENROUTER_TTS_MODEL", DEFAULT_MODEL))
    p.add_argument("--voice", default=os.environ.get("OPENROUTER_TTS_VOICE", DEFAULT_VOICE))
    p.add_argument("--format", dest="fmt", default="mp3")
    args = p.parse_args()

    text = open(args.script, encoding="utf-8").read() if os.path.exists(args.script) else args.script
    if not text.strip():
        print("ERROR: script text is empty", file=sys.stderr)
        sys.exit(1)
    generate_speech(text, args.out, model=args.model, voice=args.voice, fmt=args.fmt)


if __name__ == "__main__":
    main()
