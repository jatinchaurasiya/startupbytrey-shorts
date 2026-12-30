// DropboxFilm v2 — Cinematic Motion v2 rebuild of #4 ("Founders Who Sold A Video, Not A Product").
// Every single spoken clause literally matches its scene, moving background, live screen, and acting beats:
//   f0..99    | "Dropbox got 75,000 users overnight — with a fake demo video." | Set C orbit dolly, live 5K->75K counter, confetti, Drew holds camera
//   f100..145 | "In 2007, MIT grad Drew Houston..."                            | Cut25D parallaxPhoto (MIT Great Dome + light sweep)
//   f146..204 | "...forgot his USB drive on a bus from..."                     | Set D MOVING BUS INTERIOR (scrolling highway lights, road bounce, Drew panics & facepalms)
//   f205..245 | "...Boston to New York."                                       | Cut25D routeMap (animated glowing BOSTON -> NEW YORK path)
//   f246..325 | "So he started coding a folder that synced itself."            | Set A OTS sweep: Drew typing live code (coding_live), flying files, Arash walks in w/ mug
//   f326..387 | "One problem. The real app was buggy."                         | Set B whip-pan: Skeptic w/ paper -> sparking crash_glitch + smoke + Drew panicking
//   f388..408 | "It crashed."                                                  | Cut25D kineticImpact ("CRASHED!" + redFlash)
//   f409..448 | "Nobody could safely download it."                             | Set B rack-focus: sparking screen -> Drew facepalm w/ sweat, staggered Skeptic shrug
//   f449..532 | "So he didn't ship software. He shot a 3-min screen demo."     | Set A bright push-in: Drew w/ camera, live file_sync flying MacBook->Cloud, Arash walks in
//   f533..588 | "Packed it with geeky in-jokes..."                             | Set A tight OTS close-up on live file_sync REC 03:00 screen + Drew grinning
//   f589..630 | "...for early adopters on Digg."                               | Cut25D receiptCard (DIGG FRONT PAGE 2008 + yellow highlighter + VIRAL stamp!)
//   f631..651 | "Wait for the jump."                                           | Cut25D kineticImpact ("WAIT FOR IT...")
//   f652..724 | "Overnight, Dropbox's beta waitlist exploded."                 | Set C heroLow tilt: live chart_rocket + rising 3D bars + flying signup cards
//   f725..750 | "Five thousand." (DEAD-AIR MUSIC DROP)                         | Cut25D splitCompare (BEFORE 5,000 vs OVERNIGHT ???)
//   f751..805 | "To seventy-five thousand people." (PAYOFF CHORD)              | Cut25D counterExplosion (live rolling 5,000 -> 75,000 + shockwave + 3 flying toasts)
//   f806..886 | "No finished launch. No giant ad budget. You see,"             | Set A orbiting dolly: Drew holds cash -> shrugs it away, live 75K monitor
//   f887..969 | "people didn't wait for a file tool. They signed up for..."    | Set A intimate shallow-DOF close-up: Drew leans in lip-syncing warmly
//   f970..1100| "Which is how Dropbox got 75,000 users overnight..."           | Set C seamless loop crane-back + Dutch roll -> matches frame 0 + confetti celebration!
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Character3D, headOf } from "../../inkbeat/char/Character3D";
import type { CharacterSpec, FaceState, HandPropKind } from "../../inkbeat/char/Character3D";
import { CastLight } from "../../inkbeat/core/castLight";
import { useFonts } from "../../inkbeat/core/frame";
import { moodOf } from "../../inkbeat/core/moods";
import { View } from "../../inkbeat/core/View";
import { clamp } from "../../inkbeat/util";
import type { V3 } from "../../inkbeat/types";
import { usePreloadTextures } from "../assets";
import {
  actAt,
  camTrack,
  Cutscene25D,
  orbitKeys,
  speakFace,
  TransitionFX,
} from "../motion";
import type {
  ActingBeat,
  CamKey,
  Cutscene25DSpec,
  LiveScreenMode,
  ShakeHit,
  TimedWord,
} from "../motion";
import { ARASH, DREW, SKEPTIC } from "./cast";
import { DropboxCaptions } from "./DropboxCaptions";
import { BusInteriorSet, DebugRoomSet, DropboxAptSet, DropboxStageSet } from "./Sets";
import { WORDS_DB } from "./words_db";

export const DB_FRAMES = 1101;
export const DB_PART = Math.ceil(DB_FRAMES / 24);

const TIMED_WORDS: TimedWord[] = WORDS_DB.map((w) => ({ word: w.w, t0: w.s, t1: w.e }));

type Shot3D = {
  kind: "3d";
  id: string;
  a: number;
  b: number;
  mood: string;
  set: "A" | "B" | "C" | "D";
  camKeys: CamKey[];
  shakes?: ShakeHit[];
  handheld?: number;
  exposure?: number;
  trans?: "flash" | "redFlash" | "whip";
  liveMode?: LiveScreenMode;
  screenTitle?: string;
  screenSub?: string;
};

type ShotCut = {
  kind: "cut";
  id: string;
  a: number;
  b: number;
  spec: Cutscene25DSpec;
  trans?: "flash" | "redFlash" | "whip";
};

type Shot = Shot3D | ShotCut;

const SHOTS: Shot[] = [
  // 1. 0.00-3.30s — 3-Layer Stun Hook on glowing night stage (orbiting low-hero dolly + live 5K->75K counter!)
  {
    kind: "3d",
    id: "hook",
    a: 0,
    b: 99,
    mood: "night",
    set: "C",
    liveMode: "counter_jump",
    camKeys: orbitKeys({
      target: [0, 2.22, -2.5],
      dur: 3.3,
      radius0: 8.6,
      radius1: 7.4,
      angleDeg0: 11,
      angleDeg1: -5,
      height0: 2.02,
      height1: 2.18,
      fov0: 51,
      fov1: 47,
      roll0: -1.4,
      roll1: 0.6,
      blur: 0.9,
    }),
    shakes: [{ t: 0.45, dur: 0.3, amp: 0.7 }],
  },
  // 2. 3.33-4.83s — MIT grad Drew Houston (2.5D parallax MIT Great Dome)
  {
    kind: "cut",
    id: "mit",
    a: 100,
    b: 145,
    trans: "flash",
    spec: {
      kind: "parallaxPhoto",
      src: "backgrounds/mit-dome.jpg",
      kicker: "CAMBRIDGE · 2007",
      headline: "MIT GRAD",
      sub: "DREW HOUSTON",
      accent: "#00e5ff",
      tint: "#0a366b",
      dir: "in",
    },
  },
  // 3. 4.86-6.80s — "...forgot his USB drive on a bus from..." — REAL MOVING BUS INTERIOR!
  {
    kind: "3d",
    id: "bus",
    a: 146,
    b: 204,
    mood: "night",
    set: "D",
    trans: "flash",
    handheld: 1.8,
    camKeys: [
      { t: 0, pos: [-0.52, 1.82, 2.35], look: [0.08, 1.55, -1.2], fov: 50, roll: -1.2, focus: [0, 1.45, -1.0], blur: 1.3 },
      { t: 1.0, pos: [-0.22, 1.72, 1.65], look: [0.05, 1.56, -1.05], fov: 46, roll: 0.8, focus: [0, 1.48, -1.0], blur: 1.6, ease: "easeOut" },
      { t: 1.95, pos: [0.08, 1.64, 1.12], look: [0.0, 1.54, -1.0], fov: 42, roll: -1.5, focus: [0, 1.52, -1.0], blur: 2.0, ease: "easeOut" },
    ],
    shakes: [{ t: 0.72, dur: 0.3, amp: 0.8 }],
  },
  // 4. 6.83-8.17s — "...Boston to New York." — Animated glowing routeMap!
  {
    kind: "cut",
    id: "route",
    a: 205,
    b: 245,
    spec: {
      kind: "routeMap",
      bgSrc: "backgrounds/usb-drive.jpg",
      fromLabel: "BOSTON",
      toLabel: "NEW YORK",
      kicker: "4-HOUR BUS RIDE",
      headline: "FORGOT HIS USB",
      accent: "#ffe047",
    },
  },
  // 5. 8.20-10.83s — "So he started coding a folder that synced itself." — Set A OTS sweep onto LIVE typing code!
  {
    kind: "3d",
    id: "coding",
    a: 246,
    b: 325,
    mood: "day",
    set: "A",
    trans: "flash",
    liveMode: "coding_live",
    screenTitle: "sync_daemon.py — LIVE",
    camKeys: [
      // Start over-the-shoulder behind/beside Drew looking at the live code monitor
      { t: 0, pos: [-1.45, 1.85, 1.65], look: [0.1, 1.48, -1.0], fov: 48, roll: 0, focus: [0.12, 1.48, -1.0], blur: 1.5 },
      // Sweep wide to reveal Drew typing rapidly + Arash walking in from right with coffee mug!
      { t: 1.45, pos: [0.28, 1.84, 4.35], look: [0.0, 1.56, -1.15], fov: 49, roll: 0.8, focus: [-0.35, 1.5, -1.1], blur: 1.1, ease: "smooth" },
      { t: 2.65, pos: [0.02, 1.76, 3.85], look: [0.05, 1.56, -1.15], fov: 46, roll: 0, focus: [0.0, 1.55, -1.1], blur: 1.2, ease: "easeOut" },
    ],
  },
  // 6. 10.86-12.90s — "One problem. The real app was buggy." — Set B fast WHIP-PAN Skeptic -> sparking Drew!
  {
    kind: "3d",
    id: "buggy",
    a: 326,
    b: 387,
    mood: "cold",
    set: "B",
    trans: "flash",
    camKeys: [
      { t: 0, pos: [-1.35, 1.86, 3.55], look: [-0.88, 1.68, -1.1], fov: 46, roll: -1.0, focus: [-0.88, 1.62, -1.0], blur: 1.5 },
      { t: 0.65, pos: [-1.15, 1.86, 3.45], look: [-0.82, 1.68, -1.1], fov: 46, roll: -0.5, focus: [-0.85, 1.62, -1.0], blur: 1.5, ease: "linear" },
      // Whip-pan across to Drew + sparking giant crash wall!
      { t: 1.15, pos: [0.42, 1.98, 4.55], look: [-0.15, 2.02, -2.2], fov: 49, roll: 1.6, focus: [0.1, 1.8, -1.5], blur: 1.0, ease: "whip" },
      { t: 2.05, pos: [0.1, 2.02, 3.95], look: [-0.3, 2.15, -2.65], fov: 45, roll: -1.2, focus: [-0.35, 2.25, -3.1], blur: 0.9, ease: "easeOut" },
    ],
    shakes: [{ t: 1.4, dur: 0.35, amp: 1.0 }],
  },
  // 7. 12.93-13.60s — "It crashed." — Explosive kineticImpact + redFlash!
  {
    kind: "cut",
    id: "crash",
    a: 388,
    b: 408,
    trans: "redFlash",
    spec: {
      kind: "kineticImpact",
      word: "CRASHED!",
      sub: "BUGGY PROTOTYPE",
      bgColor: "#240610",
      accent: "#ff3b5c",
    },
  },
  // 8. 13.63-14.93s — "Nobody could safely download it." — Rack-focus pull sparking crash screen -> Drew facepalm!
  {
    kind: "3d",
    id: "nodown",
    a: 409,
    b: 448,
    mood: "cold",
    set: "B",
    camKeys: [
      { t: 0, pos: [-0.15, 1.82, 3.7], look: [-0.1, 1.95, -2.4], fov: 46, focus: [-0.45, 2.4, -3.4], blur: 2.1 },
      { t: 0.65, pos: [0.22, 1.72, 3.15], look: [0.42, 1.56, -1.02], fov: 42, focus: [0.48, 1.55, -1.02], blur: 2.3, ease: "easeOut" },
      { t: 1.3, pos: [0.1, 1.72, 2.9], look: [0.35, 1.55, -1.02], fov: 41, focus: [0.45, 1.55, -1.02], blur: 2.2, ease: "linear" },
    ],
  },
  // 9. 14.96-17.73s — "So he didn't ship software. He shot a 3-minute screen demo." — Bright Set A + camera prop + live file_sync!
  {
    kind: "3d",
    id: "demo_shot",
    a: 449,
    b: 532,
    mood: "day",
    set: "A",
    trans: "flash",
    liveMode: "file_sync",
    screenTitle: "REC · 03:00 DEMO",
    screenSub: "SYNCING IN-JOKES ✓",
    camKeys: [
      { t: 0, pos: [0.5, 1.94, 5.25], look: [-0.18, 1.72, -1.3], fov: 52, roll: 0, focus: [0, 1.55, -1.0], blur: 0.9 },
      { t: 1.4, pos: [0.12, 1.82, 4.35], look: [-0.04, 1.62, -1.15], fov: 48, roll: 0.6, focus: [0.1, 1.5, -0.95], blur: 1.0, ease: "smooth" },
      { t: 2.75, pos: [-0.06, 1.76, 3.85], look: [0.06, 1.55, -1.02], fov: 45, roll: 0, focus: [0.12, 1.5, -0.95], blur: 1.1, ease: "easeOut" },
    ],
  },
  // 10. 17.76-19.60s — "Packed it with geeky in-jokes..." — Tight OTS close-up onto LIVE animated file_sync monitor!
  {
    kind: "3d",
    id: "injokes",
    a: 533,
    b: 588,
    mood: "day",
    set: "A",
    liveMode: "file_sync",
    screenTitle: "REC · 03:00 · LIVE",
    screenSub: "GEEKY IN-JOKES ✓",
    camKeys: [
      { t: 0, pos: [0.58, 1.62, 2.35], look: [0.14, 1.48, -0.96], fov: 43, focus: [0.14, 1.48, -0.96], blur: 1.6 },
      { t: 1.85, pos: [0.22, 1.52, 1.78], look: [0.12, 1.48, -0.96], fov: 38, focus: [0.12, 1.48, -0.96], blur: 1.8, ease: "easeOut" },
    ],
  },
  // 11. 19.63-21.00s — "...for early adopters on Digg." — 2.5D receiptCard w/ animated yellow highlighter + VIRAL stamp!
  {
    kind: "cut",
    id: "digg_card",
    a: 589,
    b: 630,
    trans: "flash",
    spec: {
      kind: "receiptCard",
      bgSrc: "backgrounds/macro-code.jpg",
      header: "DIGG.COM // FRONT PAGE · 2008",
      quote: "“Wait… did he just drag a file and sync it live across Macs?!”",
      highlight: "PACKED WITH GEEKY IN-JOKES",
      stamp: "VIRAL!",
      stampColor: "#14a35b",
      accent: "#ffe047",
    },
  },
  // 12. 21.03-21.70s — "Wait for the jump." — High-tension kineticImpact!
  {
    kind: "cut",
    id: "wait",
    a: 631,
    b: 651,
    spec: {
      kind: "kineticImpact",
      word: "WAIT FOR IT...",
      sub: "OVERNIGHT JUMP",
      bgColor: "#061530",
      accent: "#00e5ff",
    },
  },
  // 13. 21.73-24.13s — "Overnight, Dropbox's beta waitlist exploded." — Low-hero Set C + live rocket chart + flying cards!
  {
    kind: "3d",
    id: "explode",
    a: 652,
    b: 724,
    mood: "night",
    set: "C",
    trans: "flash",
    liveMode: "chart_rocket",
    camKeys: [
      { t: 0, pos: [-0.85, 1.55, 5.9], look: [0, 2.55, -3.1], fov: 53, roll: -2.4, focus: [0, 2.2, -2.2], blur: 0.85 },
      { t: 1.4, pos: [0.35, 1.88, 5.45], look: [0, 2.6, -3.2], fov: 50, roll: 1.6, focus: [0, 2.4, -2.6], blur: 0.85, ease: "smooth" },
      { t: 2.4, pos: [0.05, 2.08, 4.9], look: [0, 2.7, -3.3], fov: 48, roll: 0, focus: [0, 2.5, -2.8], blur: 0.8, ease: "easeOut" },
    ],
    shakes: [{ t: 1.6, dur: 0.3, amp: 0.85 }],
  },
  // 14. 24.16-25.00s — "Five thousand." (DEAD-AIR MUSIC DROP!) — splitCompare tension!
  {
    kind: "cut",
    id: "five_k",
    a: 725,
    b: 750,
    spec: {
      kind: "splitCompare",
      leftLabel: "BEFORE 3-MIN VIDEO",
      leftVal: "5,000",
      leftColor: "#14264a",
      rightLabel: "OVERNIGHT JUMP",
      rightVal: "???",
      rightColor: "#0a4c8c",
      kicker: "WAITLIST",
    },
  },
  // 15. 25.03-26.83s — "To seventy-five thousand people." (PAYOFF CHORD!) — counterExplosion spinning 5,000 -> 75,000!
  {
    kind: "cut",
    id: "sev_five",
    a: 751,
    b: 805,
    trans: "flash",
    spec: {
      kind: "counterExplosion",
      bgSrc: "backgrounds/earth-lights.jpg",
      kicker: "15× OVERNIGHT",
      fromNum: 5000,
      toNum: 75000,
      sub: "BETA WAITLIST SIGNUPS",
      accent: "#00e5ff",
      toasts: ["+12,400 new signups", "+41,800 waitlist surge", "#1 ON DIGG FRONT PAGE"],
    },
  },
  // 16. 26.86-29.53s — "No finished launch. No giant ad budget. You see," — Orbiting dolly around Drew shrugging cash away!
  {
    kind: "3d",
    id: "nobudget",
    a: 806,
    b: 886,
    mood: "day",
    set: "A",
    trans: "flash",
    liveMode: "counter_jump",
    screenTitle: "AD SPEND: $0",
    screenSub: "75,000 ORGANIC",
    camKeys: orbitKeys({
      target: [-0.2, 1.55, -1.2],
      dur: 2.66,
      radius0: 5.2,
      radius1: 4.5,
      angleDeg0: -16,
      angleDeg1: 12,
      height0: 1.9,
      height1: 1.78,
      fov0: 50,
      fov1: 46,
      blur: 1.0,
    }),
  },
  // 17. 29.56-32.30s — "people didn't wait for a file tool. They signed up for the feeling." — Intimate shallow-DOF close-up!
  {
    kind: "3d",
    id: "feeling",
    a: 887,
    b: 969,
    mood: "day",
    set: "A",
    liveMode: "file_sync",
    screenTitle: "MAGIC FOLDER",
    screenSub: "IT JUST WORKS ✓",
    camKeys: [
      { t: 0, pos: [-0.25, 1.72, 2.55], look: [-0.72, 1.56, -1.35], fov: 44, focus: [-0.82, 1.54, -1.35], blur: 2.1 },
      { t: 1.5, pos: [-0.52, 1.66, 1.95], look: [-0.82, 1.56, -1.35], fov: 40, focus: [-0.86, 1.56, -1.35], blur: 2.3, ease: "easeOut" },
      { t: 2.75, pos: [-0.62, 1.65, 1.78], look: [-0.84, 1.56, -1.35], fov: 39, focus: [-0.86, 1.56, -1.35], blur: 2.4, ease: "linear" },
    ],
  },
  // 18. 32.33-36.70s — "Which is how Dropbox got 75,000 users overnight — with a fake demo video." — SEAMLESS LOOP + CONFETTI!
  {
    kind: "3d",
    id: "loop_end",
    a: 970,
    b: 1100,
    mood: "night",
    set: "C",
    trans: "flash",
    liveMode: "counter_jump",
    exposure: 0.05,
    camKeys: [
      { t: 0, pos: [-0.55, 2.08, 6.2], look: [0, 2.35, -2.9], fov: 50, roll: -3.2, focus: [0, 1.9, -1.5], blur: 0.9 },
      { t: 2.2, pos: [0.62, 2.15, 6.45], look: [0, 2.3, -2.75], fov: 51, roll: -1.8, focus: [0, 1.85, -1.5], blur: 0.9, ease: "smooth" },
      // Ends near exact frame-0 orbit start pose for seamless rewatch loop!
      { t: 4.35, pos: [1.64, 2.02, 5.94], look: [0, 2.22, -2.5], fov: 51, roll: -1.4, focus: [0, 1.85, -1.5], blur: 0.9, ease: "smooth" },
    ],
    shakes: [{ t: 0.25, dur: 0.3, amp: 0.75 }],
  },
];

const shotAt = (f: number): Shot => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];

// ------------------------------------------------------------------
// Living Keyframed Character Performances (actAt + speakFace + hand props!)
// ------------------------------------------------------------------
const F = {
  calm:    { eyes: "open" as const,  mouth: "smile" as const, brows: "neutral" as const },
  grin:    { eyes: "open" as const,  mouth: "grin" as const,  brows: "raised" as const },
  smug:    { eyes: "half" as const,  mouth: "smirk" as const, brows: "neutral" as const },
  shock:   { eyes: "wide" as const,  mouth: "o" as const,     brows: "raised" as const, sweat: true },
  panic:   { eyes: "wide" as const,  mouth: "open" as const,  brows: "worried" as const, sweat: true, flush: 0.35 },
  worried: { eyes: "open" as const,  mouth: "frown" as const, brows: "worried" as const, sweat: true },
  happy:   { eyes: "squint" as const, mouth: "grin" as const, brows: "raised" as const },
};

const Actor: React.FC<{
  spec: CharacterSpec;
  beats: ActingBeat[];
  localT: number;
  globalT: number;
  fallbackPos: V3;
  fallbackYaw: number;
  camPos: V3;
  moodName: string;
  seed: number;
  isSpeaking?: boolean;
  hold?: HandPropKind | null;
  holdSide?: "L" | "R";
}> = ({ spec, beats, localT, globalT, fallbackPos, fallbackYaw, camPos, moodName, seed, isSpeaking = false, hold = null, holdSide = "R" }) => {
  const res = actAt(beats, localT, globalT, fallbackPos, fallbackYaw, seed);
  const face: FaceState = speakFace(res.face, TIMED_WORDS, globalT, isSpeaking);
  return (
    <>
      <Character3D
        {...spec}
        position={res.pos}
        yaw={res.yaw}
        t={globalT}
        face={face}
        pose={res.pose}
        faceCamera={camPos}
        hold={hold}
        holdSide={holdSide}
      />
      <CastLight at={headOf(res.pos, spec.height, spec.build)} cam={camPos} mood={moodOf(moodName)} k={0.85} />
    </>
  );
};

const Actors: React.FC<{ shot: Shot3D; localT: number; globalT: number; camPos: V3 }> = ({ shot, localT, globalT, camPos }) => {
  switch (shot.id) {
    case "hook":
      return (
        <>
          <Actor
            spec={DREW}
            localT={localT}
            globalT={globalT}
            fallbackPos={[-0.98, 0, -1.15]}
            fallbackYaw={0.34}
            camPos={camPos}
            moodName={shot.mood}
            seed={11}
            isSpeaking
            hold={localT > 2.0 ? "camera" : null}
            beats={[
              { t: 0, pose: "pointUp", face: F.grin, pos: [-1.05, 0, -1.18], energy: 1.2 },
              { t: 1.05, dur: 0.3, pose: "explain", face: F.grin, pos: [-0.92, 0, -1.14], energy: 1.3 },
              { t: 2.1, dur: 0.28, pose: "holdRight", face: F.happy, pos: [-0.88, 0, -1.12], hop: 12, energy: 1.1 },
            ]}
          />
          <Actor
            spec={ARASH}
            localT={localT}
            globalT={globalT}
            fallbackPos={[0.88, 0, -1.22]}
            fallbackYaw={-0.36}
            camPos={camPos}
            moodName={shot.mood}
            seed={22}
            beats={[
              { t: 0, pose: "explain", face: { ...F.calm, look: -0.5 }, pos: [0.95, 0, -1.22], energy: 0.8 },
              { t: 0.55, dur: 0.32, pose: "shocked", face: F.shock, pos: [0.85, 0, -1.2], hop: 8, energy: 1.0 },
              { t: 1.65, dur: 0.35, pose: "celebrate", face: F.happy, pos: [0.82, 0, -1.18], energy: 1.3 },
            ]}
          />
        </>
      );

    case "bus":
      return (
        <Actor
          spec={DREW}
          localT={localT}
          globalT={globalT}
          fallbackPos={[-0.08, 0, -1.05]}
          fallbackYaw={0.18}
          camPos={camPos}
          moodName={shot.mood}
          seed={33}
          isSpeaking
          beats={[
            { t: 0, pose: "think", face: { ...F.worried, look: 0.7 }, pos: [-0.15, 0, -1.08], energy: 1.0 },
            { t: 0.55, dur: 0.28, pose: "shrug", face: { ...F.panic, look: -0.6 }, pos: [-0.05, 0, -1.04], hop: 7, energy: 1.4 },
            { t: 1.2, dur: 0.3, pose: "facepalm", face: F.panic, pos: [-0.02, 0, -1.02], energy: 1.1 },
          ]}
        />
      );

    case "coding":
      return (
        <>
          <Actor
            spec={DREW}
            localT={localT}
            globalT={globalT}
            fallbackPos={[-0.92, 0, -1.3]}
            fallbackYaw={0.48}
            camPos={camPos}
            moodName={shot.mood}
            seed={44}
            isSpeaking
            beats={[
              { t: 0, pose: "typing", face: { ...F.calm, look: 0.45 }, pos: [-0.88, 0, -1.28], energy: 1.5 },
              { t: 1.3, dur: 0.32, pose: "pointScreen", face: F.grin, pos: [-0.95, 0, -1.32], energy: 1.2 },
              { t: 2.1, dur: 0.3, pose: "explain", face: F.happy, pos: [-0.92, 0, -1.3], hop: 6, energy: 1.2 },
            ]}
          />
          <Actor
            spec={ARASH}
            localT={localT}
            globalT={globalT}
            fallbackPos={[1.45, 0, -1.25]}
            fallbackYaw={-0.42}
            camPos={camPos}
            moodName={shot.mood}
            seed={55}
            hold="mug"
            holdSide="R"
            beats={[
              // Walks smoothly into the apartment from the right (triggers automatic walk cycle!)
              { t: 0, pose: "holdRight", face: F.calm, pos: [2.15, 0, -1.25], energy: 0.7 },
              { t: 0.9, dur: 1.0, pose: "holdRight", face: { ...F.calm, look: -0.45 }, pos: [1.38, 0, -1.22], energy: 0.9 },
              { t: 1.95, dur: 0.32, pose: "leanIn", face: F.grin, pos: [1.32, 0, -1.2], energy: 1.0 },
            ]}
          />
        </>
      );

    case "buggy":
      return (
        <>
          <Actor
            spec={SKEPTIC}
            localT={localT}
            globalT={globalT}
            fallbackPos={[-0.86, 0, -1.0]}
            fallbackYaw={0.42}
            camPos={camPos}
            moodName={shot.mood}
            seed={66}
            hold="paper"
            holdSide="L"
            beats={[
              { t: 0, pose: "crossed", face: F.smug, pos: [-0.88, 0, -1.0], energy: 0.8 },
              { t: 0.45, dur: 0.3, pose: "holdLeft", face: { eyes: "angry", mouth: "frown", brows: "angry", look: 0.5 }, pos: [-0.84, 0, -1.0], energy: 1.1 },
              { t: 1.45, dur: 0.25, pose: "shocked", face: F.shock, pos: [-0.95, 0, -1.05], hop: 10, energy: 1.2 },
            ]}
          />
          <Actor
            spec={DREW}
            localT={localT}
            globalT={globalT}
            fallbackPos={[0.48, 0, -1.02]}
            fallbackYaw={-0.4}
            camPos={camPos}
            moodName={shot.mood}
            seed={77}
            isSpeaking
            beats={[
              { t: 0, pose: "typing", face: F.worried, pos: [0.46, 0, -1.02], energy: 1.5 },
              { t: 1.0, dur: 0.24, pose: "deskSlam", face: F.panic, pos: [0.48, 0, -1.02], energy: 1.4 },
              { t: 1.45, dur: 0.24, pose: "shocked", face: F.shock, pos: [0.56, 0, -1.06], hop: 12, energy: 1.4 },
            ]}
          />
        </>
      );

    case "nodown":
      return (
        <>
          <Actor
            spec={SKEPTIC}
            localT={localT}
            globalT={globalT}
            fallbackPos={[-0.86, 0, -1.02]}
            fallbackYaw={0.44}
            camPos={camPos}
            moodName={shot.mood}
            seed={88}
            beats={[
              { t: 0, pose: "crossed", face: F.smug, pos: [-0.86, 0, -1.02], energy: 0.7 },
              { t: 0.5, dur: 0.3, pose: "shrug", face: { ...F.smug, look: 0.6 }, pos: [-0.86, 0, -1.02], energy: 0.9 },
            ]}
          />
          <Actor
            spec={DREW}
            localT={localT}
            globalT={globalT}
            fallbackPos={[0.46, 0, -1.02]}
            fallbackYaw={-0.36}
            camPos={camPos}
            moodName={shot.mood}
            seed={99}
            isSpeaking
            beats={[
              { t: 0, pose: "shrug", face: F.worried, pos: [0.46, 0, -1.02], energy: 0.9 },
              { t: 0.25, dur: 0.3, pose: "facepalm", face: F.panic, pos: [0.46, 0, -1.02], energy: 1.0 },
            ]}
          />
        </>
      );

    case "demo_shot":
    case "injokes":
      return (
        <>
          <Actor
            spec={DREW}
            localT={localT}
            globalT={globalT}
            fallbackPos={[-0.96, 0, -1.35]}
            fallbackYaw={0.44}
            camPos={camPos}
            moodName={shot.mood}
            seed={101}
            isSpeaking
            hold={shot.id === "demo_shot" ? "camera" : null}
            holdSide="R"
            beats={
              shot.id === "demo_shot"
                ? [
                    { t: 0, pose: "explain", face: F.calm, pos: [-1.02, 0, -1.36], energy: 1.1 },
                    { t: 0.95, dur: 0.32, pose: "holdRight", face: F.grin, pos: [-0.95, 0, -1.34], hop: 7, energy: 1.2 },
                    { t: 1.9, dur: 0.32, pose: "pointScreen", face: F.happy, pos: [-0.94, 0, -1.34], energy: 1.2 },
                  ]
                : [
                    { t: 0, pose: "pointScreen", face: F.grin, pos: [-0.92, 0, -1.34], energy: 1.1 },
                    { t: 0.9, dur: 0.3, pose: "leanIn", face: F.happy, pos: [-0.88, 0, -1.32], energy: 1.2 },
                  ]
            }
          />
          <Actor
            spec={ARASH}
            localT={localT}
            globalT={globalT}
            fallbackPos={[1.38, 0, -1.25]}
            fallbackYaw={-0.38}
            camPos={camPos}
            moodName={shot.mood}
            seed={102}
            beats={[
              { t: 0, pose: "think", face: { ...F.calm, look: -0.5 }, pos: [1.65, 0, -1.26], energy: 0.8 },
              { t: 0.85, dur: 0.85, pose: "explain", face: F.grin, pos: [1.34, 0, -1.22], energy: 1.0 },
              { t: 1.9, dur: 0.3, pose: "pointUp", face: F.happy, pos: [1.3, 0, -1.22], hop: 8, energy: 1.2 },
            ]}
          />
        </>
      );

    case "explode":
      return (
        <>
          <Actor
            spec={DREW}
            localT={localT}
            globalT={globalT}
            fallbackPos={[-0.95, 0, -1.18]}
            fallbackYaw={0.35}
            camPos={camPos}
            moodName={shot.mood}
            seed={111}
            isSpeaking
            beats={[
              { t: 0, pose: "shocked", face: F.shock, pos: [-1.0, 0, -1.2], energy: 1.2 },
              { t: 0.85, dur: 0.3, pose: "pointUp", face: F.grin, pos: [-0.94, 0, -1.16], hop: 12, energy: 1.3 },
              { t: 1.6, dur: 0.32, pose: "celebrate", face: F.happy, pos: [-0.92, 0, -1.15], hop: 14, energy: 1.4 },
            ]}
          />
          <Actor
            spec={ARASH}
            localT={localT}
            globalT={globalT}
            fallbackPos={[0.88, 0, -1.22]}
            fallbackYaw={-0.36}
            camPos={camPos}
            moodName={shot.mood}
            seed={112}
            beats={[
              { t: 0, pose: "leanIn", face: { ...F.calm, look: -0.4 }, pos: [0.92, 0, -1.24], energy: 0.9 },
              { t: 0.55, dur: 0.28, pose: "shocked", face: F.shock, pos: [0.88, 0, -1.22], hop: 10, energy: 1.2 },
              { t: 1.45, dur: 0.32, pose: "wave", face: F.happy, pos: [0.85, 0, -1.2], energy: 1.3 },
            ]}
          />
        </>
      );

    case "nobudget":
      return (
        <>
          <Actor
            spec={DREW}
            localT={localT}
            globalT={globalT}
            fallbackPos={[-0.95, 0, -1.35]}
            fallbackYaw={0.42}
            camPos={camPos}
            moodName={shot.mood}
            seed={121}
            isSpeaking
            hold="cash"
            holdSide="R"
            beats={[
              { t: 0, pose: "holdRight", face: F.smug, pos: [-1.02, 0, -1.36], energy: 1.1 },
              { t: 0.95, dur: 0.32, pose: "shrug", face: F.grin, pos: [-0.92, 0, -1.32], hop: 6, energy: 1.3 },
              { t: 1.85, dur: 0.32, pose: "explain", face: F.calm, pos: [-0.88, 0, -1.32], energy: 1.2 },
            ]}
          />
          <Actor
            spec={ARASH}
            localT={localT}
            globalT={globalT}
            fallbackPos={[1.35, 0, -1.24]}
            fallbackYaw={-0.38}
            camPos={camPos}
            moodName={shot.mood}
            seed={122}
            beats={[
              { t: 0, pose: "think", face: { ...F.calm, look: -0.5 }, pos: [1.42, 0, -1.26], energy: 0.8 },
              { t: 0.7, dur: 0.35, pose: "explain", face: F.grin, pos: [1.32, 0, -1.22], energy: 1.0 },
              { t: 1.7, dur: 0.3, pose: "pointLeft", face: F.happy, pos: [1.3, 0, -1.22], energy: 1.1 },
            ]}
          />
        </>
      );

    case "feeling":
      return (
        <>
          <Actor
            spec={DREW}
            localT={localT}
            globalT={globalT}
            fallbackPos={[-0.86, 0, -1.35]}
            fallbackYaw={0.28}
            camPos={camPos}
            moodName={shot.mood}
            seed={131}
            isSpeaking
            beats={[
              { t: 0, pose: "explain", face: F.calm, pos: [-0.88, 0, -1.35], energy: 1.0 },
              { t: 1.1, dur: 0.36, pose: "leanIn", face: F.grin, pos: [-0.84, 0, -1.32], energy: 1.1 },
              { t: 2.0, dur: 0.34, pose: "pointUp", face: F.happy, pos: [-0.84, 0, -1.32], hop: 6, energy: 1.1 },
            ]}
          />
          <Actor
            spec={ARASH}
            localT={localT}
            globalT={globalT}
            fallbackPos={[1.38, 0, -1.26]}
            fallbackYaw={-0.38}
            camPos={camPos}
            moodName={shot.mood}
            seed={132}
            beats={[{ t: 0, pose: "idle", face: F.grin, pos: [1.38, 0, -1.26], energy: 0.7 }]}
          />
        </>
      );

    case "loop_end":
      return (
        <>
          <Actor
            spec={DREW}
            localT={localT}
            globalT={globalT}
            fallbackPos={[-0.95, 0, -1.15]}
            fallbackYaw={0.34}
            camPos={camPos}
            moodName={shot.mood}
            seed={141}
            isSpeaking
            hold={localT > 2.2 ? "camera" : null}
            beats={[
              { t: 0, pose: "celebrate", face: F.happy, pos: [-0.95, 0, -1.16], hop: 14, energy: 1.4 },
              { t: 1.4, dur: 0.35, pose: "explain", face: F.grin, pos: [-0.98, 0, -1.16], energy: 1.2 },
              // Settles into frame-0 hook pose ("pointUp") for seamless visual loop!
              { t: 3.1, dur: 0.4, pose: "pointUp", face: F.grin, pos: [-1.05, 0, -1.18], energy: 1.2 },
            ]}
          />
          <Actor
            spec={ARASH}
            localT={localT}
            globalT={globalT}
            fallbackPos={[0.85, 0, -1.22]}
            fallbackYaw={-0.36}
            camPos={camPos}
            moodName={shot.mood}
            seed={142}
            beats={[
              { t: 0, pose: "wave", face: F.happy, pos: [0.82, 0, -1.2], energy: 1.4 },
              { t: 1.6, dur: 0.4, pose: "celebrate", face: F.grin, pos: [0.88, 0, -1.22], hop: 10, energy: 1.3 },
              { t: 3.3, dur: 0.4, pose: "explain", face: F.calm, pos: [0.95, 0, -1.22], energy: 0.9 },
            ]}
          />
        </>
      );

    default:
      return null;
  }
};

const ASSET_FILES = [
  "backgrounds/sf-office.jpg",
  "backgrounds/boardroom.jpg",
  "backgrounds/sf-night.jpg",
  "logos/dropbox.svg",
  "logos/dropbox_white.svg",
];

export const DropboxFilm: React.FC<{ from?: number; audio?: boolean }> = ({ from = 0, audio = true }) => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSET_FILES);
  const g = useCurrentFrame() + from;
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#08132b" }} />;

  const globalT = g / 30;
  const shot = shotAt(g);
  const ageFrames = g - shot.a;
  const localT = ageFrames / 30;
  const shotProg = clamp(ageFrames / Math.max(1, shot.b - shot.a), 0, 1);

  // Layer 3 of the 3-layer hook (0-2.8s only, pops on frame 0!)
  const hookAlpha = g < 84 ? (g < 74 ? 1 : (84 - g) / 10) : 0;

  let body: React.ReactNode;
  let whipBlur = 0;

  if (shot.kind === "cut") {
    body = <Cutscene25D spec={shot.spec} f={g} a={shot.a} b={shot.b} />;
  } else {
    const camEval = camTrack(shot.camKeys, localT, globalT, {
      handheld: shot.handheld ?? 1,
      shakes: shot.shakes,
    });
    whipBlur = camEval.whipBlur;

    const barProg = shot.id === "explode" ? clamp(shotProg * 1.15, 0.15, 1) : 1;
    const confettiT = shot.id === "hook" ? localT - 0.35 : shot.id === "loop_end" ? localT - 0.1 : -1;

    body = (
      <View
        mood={moodOf(shot.mood)}
        cam={camEval.cam}
        t={globalT}
        focus={camEval.focus}
        blur={camEval.blur}
        exposure={shot.exposure ?? 0}
        sky={false}
      >
        {shot.set === "A" ? (
          <DropboxAptSet
            mode={shot.liveMode ?? "file_sync"}
            progress={shot.id === "nobudget" ? 1 : shotProg}
            t={globalT}
            screenTitle={shot.screenTitle}
            screenSub={shot.screenSub}
            flyingFiles={shot.id === "coding"}
          />
        ) : null}
        {shot.set === "B" ? (
          <DebugRoomSet progress={shotProg} t={globalT} sparking />
        ) : null}
        {shot.set === "C" ? (
          <DropboxStageSet
            barProg={barProg}
            logoSign={1}
            valSign={1}
            mode={shot.liveMode ?? "counter_jump"}
            progress={shot.id === "hook" ? clamp(shotProg * 1.35, 0, 1) : shot.id === "explode" ? shotProg : 1}
            t={globalT}
            confettiT={confettiT}
            flyingCards={shot.id === "explode"}
          />
        ) : null}
        {shot.set === "D" ? <BusInteriorSet t={globalT} /> : null}
        <Actors shot={shot} localT={localT} globalT={globalT} camPos={camEval.cam.pos} />
      </View>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#08132b" }}>
      {body}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 40,
          padding: "8px 18px",
          borderRadius: 10,
          background: "rgba(8,19,43,0.8)",
          fontFamily: "Poppins, sans-serif",
          color: "#f7efdc",
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 3.5,
        }}
      >
        STARTUP STORIES <span style={{ color: "#00e5ff" }}>{"//"}</span> DROPBOX
      </div>
      {hookAlpha > 0 ? (
        <div
          style={{
            position: "absolute",
            top: 152,
            left: 44,
            right: 44,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: hookAlpha,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              background: "#ffe047",
              color: "#061530",
              fontFamily: "Poppins, Arial Black, sans-serif",
              fontWeight: 900,
              fontSize: 32,
              letterSpacing: 3,
              padding: "7px 22px",
              borderRadius: 10,
              boxShadow: "0 8px 24px rgba(0,0,0,0.55)",
              transform: "rotate(-1.5deg)",
            }}
          >
            FAKE DEMO VIDEO?
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: "Poppins, Arial Black, sans-serif",
              fontWeight: 900,
              fontSize: 66,
              color: "#75f5a0",
              WebkitTextStroke: "6px #061530",
              paintOrder: "stroke fill",
              textShadow: "0 8px 24px rgba(0,0,0,0.85)",
            }}
          >
            75K OVERNIGHT
          </div>
        </div>
      ) : null}
      <DropboxCaptions t={globalT} />
      <TransitionFX kind={shot.trans} ageFrames={ageFrames} whipBlur={whipBlur} />
      {audio ? <Audio src={staticFile("narration/dropbox_v2.mp3")} /> : null}
    </AbsoluteFill>
  );
};
