---
name: cartoon-audio-short
description: Make a vertical animated cartoon short about startup and founder stories—founder origins, brand building, costly mistakes, pivots, and founder-led successes narrated by a storyteller. Offers 10 verified ideas, writes 2 script versions, then turns the user's voiceover into a finished 1080x1920 30 fps MP4 with synthesized music and SFX at half the voice level. Use for any startup, founder, brand-building, business-mistake, or cartoon story short request.
---

# Startup & Founder Cartoon Short: idea → script → voiceover → finished MP4

The niche: **narrator-led vertical cartoon shorts about startups & founders** — founder origin stories, brand-building breakthroughs, costly mistakes & near-death pivots, and underdog founder-led successes.

The look (**production root: `production/darktoons/`, Remotion + inkbeat engine**): full 3D toon characters with clothes, hair, hands and faces (never stick/bean figures) acting in dressed 3D sets with ink outlines, painted textures, movie camera moves and depth of field. **Light and dark acts in the same film, both in saturated colour** (moods `day|golden` for bright acts, `night|lamp|cold` for dark acts). Whenever a company is named, its **proper logo** appears on diegetic signs/screens; where a place matters, a **real licensed photo** backs the set (window/backdrop plates). Benchmark: 1080×1920, 30 fps, exact voiceover length. The user's voice is untouched. Music and SFX are synthesized and sit at **50 % of the voice level**.

## Rules
- **Originality**: Stories, scripts, characters, and shots are always original. Never recreate another creator's video shot for shot.
- **Real founders & factual accuracy**: Documented, public startup/founder stories are welcome when narrated neutrally as business history and lessons. **Verify all key facts** (years, dollar figures, names, quotes, outcomes) with web search before pitching or scripting. Never fabricate quotes, present rumors/viral legends as fact (label them clearly as "reportedly" or "legend says"), or defame/unfairly mock living people.
- **Stylized depictions**: Render founders and executives as inkbeat `Character3D` family characters (distinctive outfits, hair, glasses, beards, hand props — never photorealistic likenesses, never stick figures). Real public figures are caricatures in this family, named in a lower third; never trace a photo.
- **Proper logos**: whenever a company/firm is named on screen, show its real logo (`node production/darktoons/tools/fetch_logo.mjs <slug> <name> <brandhex>` → `public/logos/`, placed with `<LogoPlane>`). Wordmarks may accompany the glyph, never replace it. Avoid copying trademarked mascots verbatim; app/product UIs are clean diegetic mockups.
- **Real photo backgrounds**: where a location matters, fetch a licensed real photo (`node production/darktoons/tools/fetch_backgrounds.mjs`, Wikimedia Commons → `public/backgrounds/` + `CREDITS.md`) and use it as a window/backdrop plate behind the toon set, tinted into the mood. Never present a plate as footage of the event.
- **Light + dark, both in colour**: every film mixes at least one bright act and one dark act; no single-mood wash, no desaturated "dark = grey" scenes. Faces stay lit (`CastLight`) in every mood.
- **No burned-in captions unless requested**: Diegetic in-world text (whiteboards, pitch decks, bank-balance screens, emails, contracts, storefront signs, `SOLD`/`REJECTED` stamps, charts) is strongly encouraged and must read correctly (not mirrored).
- **Audio lock & levels**: Never edit or re-time the voiceover. Every visual reaction lands 0–3 frames before its word. Music bed sits at **50 % of the voice level (−6.0 dB, gated RMS)**; SFX sit at **50 % or slightly less**, with peaks capped at **0.7× the voice peak**. Always mix with `mix.py`, never by hand. No ducking or compression that alters that ratio; only one linear gain plus a peak limiter goes on the final mix.
- **Adaptive language**: Default to English (or follow the user's chosen language—e.g. Hindi, Hinglish—once specified, keeping common creator terms like Script, Voiceover, Hook, MP4, Title, Thumbnail in English).
- **Transparency**: Keep the user informed with a task list. Send a look-check stills contact sheet before running the full frame render.

## Stage 1: Intake (always first)
If an audio file is already attached, skip to Stage 4 (use the script if also attached).
Otherwise ask clearly: **"Where are you starting from?"**
- **Need startup/founder story ideas and a script** → go to Stage 2.
- **I have a topic/founder or a script, need the voiceover** → tighten/write the script per Stage 3, return it with recording tips, ask for the voiceover upload, then go to Stage 4.
- **Voiceover ready** → ask for the `.mp3`/`.wav` upload plus the final script text (makes timing exact), then go to Stage 4.

Also ask (if not already stated):
- **Working & script language** (default: English).
- **Target length** (default: `30–45 s` [~110–150 words]; `20–30 s` or `45–60 s` are also allowed).
- **Angle focus (optional)**: Mix of all pillars, or focus on one: *Founder Origin*, *Brand Building*, *Costly Mistake / Pivot*, or *Underdog Success* (or a specific founder/company).

## Stage 2: 10 Startup & Founder Video Ideas
Return **exactly 10 numbered ideas** in one reply, and ask the user to reply with a number (or "more"). Highlight your **Top 2 Picks** for highest retention/viral potential.

Mix across the **4 core startup pillars**:
1. **Founder Origin & Grit**: broke beginnings, desperate survival hacks, unconventional first customers.
2. **Brand Building & Positioning**: naming tricks, packaging pivots, bold marketing stunts, cult-community moves.
3. **Costly Mistakes & Pivots**: the blunder that almost killed the company, turning down a buyout, a failed launch that accidentally became the real product.
4. **Founder-Led Success & Breakthrough**: one bold, contrarian founder bet that beat a giant incumbent.

Mix eras and industries: consumer brands, software/apps, retail, hardware, food & beverage, media, fintech, logistics, solo founders, global giants.

Each idea gets:
- **Title** (5–8 words, curiosity-driven, e.g. *"The Cereal Boxes That Saved Airbnb"*).
- **Pillar**: Origin / Brand Building / Mistake / Success.
- **Hook line**: first spoken sentence—a surprising decision, failure, or paradox stated as fact (*"In 2008, three broke founders sold cereal to pay rent."*).
- **The twist / lesson** (1 line): the ironic payoff or founder takeaway that ends the video.
- **Why it animates well**: 2–3 concrete visual beats (a collapsing chart, a rejected meeting, a whiteboard pivot, a flood of orders, a billboard reveal).
- **Fact status**: documented history / founder-reported account / disputed — verify numbers & dates via web search before listing.

What makes a startup story work in this format:
- One **person-led decision** with visible physical cause and effect (not abstract corporate earnings reports).
- Clear everyman underdog stakes, escalating doubt (investors laughing, bank account draining, boards pushing back), and a crisp payoff on the last sentence.
- Concrete everyday settings buildable from inkbeat kit primitives + `Character3D` cast (garages, apartments, pitch rooms, factories, retail stores, coffee shops, shipping docks, rooftops, city streets), with real photo plates behind them where the place matters.

## Stage 3: Script (2 Versions — Natural + High-Retention Hook)
Write narration only (no stage directions inside the spoken text), formatted with natural commas/pauses for ElevenLabs, and strictly **no "like/subscribe" filler**.

Target length at ~3.7 words/s: `20–30 s` ≈ 75–110 words | `30–45 s` ≈ 110–150 words | `45–60 s` ≈ 160–220 words.

Story structure:
1. **Hook** (sentence 1, no setup): the absurd founder move, blunder, or survival hack.
2. **Context** (1–2 lines): year, place, founder, broke/underdog constraint — concrete visual detail.
3. **Escalation** (2–4 beats): each obstacle, rejection, or mistake gets bigger. Investors doubt, board mocks, runway shrinks. Include one light visual exaggeration beat.
4. **Pivot / Mechanism** (*"You see,"* / *"So instead,"*): reveal the exact founder insight, branding trick, or operational hack — use an everyday analogy if the concept is abstract.
5. **Payoff / Twist**: short, ironic, memorable founder lesson or outcome as the final words of the video.

Write plain spoken sentences (~8–15 words), contractions, numbers written as words where spoken naturally, and never narrate what is already obvious on screen.

Deliver:
1. **Version 1 — Natural Storytelling**: calm, conversational, effortless narrator flow (RicksClips3000 style), landing cleanly on the twist.
2. **Version 2 — High-Retention Hook Style**: punchier 0–3 s curiosity hook, tighter re-hook beats, sharper closing punchline.
3. **Your Recommendation**: briefly say which version fits this founder story better and why.
4. **Verified Background** (2–3 lines): factual context behind the story.
5. **One-paragraph visual plan** (locations, lighting shifts, key prop close-ups, twist sting).
6. **Voiceover tips**:
   - **OpenRouter TTS (built-in)**: `python3 tts_openrouter.py script.txt voice.mp3 --model inworld/inworld-tts-2-flash-realtime:free --voice Tyler` (requires `OPENROUTER_API_KEY` env var locally or as a GitHub Actions secret — never commit the key!).
   - **ElevenLabs (optional)**: steady warm/crisp narrator voice (~1.05–1.1× speed, stability ~45–55%), natural pauses at sentence ends, export `.mp3`/`.wav` with no music.
7. **The ask**: *"Pick Version 1 or Version 2 (or ask for edits), then generate the voiceover via OpenRouter TTS (`inworld/inworld-tts-2-flash-realtime:free`) or upload an `.mp3`—I'll build the full video."*

Keep the exact final script text; it drives word/phrase timing in Stage 4.

## Stage 4: Build the Video (after the voiceover is uploaded)
Execute end-to-end without pausing once the voiceover (and final script, if needed) are confirmed. Ask only if timing cannot be resolved.

### 4.0 Production root (dark-toons engine — replaces the old stick-figure kit)
All new films are built in the repo-root production pipeline **`production/darktoons/`** (Remotion + inkbeat engine vendored from the `trey-dark-toons` skill; read `production/README.md` and `production/darktoons/UPSTREAM-SKILL.md`). The old Playwright/canvas-card kit under `shorts/<slug>/` is legacy — do not build new films there.
- **Format**: vertical **1080×1920, 30 fps**, exact voiceover length (TOTAL frames = `round(duration × 30)`), Ahmed-style content from Stage 2/3 unchanged (premise title as line 1 → dated story → escalation → twist on the last line; ~1 story per video, under ~60 s unless the user picks otherwise).
- **Topic deck**: pick the story with `python3 content/pick.py` (shuffled deck over `content/pool.json` — random order, no repeats until all topics are used; log views per pillar afterwards and weight winners instead of staying random forever).

### 4.1 Timing
Run the timing tool on the approved voiceover + script (e.g. `python3 shorts/slack-internal-tool/timing.py voice.mp3 script.txt --out work`, or faster-whisper word timestamps). Every cut lands on a phrase start from `work/phrases.json`; the shot table is a pure function of frame number. Never re-time or edit the voice.

### 4.2 Shot plan (comment table in the film file before code)
One row per shot: frames, spoken words, set, mood (`day|dusk|night|cold|lamp|golden`), camera start/end, characters/poses/faces, diegetic props (logos, screens, boards), lower-third text, SFX cue. Visual change every 3–7 s; inside a shot, cut/push on clause starts.
- **Light AND dark, both in colour (hard rule)**: every film mixes at least one bright act (`day`/`golden`) and one dark act (`night`/`lamp`/`cold`). Never wash a whole film in one mood; fall-off comes from the complementary shadow tint in `moods.ts`, never from desaturating the scene.
- Frame 0 is the hook image. The twist line gets a push-in with a small Dutch roll (2–4°), music dead-stop right before it, low sting/drone under it.

### 4.3 Startup 3D world (`production/darktoons/src/startup/Sets.tsx`)
Build sets from the inkbeat kit primitives (`M`/`boxG`/`cylG`/`Label` in `core/kit.tsx`, painted textures, ≥1 cm offsets, dressing in foreground/midground/background layers) — garages, apartments, pitch rooms, boardrooms, lofts, warehouses, rooftops, streets. Keep the engine invariants in `src/inkbeat/` untouched (`View` post chain: ink, grade, bloom, DOF; `CamSet`, `ToonSync`, `CastLight`).
- **Real photo backgrounds (required where a place matters)**: fetch licensed real photos with `node tools/fetch_backgrounds.mjs` (Wikimedia Commons → `public/backgrounds/`, credits in `CREDITS.md`) and place them with `<PhotoPlane>` as window views/backdrops behind the toon set, tinted into the mood and softened by DOF. Never present a photo plate as footage of the event itself.
- **Proper logos (required whenever a company/firm is named)**: `node tools/fetch_logo.mjs <simple-icons-slug> <name> <brandhex>` → `public/logos/<name>.svg`, shown with `<LogoPlane>` on signs, screens and product/UI mockups. Drawn wordmarks (Poppins `Label`) may accompany the glyph, never replace it. App/product UIs are clean diegetic mockups (`<Screen>` canvas screens in `assets.tsx`); no copied mascots, no photorealistic likenesses of real people.
- **Cast light**: every character in a dark set gets a `CastLight` at their head; light shafts stay behind faces; emissive screens/props stay under ~1.2 so they do not bloom out.

### 4.4 Cast (no stick figures)
Full inkbeat `Character3D` bodies from the one family in `src/inkbeat/char/cast.ts` — copy into `src/startup/cast.ts` and vary hair/hat/glasses/beard and outfit colours only (outfits: `shirt|vest|jacket|sweater|apron|overalls`). Poses are degree pairs `[shoulder, elbow]` + `armLFwd/armRFwd`, `headTilt/headNod/headYaw`, `lean`, `bob`, `walk`; faces via `FaceState` (`eyes|mouth|brows|look|blink|flush|sweat`). Acting is beat lists on word onsets with anticipation/overshoot, listener reactions staggered 0.3–0.6 s after the speaker, blinks/breathing from `t` — never swap poses on the same frame for two characters. Hand props (`phone|mug|book|key`) via `hold`/`holdSide`. Real public figures are stylized caricatures in this family, named in a lower third; never trace a photo.

### 4.5 Camera & motion
Cameras are plain `Cam {pos, look, fov, roll}` keys interpolated with smoothstep over the shot (`camFor` pattern in `src/startup/SlackFilm.tsx`), or the vertical presets in `core/shots.ts` (`heroLow|medium|closeUp|wide`, always 3/4, never dead-frontal). Every hold creeps (slow push/drift); nothing is static. `View` DOF: `focus` = subject point, `blur` 0.6 wide / 1.4 medium / 2.2–2.6 close-up. Check headroom on every still: nothing critical in the top slug zone or bottom Shorts-UI zone.

### 4.6 Look check (before any full render)
Render stills at every shot (and every camera set-up) at `--scale=0.3334`, tile into one sheet with ffmpeg, and inspect: heads cut off, text/logos mirrored or cropped, faces too dark, photo plates reading as flat posters, overlapping lower thirds. Fix, then render a 2 fps contact sheet of the finished part and look again. Send the sheet to the user before the full render.

### 4.7 Sound (`audio/audio.py` → stems → `mix.py`)
Per-film stem generator in `production/darktoons/audio/` (copy `audio.py`/`mix.py` from the Slack film and retime cues to the new shot table). Music: upbeat minimal bed, **dead-stop right before the twist line** + low drone + payoff chord on the last line. SFX on phrase/shot onsets (whoosh ending on each cut, thunk on stamps, chat/notification dings, cash-register on money beats). Mix only with `mix.py`: **music −6.0 dB vs voice (50% gated RMS), SFX ≤ −6.0 dB with peaks ≤ 0.7× voice peak**; final encode loudnorm −14 LUFS. Voice file lives at `public/narration/<slug>.mp3` and is laid over the concatenated parts in the combine job (parts render silent).

### 4.8 Render + Finish (GitHub Actions, Remotion parts pipeline)
Film compositions are registered in `production/darktoons/src/Root.tsx` as `<Slug>Film` (full, with `<Audio>`) plus silent `<Slug>Part1..N` at `from` offsets. Dispatch **`.github/workflows/render-darktoon.yml`** (`workflow_dispatch`: `project=production/darktoons`, `film=<Slug>`, `title=…`, `total_frames=…`, `parts=4`, `voice=public/narration/<slug>.mp3`):
- **`preflight`**: installs Chrome, `npm ci`, `tsc --noEmit`, computes the part matrix, renders frame 0 still.
- **`render` (matrix, max-parallel 4)**: each runner renders one part at `--scale=1 --concurrency=2 --gl=angle --chrome-mode=chrome-for-testing --browser-executable=/usr/bin/google-chrome`, verifies exact frame count with ffprobe.
- **`combine`**: downloads parts, stream-copy concat, runs `audio/audio.py` + `mix.py` (−6.0 dB lock), loudnorm −14 LUFS, muxes voice+stems over the silent video, freeze/black QA + `qa_sheet.jpg`, uploads the final 1080×1920 MP4.
Local fallback: stills loop + `npx remotion render … <Slug>Part<n>` per part (see `production/README.md`), then the same concat/mix steps by hand. Deliver the MP4 with a shot-by-shot summary and state what was checked (stills/contact sheet) and what was not (e.g. not watched at full speed).


## Stage 5 (Optional, after MP4 approval): Packaging & Growth Assets
Offer cleanly when the user approves the video:
1. **YouTube Shorts Title & Description**: 1 high-CTR English title (+ 1 alternate), concise description with relevant hashtags (`#shorts`, `#startups`, `#founderstory`, `#business`, `#animatedshorts`).
2. **Time-Synced Alternate-Language Dub Script**: aligned to exact MP4 timestamps (shot-by-shot guide + clean ElevenLabs copy-paste paragraph).
3. **Matching 9:16 HD Inkbeat Toon Thumbnail**: `Character3D` founder character(s) with thick ink outlines inside the film's cel-shaded 3D startup set (real photo backdrop plate + proper company logo where the story names one) matching the video's peak moment, bright high-contrast colors in both light and dark variants as needed, bold 2–3 word hook text at top center (unless textless requested).
4. **Dubbed MP4 Swap**: sync an uploaded alternate-language voiceover onto the exact rendered frames, re-mixing music/SFX via `mix.py`.

## Engine Gotchas (keep intact when editing)
- `#include <fog_vertex>` / `<fog_fragment>` stay on their own lines.
- Final pass writes `linearToOutputTexel(...)` (render targets are linear HalfFloat).
- Normal+depth pass swaps materials per mesh: world → normal/depth, cards → alpha-tested mask (`rgb 0, a = depth`), blobs/clouds/sky hidden, water → flat normal; fog & shadows off during the pass.
- Ink draws on the near side of depth jumps only; creases via normal dot; card neighbours skipped; ink fades ~140–520 m.
- DOF: 48 taps with per-sample CoC test (prevents foreground bleed).
- Sun positioned via az/el per light preset; shadow camera centered on each shot's action.

## Architecture Reference
- `web/index.html` → loads `main.js` (ES module) over local HTTP server.
- `main.js` → renderer, toon materials, world, cards (`1200×2000` CanvasTexture planes, origin at soles), passes: colour (RT samples 4) → normal/depth → ink+grade (sat, gain/lift, vig, flash) → DOF to screen. Exposes `window.renderFrame(f)` and `window.ready`.
- `story.js` → exports `SHOTS`, `shotAt`, `camAt`, `dofAt`, `LIGHTS`/`lightFor`, `worldAt`, `actorsAt(f, T)`, `fxAt(f, T)`. Pure functions of frame `f`.
- `render.mjs` → Playwright → `renderFrame(f)` → `toDataURL('image/jpeg', q)` → `frames/f0000.jpg`.
- `mix.py` → gated-RMS level lock (music & SFX at 50% of voice, peak-capped). `finish.sh` → loudness gain, limiter, H.264/AAC encode, QA.
- Characters: Pen API from `mromidev/claude-animated-shorts` `templates/bridge/toon.ts`, extended in scope by the cast file.
