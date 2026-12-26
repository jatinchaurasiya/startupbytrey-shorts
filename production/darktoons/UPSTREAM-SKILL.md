---
name: trey-dark-toons
description: Make a dark, cinematic cartoon explainer video (16:9) from a voiceover, in Remotion. Hand-drawn 2D cut-out characters act inside real 3D sets with movie camera moves, depth of field and documentary lower thirds; satellite map shots are used only where geography is the point. Use for a history or news explainer cartoon, a "dark toons" video, or /trey-dark-toons.
---

# trey-dark-toons

Turns a narration into a dark cartoon explainer: paper-doll characters with big heads standing in lit 3D rooms, cut like a film, with tilted satellite maps for the geography beats. Everything is code, so it costs nothing to render.

`template/` is a working Remotion project with the whole look wired and one finished example (the first 78 seconds of a Gulf War explainer). Build on it; do not rebuild it.

## 0. Setup

Needs Node.js 20+, FFmpeg and an installed Chrome. Python with `faster-whisper` is optional (word timings).

1. Copy `template/` into the working folder and run `npm install`.
2. Put the voiceover at `public/narration.mp3`. No voiceover yet: write the script with the user and stop until they supply audio.
3. Render with the installed Chrome (Remotion's own browser download often fails):

```
npx remotion still src/index.ts <CompId> out/test.jpg --frame=120 --scale=0.3334 --gl=angle --timeout=240000 --chrome-mode=chrome-for-testing --browser-executable="<path to chrome>"
npx remotion render src/index.ts <CompId> out/part.mp4 --scale=0.5 --concurrency=3 --gl=angle --timeout=240000 --chrome-mode=chrome-for-testing --browser-executable="<path to chrome>"
```

`--scale` must give whole-pixel sizes (0.5, 0.3334 or 1). Sixteen seconds of character animation takes about three minutes at 0.5.

4. Map shots need two stitched satellite sheets in `public/maps/`. Ask the user before downloading; then run `tools/build_maps.ps1` (Esri World Imagery; show "Map imagery © Esri, Maxar, Earthstar Geographics" wherever the video is published).

## 1. Time the script before anything else

Never type a cut time by eye. Get word timings, then put every cut on a sentence or clause start.

- Best: `faster-whisper` with `word_timestamps=True`. Decode the audio to 16 kHz mono PCM with ffmpeg and pass the numpy array (passing a file path can fail on some builds).
- Fallback: `ffmpeg -af silencedetect=noise=-32dB:d=0.15` and cut on the pauses.
- Write the shot list as a comment block above each part: time range, the line spoken, what is on screen.

## 2. Shot grammar

- **Characters carry the story.** Reactions, arguments, decisions, jokes: a character scene.
- **Maps only where geography is the point**: a border, an invasion route, sanctions around a country, troop movements, a location reveal, a title card over terrain. Never run two map shots back to back unless the line is about two places. A typical minute has two or three map inserts of 2 to 5 seconds.
- A new shot every 3 to 7 seconds. Inside a shot, cut between two or three camera set-ups on clause starts.
- One idea per shot, shown literally: "heavily in debt" is a pile of bills landing on the desk; "the order" is a stamp slamming in.
- Each scene gets a corner slug (`ARCHIVE 07 // BAGHDAD`) and usually one lower third. Keep on-screen wording your own and short; facts on screen (dates, names, numbers) must be checked, not guessed.

## 3. The look

- Moods `NOIR` (interiors: one warm practical light, cool window light, light shafts) and `WAR` (map table, desert) in `src/gulf/Dark.tsx`. `Bars` adds the 2.39:1 letterbox.
- Keep faces lit: add a small warm point light near any character standing on the dark side of a set.
- Light shafts go behind characters, never across faces. Emissive props stay under about 1.2 or they burn out.
- Documentary type: `LowerThird` (gold rule, serif tracked caps, typewriter slug) and `Slug` in `DarkFilm.tsx`; `Stamp` for slammed words.

## 4. Characters

- Drawn by `src/gulf/rig2d.gen.js` as SVG. A character is a plain object: `{ hair, hairColor, facial, hat, glasses, outfit: { type: "suit" | "robe" | "uniform" | "hoodie", color, accent }, prop }`. Hair: side, short, long, bun, curly, sides, none. Hats: beret, helmet, cap, tophat, ghutra, crown. Facial: moustache, walrus, big.
- Add cast members to `CAST` in `DarkFilm.tsx`. Keep one family; change hair, hat and outfit only.
- Real public figures are caricatures in this style, named in a lower third. Do not trace a photo.
- Poses: idle, hips, point, hold, spread, facepalm, cheer. Expressions: neutral, smug, angry, shocked, suspicious, weary, bored, sad, crying, sleepy.
- Acting is a list of beats: `{ t, pose, expr, dur?, yaw?, pitch?, lean?, head?, talk?, wag?, nod?, hop?, stomp? }` passed to `perform(reg, who, beats, u, t, seed)`. The first beat is `t: -1` (the pose the shot opens on). The rig draws every in-between frame, with anticipation, overshoot, blinks and a lagging off-hand.
- Stagger: no two characters change pose on the same frame. A listener reacts 0.3 to 0.6 s after the speaker's gesture.
- Place the result with `<Cutout sprite h p cam lit squash tilt hop />`. Heights: 2.0 standing on a stage, 2.3 behind the desk, 1.5 on the map table. Use `flip` for a character facing left.

## 5. Camera

- `camAt(setups, u)`: each inner list is one set-up (a cut); keys are `{ t, pos, look, fov, roll }`, eased. `handheld(cam, t, amp, hits, u)` adds drift and a jolt at each `[time, strength]` hit.
- Vocabulary that works: low tilted hero, slow push across a desk, over-the-shoulder, foreground prop with a focus pull, high angle over a table, crane up and away to end a scene.
- Always check the head room: the top letterbox bar hides the top 12% of the frame. Render a still of every set-up before a full render.
- `focus` is the world point that stays sharp; `blur` 1.2 to 1.6 for wide shots, 2.2 to 2.6 for close-ups.

## 6. Map shots

- `src/gulf/MapFilm.tsx`: a satellite sheet on a ground plane, graded dark crimson or charcoal, with borders, dashed rings, routes, pins, strips and tags projected through the same camera and drawn in SVG and HTML.
- `at(sheet, lon, lat)` converts coordinates. Country outlines live in `src/gulf/mapdata.ts` (`GEO`); they are hand-plotted, so add points if a shot goes close.
- Animate in this order: border draws on, fill fades up, routes travel, labels pop, one strip states the point.
- The stitched sheets are soft below about six degrees of longitude across the frame. Do not go closer, or fetch a higher zoom sheet for that region.

## 7. Async puppets and the redraw rule

`ThreeCanvas` only redraws when the frame changes. Per-frame character textures load asynchronously, so every view that shows a puppet needs:

```tsx
const live = useLiveSprites(reg);
<View ...>{scene}<Redraw ver={live.ver} done={live.done} /></View>
```

Without `Redraw` characters go missing on random frames. Keep every frame a pure function of the frame number: no `Math.random`, no `Date`.

## 8. Sound

- The voice is the master clock. Mix effects under it with `tools/mix_sfx.ps1` (edit the event list: effect key and time in seconds).
- Placement: a soft whoosh ending on each cut, a boom on stamps, ticks while a lower third types on or a chart draws, a pop or click when a map label lands.
- Levels: effect peaks about 8 dB under the voice peak. Measure the effects stem alone with `volumedetect`; if it peaks near 0 dB, events are stacking on the same instant.
- Use the user's own effects folder. Do not ship licensed sounds inside a project you share.

## 9. Build in parts, check every part

1. Split the film into parts of 15 to 25 seconds, one composition each (`Part2`, `Part3`...), each with its own `CUTS` array.
2. `npx tsc --noEmit` before every render.
3. Render 12 stills across the part at scale 0.3334, tile them into one sheet with ffmpeg `xstack`, and look: heads cut off, labels under the bars, characters too dark, text overlapping.
4. Render the part, then make a 2 fps contact sheet from the video and look again.
5. Join parts with ffmpeg concat (`-c:v copy`) and lay the full narration over the top.
6. Tell the user what was checked and what was not (for example, not watched at full speed).

## 10. Mistakes already paid for

- Building a whole stretch out of maps: the user wanted characters; maps are inserts.
- Simple pose swaps read as cheap. Use beats with in-betweens, stagger and reactions.
- Non-ASCII text in a JSX attribute string shows raw escape codes: use `text={"Iran\u2013Iraq"}`.
- In PowerShell, `[Math]::Max(0, $x)` rounds a decimal to a whole number; write `[Math]::Max(0.0, [double]$x)`.
- A 3D stamp placed by guesswork lands half out of frame. Check a still at the frame it appears.
