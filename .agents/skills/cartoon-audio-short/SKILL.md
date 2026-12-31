---
name: cartoon-audio-short
description: Make a vertical animated cartoon short about startup and founder stories—founder origins, brand building, costly mistakes, pivots, and founder-led successes narrated by a storyteller. Offers 10 verified ideas, writes 2 script versions, then turns the user's voiceover into a finished 1080x1920 30 fps MP4 with synthesized music and SFX at half the voice level. Use for any startup, founder, brand-building, business-mistake, or cartoon story short request.
---

# Startup & Founder Cartoon Short: idea → script → voiceover → finished MP4

The niche: **narrator-led vertical cartoon shorts about startups & founders** — founder origin stories, brand-building breakthroughs, costly mistakes & near-death pivots, and underdog founder-led successes.

The look (**production root: `production/darktoons/`, Remotion + inkbeat 3D sets + hand-drawn 2D SVG characters**): **crisp hand-drawn 2D cartoon cut-out characters** (`Cutout` + `rig2d.gen.js` via `src/startup/motion/actor2d.tsx` — **NEVER use 3D `Character3D` egg-head/pill-body models and NEVER stick figures**) acting inside richly dressed, lit 3D sets with ink outlines, painted textures, movie camera moves, and depth of field — drawn 2D art moving through real 3D space. **Light and dark acts in the same film, both in saturated colour** (moods `day|golden` for bright acts, `night|lamp|cold` for dark acts). Whenever a company is named, its **proper logo** appears on diegetic signs/screens; where a place matters, a **real licensed photo** backs the set (window/backdrop plates). Benchmark: 1080×1920, 30 fps, exact voiceover length. The user's voice is untouched. Music and SFX are synthesized and sit at **50 % of the voice level**.

## Rules
- **Originality**: Stories, scripts, characters, and shots are always original. Never recreate another creator's video shot for shot.
- **Real founders & factual accuracy**: Documented, public startup/founder stories are welcome when narrated neutrally as business history and lessons. **Verify all key facts** (years, dollar figures, names, quotes, outcomes) with web search before pitching or scripting. Never fabricate quotes, present rumors/viral legends as fact (label them clearly as "reportedly" or "legend says"), or defame/unfairly mock living people.
- **2D Hand-Drawn Characters ONLY (HARD RULE — NO 3D CHARACTERS)**: Render all founders, executives, and side characters as **2D hand-drawn SVG cartoon cutouts** using `perform2D()` + `<Cutout>` + `useLiveSprites` + `<Redraw>` from `src/startup/motion/actor2d.tsx` (powered by `src/gulf/rig2d.gen.js`). **Eliminate and NEVER use `Character3D`** (3D pill/egg-head models look awkward and unnatural). Characters stay crisp 2D drawings with expressive faces, morphing hands, 2.5D head-turn parallax, clothes, hair, glasses, beards, and hand props; only the rooms/environments/lighting/cameras are 3D. Real public figures are stylized 2D caricatures in this family, named in a lower third; never trace a photo.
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
- Concrete everyday settings buildable from dressed inkbeat 3D sets + **2D hand-drawn `Cutout` cast** (garages, apartments, buses, pitch rooms, factories, retail stores, coffee shops, shipping docks, rooftops, city streets), with real photo plates and moving backgrounds behind them.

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
One row per shot: frames, spoken words, **literal script action**, set, mood (`day|dusk|night|cold|lamp|golden`), camera angle type (`heroLow|ots|orbit|whipPan|rackFocus|pushImpact|craneReveal`), character acting beats + hand props, moving background / live screen element, SFX cue. Visual change every **1.5–3.0 s**; inside longer 3D shots, drive camera keyframes, whip-pans, or pose beats on clause starts.
- **Literal Script-to-Scene Mapping (HARD RULE)**: Every spoken line MUST visually depict what the narration is actually saying — **never park characters behind a generic office desk for unrelated lines**. If the script mentions a bus ride, build a bus interior with scrolling streetlights (`MovingWindowLights`) and a `routeMap` cutaway; if it mentions coding an app that crashes, show the founder `typing` at a `LiveCanvasScreen(mode="coding_live")` → `crash_glitch` + `SparkBurst3D` + `sweat` + `facepalm`; if it mentions a waitlist or revenue jumping, show a live spinning `counter_jump` / `counterExplosion` + `ConfettiBurst3D` / rising bars.
- **Light AND dark, both in colour (hard rule)**: every film mixes at least one bright act (`day`/`golden`) and one dark act (`night`/`lamp`/`cold`). Never wash a whole film in one mood; fall-off comes from the complementary shadow tint in `moods.ts`, never from desaturating the scene.
- Frame 0 is the 3-layer hook image (visual action + spoken hook + bold 2–5 word top hook sticker inside safe zone). The twist line gets a push-in or orbiting reveal with a small Dutch roll (2–4°), music dead-stop right before it, low sting/drone under it.

### 4.3 Living 3D world, dressed sets & moving backgrounds (`production/darktoons/src/startup/motion/props3d.tsx` + `Sets.tsx`)
Build rich, multi-layered 3D sets using `src/startup/motion/props3d.tsx` + inkbeat kit primitives (`M`/`boxG`/`cylG`/`Label`). **Never ship bare rooms with just a floor, one back wall, and one desk.** Every 3D set MUST include:
- **Full room shell & depth layers**: use `<RoomShell>` (floor, back wall, **side return walls**, baseboards, ceiling beams so orbiting/whip-pan cameras never expose empty void), plus foreground framing props (plants, pendant lamps, desk corners) that soften naturally in DOF, midground acting space, and dressed background (`<Bookshelf>`, `<PottedPlant>`, `<DeskClutter>`, `<PendantLamp t={t} />`, chairs, whiteboards).
- **Mandatory moving background / live environment element in EVERY 3D shot**: nothing in the frame may sit completely dead. Include at least one active element per shot:
  - `<MovingWindowLights t={t} />` for moving transit / passing city night lights behind windows.
  - `<LiveCanvasScreen mode="coding_live|crash_glitch|file_sync|counter_jump|chart_rocket|chart_tank" progress={u} t={t} />` so monitors genuinely animate frame-by-frame (live typing code, glitching crash bars, files flying across folders, counters rolling up in real time, charts drawing live) instead of static textures.
  - Physical 3D story effects synced to script beats: `<SparkBurst3D>`, `<FlyingPapers3D>`, `<ConfettiBurst3D>`, `<Flame>`, `<Smoke>`, swaying `<PendantLamp>`, animated 3D rising/falling bars.
- **Real photo backgrounds (required where a real place matters)**: fetch licensed real photos with `node tools/fetch_backgrounds.mjs` (Wikimedia Commons → `public/backgrounds/` + `CREDITS.md`) and place them with `<PhotoPlane>` as window views/backdrops tinted into the mood, or inside `Cutscene25D`. Never present a photo plate as footage of the event itself.
- **Proper logos (required whenever a company/firm is named)**: `node tools/fetch_logo.mjs <simple-icons-slug> <name> <brandhex>` → `public/logos/<name>.svg`, shown with `<LogoPlane>` on signs, screens and product/UI mockups. Drawn wordmarks (Poppins `Label`) may accompany the glyph, never replace it.
- **Cast light**: every character in a dark set gets a `CastLight` at their head; light shafts stay behind faces; emissive screens/props stay under ~1.2 so they do not bloom out.

### 4.4 Living 2D Hand-Drawn Cast — Zero 3D Models, Zero Frozen Statues (`src/startup/motion/actor2d.tsx`)
**NEVER import or render `Character3D`.** All characters MUST be **2D hand-drawn SVG vector cutouts** rendered via `perform2D()` + `<Cutout>` + `useLiveSprites(reg)` + `<Redraw ver={live.ver} done={live.done} />` from `src/startup/motion/actor2d.tsx` (wrapping `src/gulf/rig2d.gen.js` + `src/gulf/Cutout.tsx`):
- **Character definitions (`Char2DSpec` in `src/startup/<slug>/cast.ts`)**: stay in the one crisp hand-drawn 2D family; vary:
  - `hair`: `"side" | "short" | "long" | "bun" | "curly" | "sides" | "none"` + `hairColor`
  - `hat`: `"beret" | "helmet" | "cap" | "tophat" | "ghutra" | "crown" | "none"` + `hatColor`
  - `glasses`: `true | false`, `facial`: `"moustache" | "walrus" | "big"`, `beard`: `true | false`
  - `outfit`: `{ type: "hoodie" | "suit" | "uniform" | "robe", color, accent, pants?, sleeve?, db? }`
  - `prop`: `"mic" | "flag" | "paper" | "phone" | "coffee" | "cash" | "usb" | "camera"` (rendered automatically whenever `pose === "hold"`)
- **2–3 keyframed acting beats (`Beat2D[]`) per shot**: pass beats across `pose` (`"idle" | "hips" | "point" | "cheer" | "facepalm" | "hold" | "spread" | "shrug" | "typing"`) and `expr` (`"neutral" | "happy" | "smug" | "angry" | "sad" | "shocked" | "crying" | "suspicious" | "weary" | "bored" | "dazed" | "stare" | "sleepy"`). `perform2D()` draws the exact in-between SVG every frame with:
  - Arm swing arcs, morphing fingers, and lagging off-hand (`kL`)
  - 2.5D head-turn parallax (`yaw` `-1..1`, `pitch` `-1..1`, `head` tilt)
  - Anticipation dip, spring overshoot, squash & stretch (`squash`), impact flinches (`hits`), finger `wag`, `hop`, `nod`, `stomp`
  - Automatic walking stride bounce (`walkHop` + `walkTilt`) whenever `pos` moves > `0.14 m` between beats
- **Word-timed lip-sync**: pass `{ words: TIMED_WORDS, isSpeaking: true }` into `perform2D()` for the active speaker so `mouth` (`open` / `o` / `shout` / `smile`) and `mouthOpen` animate syllable-by-syllable with `work/<slug>/words.json`.
- **Staggered listener reactions**: never switch two characters' poses on the same frame — stagger the listener **0.35–0.55 s after** the speaker (shift `yaw` toward the screen or speaker, switch `expr` to `shocked` / `smug` / `suspicious` / `angry` / `happy`).
- **Async Redraw Invariant (CRITICAL)**: collect all active `perform2D()` drawings for the current frame into a plain `reg: SpriteReg = {}` object, call `const live = useLiveSprites(reg)` BEFORE `<View>`, and ALWAYS place `<Redraw ver={live.ver} done={live.done} />` inside `<View>` — otherwise 2D sprites can go blank on random frames!
- **Placement & lighting on `<Cutout>`**: `h={2.0}` standing on a stage, `h={2.2}` behind a desk, `h={1.5}` wide/map shots; use `flip` to face left; pass `lit` in dark/moody interiors (with a small warm point light near the character) or leave `lit={false}` for vibrant crisp cartoon pop.

### 4.5 Cinematic Camera & 2.5D Story Cutaways (`camera.ts` + `Cutscene25D.tsx`)
- **Camera choreography (`camTrack` & `orbitKeys` in `src/startup/motion/camera.ts`)**: **never repeat flat frontal medium zooms back-to-back.** Vary camera grammar across shots:
  1. `heroLow`: low angle looking slightly up with subtle roll (founder reveal / victory).
  2. `ots`: over-the-shoulder framing past the founder onto a live animated screen or rival.
  3. `orbitKeys`: arcing 3D dolly around the subject for strong foreground/background parallax.
  4. `whip`: fast whip-pan (`ease: "whip"`) swinging from speaker to listener or screen (paired with `<TransitionFX whipBlur={...} />`).
  5. `rackFocus`: animate `focus` in `CamKey` from a foreground prop (mug/laptop/paper) to the character's reacting face (`blur: 2.2–2.6` close-up, `1.2–1.5` medium, `0.6–0.9` wide).
  6. `pushImpact` + `shakes`: brisk ease-out push-in with damped position + roll camera shake on slams, crashes, and big reveals.
- **2.5D Story-Matched Cutaways (`Cutscene25D` in `src/startup/motion/Cutscene25D.tsx`)**: retire the single flat `PhotoCutscene` box. Match the cutaway mode directly to the script beat and alternate freely with 3D acting scenes (**never stack more than 2 cutaways in a row**):
  - `parallaxPhoto`: 2.5D tilted editorial card + sweeping light streak + animated underline bar over a real photo.
  - `routeMap`: animated glowing travel/expansion route between two named places with a moving pulse dot.
  - `counterExplosion`: live spinning number counter (`5,000 → 75,000`) + radial shockwave ring + staggered flying notification toasts.
  - `receiptCard`: 3D tilted press/email/memo card with animated yellow highlighter swipe + red ink stamp slam (`CRASHED`, `REJECTED`, `SOLD`).
  - `splitCompare`: sliding before-vs-after comparison screen.
  - `kineticImpact`: punchy 0.6–1.3 s full-screen comic/editorial slam for 1–3 word lines (`"IT CRASHED."`, `"ZERO ADS."`).
- **Safe zones**: keep all critical faces, logos, and kinetic captions inside `y: 260..1460` (`bottom >= 380` for captions) and clear of the right `140 px` YouTube Shorts icon rail.

### 4.6 Static QA & Remote Look Check (**NO LOCAL RENDERING — HARD RULE**)
**NEVER run `npx remotion render`, `npx remotion still`, or `npx remotion bundle` locally.** All rendering (stills, thumbnails, contact sheets, and final MP4s) happens on **GitHub Actions** (`.github/workflows/render-darktoon.yml`).
1. Locally, validate cleanly with:
   - `npx tsc --noEmit` (zero TypeScript errors)
   - `python3 audio/audio_<slug>.py` + `python3 audio/mix.py` (confirm `-6.0 dB` music lock & SFX peak cap)
   - Code review of camera coordinates, safe zones (`y: 260..1460`, `bottom >= 380`, right `140 px` clear), `useLiveSprites` + `<Redraw>` placement (unconditional hook calls before any early return!), and text/prop clearances.
2. Push to `main` and dispatch `.github/workflows/render-darktoon.yml` so GitHub Actions executes preflight frame-0 render, 24-part parallel render, audio mix, and `qa_sheet.jpg` generation.
3. Inspect the downloaded `qa-sheet-<title>` artifact from GitHub Actions if visual tweaks are needed, then re-dispatch.

### 4.7 Sound (`audio/audio.py` → stems → `mix.py`)
Per-film stem generator in `production/darktoons/audio/` (copy `audio.py`/`mix.py` from the Slack film and retime cues to the new shot table). Music: upbeat minimal bed, **dead-stop right before the twist line** + low drone + payoff chord on the last line. SFX on phrase/shot onsets (whoosh ending on each cut, thunk on stamps, chat/notification dings, cash-register on money beats). Mix only with `mix.py`: **music −6.0 dB vs voice (50% gated RMS), SFX ≤ −6.0 dB with peaks ≤ 0.7× voice peak**; final encode loudnorm −14 LUFS. Voice file lives at `public/narration/<slug>.mp3` and is laid over the concatenated parts in the combine job (parts render silent).

### 4.8 Render + Finish (GitHub Actions ONLY — No Local Rendering)
Film compositions are registered in `production/darktoons/src/Root.tsx` as `<Slug>Film` (full, with `<Audio>`), `<Slug>Thumb`, plus silent `<Slug>Part1..24` at `from` offsets. **Never render locally** — push to `main` and dispatch **`.github/workflows/render-darktoon.yml`** (`workflow_dispatch`: `project=production/darktoons`, `film=<Slug>`, `title=…`, `total_frames=…`, `parts=24`, `voice=public/narration/<slug>.mp3`, `audio_script=audio/audio_<slug>.py`):
- **`preflight`**: installs Chrome, `npm ci`, `tsc --noEmit`, computes the part matrix, renders frame 0 still on CI.
- **`render` (matrix, max-parallel 4)**: each runner renders one part at `--scale=1 --concurrency=2 --gl=angle --chrome-mode=chrome-for-testing --browser-executable=/usr/bin/google-chrome`, verifies exact frame count with ffprobe.
- **`combine`**: downloads parts, stream-copy concat, runs `audio_script` + `mix.py` (−6.0 dB lock), loudnorm −14 LUFS, muxes voice+stems over the silent video, freeze/black QA + `qa_sheet.jpg`, uploads `final-video-<title>` and `qa-sheet-<title>` for direct download from GitHub Actions.
Immediately return the GitHub Actions run URL, artifact name, and upload copy pack so the user can download the finished MP4 directly from GitHub.


## Stage 5 (Optional, after MP4 approval): Packaging & Growth Assets
Offer cleanly when the user approves the video:
1. **YouTube Shorts Title & Description**: 1 high-CTR English title (+ 1 alternate), concise description with relevant hashtags (`#shorts`, `#startups`, `#founderstory`, `#business`, `#animatedshorts`).
2. **Time-Synced Alternate-Language Dub Script**: aligned to exact MP4 timestamps (shot-by-shot guide + clean ElevenLabs copy-paste paragraph).
3. **Matching 9:16 HD 2D-on-3D Toon Thumbnail**: crisp **2D hand-drawn `Cutout`** founder character(s) (`perform2D` / `charSVG` with thick ink outlines and expressive faces — never `Character3D`) standing inside the film's lit 3D startup set (real photo backdrop plate + proper company logo where the story names one) matching the video's peak moment, bright high-contrast colors in both light and dark variants as needed, bold 2–3 word hook text at top center (unless textless requested).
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
