#!/usr/bin/env python3
"""Random story picker: shuffled deck over pool.json.

Pure random can repeat the same story and skip others forever.
Instead: shuffle all 10 into a queue, pop one per video, no repeats
until the deck is exhausted, then reshuffle automatically.

Usage:
  python3 content/pick.py            # pick next story, save state
  python3 content/pick.py --reset    # clear queue + history, reshuffle
  python3 content/pick.py --status   # show queue/history without picking
"""
import json
import random
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
POOL = HERE / "pool.json"
STATE = HERE / "state.json"


def load_pool():
    return json.loads(POOL.read_text(encoding="utf-8"))


def load_state(pool_ids):
    if STATE.exists():
        state = json.loads(STATE.read_text(encoding="utf-8"))
        # keep only ids that still exist in the pool
        state["queue"] = [i for i in state.get("queue", []) if i in pool_ids]
        state["history"] = [i for i in state.get("history", []) if i in pool_ids]
        return state
    return {"queue": [], "history": []}


def save_state(state):
    STATE.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")


def main():
    pool = load_pool()
    by_id = {item["id"]: item for item in pool}
    args = sys.argv[1:]

    if "--reset" in args:
        save_state({"queue": [], "history": []})
        print("[state reset: deck cleared, next pick reshuffles all 10]")
        return

    state = load_state(set(by_id))

    if "--status" in args:
        print(f"Done ({len(state['history'])}): {state['history']}")
        print(f"Remaining in deck ({len(state['queue'])}): {state['queue']}")
        return

    if not state["queue"]:
        state["queue"] = list(by_id.keys())
        random.SystemRandom().shuffle(state["queue"])
        state["history"] = []
        print(f"[deck reshuffled: {state['queue']}]")

    picked_id = state["queue"].pop(0)
    state["history"].append(picked_id)
    save_state(state)

    picked = by_id[picked_id]
    print(json.dumps(picked, indent=2, ensure_ascii=False))
    print(f"\n[picked id={picked_id} slug={picked['slug']} | "
          f"done={len(state['history'])}/10 | remaining={state['queue']}]")


if __name__ == "__main__":
    main()
