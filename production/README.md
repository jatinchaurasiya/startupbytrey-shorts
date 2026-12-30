# Production Root — StartupByTrey Dark-Toon Shorts

Complete production pipeline for vertical startup/founder Shorts. **Content system unchanged**
(Ahmed-style premise → dated story → escalation → twist, 1 story per video, under ~60s, random
topic deck in `../content/`), **visuals upgraded**: **crisp hand-drawn 2D SVG cartoon cutouts**
(`perform2D` + `Cutout` + `rig2d.gen.js` via `src/startup/motion/actor2d.tsx` — **no clunky 3D
`Character3D` models and no stick figures**) acting inside richly dressed, lit 3D sets with moving
backgrounds, live animated screens, 2.5D cutaways, proper company logos, and real photo backdrops.

```
production/
  README.md                  <- this runbook
  darktoons/                 <- Remotion project (inkbeat engine, vendored from trey-dark-toons)
    src/startup/             <- OUR film layer: cast.ts, assets.tsx, Sets.tsx, SlackFilm.tsx (example film)
    src/inkbeat/, src/demo/, src/gulf/   <- upstream engine + demos (do not rebuild)
    public/logos/            <- proper company logos (tools/fetch_logo.mjs)
    public/backgrounds/      <- real photo plates + CREDITS.md (tools/fetch_backgrounds.mjs)
    public/narration/        <- voiceover mp3 per film (audio component in the full composition)
    audio/                   <- per-film music/SFX stem generator (audio.py) + mix.py (-6 dB lock)
    tools/                   <- fetch_logo.mjs, fetch_backgrounds.mjs (+ upstream tools)
../content/                  <- topic pool (pool.json) + shuffled-deck random picker (pick.py)
../shorts/<slug>/            <- legacy stick-figure projects (kept for reference; new films use production/)
.github/workflows/render-darktoon.yml   <- parallel Remotion render on GitHub Actions
.github/workflows/render-short.yml      <- legacy stick-figure renderer (previous films)
```

## Rules for every new film (enforced by the skill)

1. **Characters (2D ONLY)**: hand-drawn 2D SVG cartoon cutouts via `perform2D()` + `<Cutout>` + `useLiveSprites` + `<Redraw>` from `src/startup/motion/actor2d.tsx` (`src/gulf/rig2d.gen.js`). **Never use 3D `Character3D` models and never stick figures.**
2. **Light + dark, both in colour**: every film mixes at least one bright act (`day`/`golden`) and one
   dark act (`night`/`lamp`/`cold`). Moods live in `src/inkbeat/core/moods.ts`; keep faces lit with `CastLight`.
3. **Proper logos**: whenever a company/firm is named on screen, show its real logo —
   `node tools/fetch_logo.mjs <simple-icons-slug> <name> <brandhex>` → `public/logos/<name>.svg`,
   placed with `<LogoPlane>` on signs/screens. Wordmarks drawn in Poppins only accompany the glyph.
4. **Real photo backgrounds**: where a place matters (office, skyline, night city), use a real licensed
   photo plate — `node tools/fetch_backgrounds.mjs` (Wikimedia Commons, credits in
   `public/backgrounds/CREDITS.md`) — as window/backdrop planes behind the toon set, tinted into the mood.
5. **Audio lock**: voice is never re-timed. Music sits at −6.0 dB vs voice (50% gated RMS), SFX peaks
   ≤ 0.7× voice peak — always via `audio/mix.py`. Music stops dead before the twist line.
6. **Facts**: dates/numbers verified before scripting (see topic pool `fact_status`). On-screen text is ours;
   company names/logos are used nominatively to document the story.

## Make a new video (end to end)

```bash
# 1. Pick the next story randomly from the 10-topic deck (no repeats until all 10 are used)
python3 ../content/pick.py

# 2. Script (2 versions) -> approve -> voiceover (OpenRouter TTS, Tyler)
#    see .agents/skills/cartoon-audio-short/SKILL.md Stage 3; save narration to public/narration/<slug>.mp3
#    then time phrases: python3 ../shorts/slack-internal-tool/timing.py <voice> script.txt --out work

# 3. Fetch assets named in the script
node tools/fetch_logo.mjs <slug> <name> <brandhex>          # e.g. slack slack 4A154B
node tools/fetch_backgrounds.mjs night-city skyline-dusk    # as needed; keep CREDITS.md

# 4. Build the film layer: add cast entries, sets and <Slug>Film.tsx + Part compositions in src/Root.tsx,
#    shot table timed to the voice phrases (pure function of frame; see src/startup/SlackFilm.tsx)
npx tsc --noEmit

# 5. Look-check stills at every shot, tile + inspect, fix framing before any full render
for F in 20 300 900 1500; do
  npx remotion still src/index.ts <Slug>Film out/f$F.jpg --frame=$F --scale=0.3334 --gl=angle \
    --timeout=240000 --chrome-mode=chrome-for-testing --browser-executable=/usr/bin/google-chrome
done

# 6. Render on GitHub Actions (parts in parallel -> concat -> voice/stem mux -> QA sheet)
#    workflow_dispatch: .github/workflows/render-darktoon.yml
#    or locally:
npx remotion render src/index.ts <Slug>Part1 out/part-1.mp4 --scale=1 --concurrency=2 --gl=angle \
  --chrome-mode=chrome-for-testing --browser-executable=/usr/bin/google-chrome
```

Local renders need Node 20+, FFmpeg and Chrome (`--scale` must give whole-pixel sizes: 0.3334 / 0.5 / 1).
Upstream engine notes: `darktoons/UPSTREAM-SKILL.md` (trey-dark-toons, the 16:9 history-explainer parent skill).
