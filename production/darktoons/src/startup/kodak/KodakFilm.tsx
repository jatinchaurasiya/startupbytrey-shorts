// KodakFilm: "Companies That Killed Their Own Best Product" (pick #3, Steve Sasson / Eastman Kodak).
// FIRST full film built on the upgraded 2D-on-3D pipeline:
//   - 2D hand-drawn SVG cartoon characters ONLY (`perform2D` + `<Cutout>` + `useLiveSprites` + `<Redraw>`) — ZERO Character3D!
//   - Dressed, living 3D sets (KodakLabSet, KodakBoardroomSet, KodakStageSet) with animated ToasterCamera3D & LiveCanvasScreen
//   - Varied cinematic camera choreography (orbit, OTS, heroLow, whip-pan, rack-focus, impact shakes)
//   - All 6 Cutscene25D modes (parallaxPhoto w/ REAL Steve Sasson sketch & 35mm film, splitCompare, receiptCard, kineticImpact, counterExplosion)
// Strictly locked to production/darktoons/work/kodak/phrases.json (44.02 s = 1320 f @ 30 fps).
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { useFonts } from "../../inkbeat/core/frame";
import { moodOf } from "../../inkbeat/core/moods";
import { View } from "../../inkbeat/core/View";
import { clamp } from "../../inkbeat/util";
import { usePreloadTextures } from "../assets";
import {
  camTrack,
  Cutout,
  Cutscene25D,
  orbitKeys,
  perform2D,
  Redraw,
  TransitionFX,
  useLiveSprites,
} from "../motion";
import type {
  Beat2D,
  CamKey,
  Cutscene25DSpec,
  LiveScreenMode,
  ShakeHit,
  SpriteReg,
  TimedWord,
} from "../motion";
import { ANALYST, EXEC, STEVE } from "./cast";
import { KodakCaptions } from "./KodakCaptions";
import { KodakBoardroomSet, KodakLabSet, KodakStageSet } from "./Sets";
import { WORDS_KD } from "./words_kd";

export const KD_FRAMES = 1320;
export const KD_PART = Math.ceil(KD_FRAMES / 24);

const TIMED_WORDS: TimedWord[] = WORDS_KD.map((w) => ({ word: w.w, t0: w.s, t1: w.e }));

type Shot3D = {
  kind: "3d";
  id: string;
  a: number;
  b: number;
  mood: string;
  set: "A" | "B" | "C";
  camKeys: CamKey[];
  shakes?: ShakeHit[];
  handheld?: number;
  exposure?: number;
  trans?: "flash" | "redFlash" | "whip";
  liveMode?: LiveScreenMode;
  screenTitle?: string;
  screenSub?: string;
  bannerText?: string;
  crashing?: boolean;
  flyingPapers?: boolean;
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
  // 1. 0.00-3.93s — 3-Layer Stun Hook: Kodak stage glowing yellow/red + tanking chart + Steve & Exec reacting!
  {
    kind: "3d",
    id: "hook",
    a: 0,
    b: 118,
    mood: "night",
    set: "C",
    liveMode: "chart_tank",
    screenTitle: "1975 → 2012",
    bannerText: "KODAK · 1975 → 2012",
    crashing: true,
    camKeys: orbitKeys({
      target: [0, 2.25, -2.5],
      dur: 3.93,
      radius0: 8.6,
      radius1: 7.4,
      angleDeg0: 10,
      angleDeg1: -6,
      height0: 2.02,
      height1: 2.18,
      fov0: 51,
      fov1: 47,
      roll0: -1.4,
      roll1: 0.6,
      blur: 0.85,
    }),
    shakes: [{ t: 0.4, dur: 0.32, amp: 0.8 }],
  },
  // 2. 3.96-6.93s — "Twenty-four-year-old engineer Steve Sasson built it from spare lab parts." (Warm 1975 lab + 2D Steve!)
  {
    kind: "3d",
    id: "lab_intro",
    a: 119,
    b: 208,
    mood: "golden",
    set: "A",
    trans: "flash",
    liveMode: "coding_live",
    screenTitle: "PROTOTYPE · DEC 1975",
    screenSub: "SPARE LAB PARTS",
    camKeys: [
      { t: 0, pos: [-1.45, 1.9, 4.95], look: [-0.25, 1.68, -1.55], fov: 50, roll: -0.8, focus: [-0.9, 1.6, -1.65], blur: 1.0 },
      { t: 1.5, pos: [-0.2, 1.82, 4.25], look: [-0.15, 1.58, -1.25], fov: 47, roll: 0.5, focus: [-0.1, 1.48, -0.9], blur: 1.1, ease: "smooth" },
      { t: 2.95, pos: [0.35, 1.72, 3.65], look: [-0.08, 1.52, -1.0], fov: 45, roll: 0, focus: [-0.08, 1.5, -0.85], blur: 1.2, ease: "easeOut" },
    ],
  },
  // 3. 6.96-9.13s — "A movie lens. A tiny sensor." — ACTUAL Steve Sasson 1975 prototype sketch!
  {
    kind: "cut",
    id: "proto_sketch",
    a: 209,
    b: 274,
    trans: "flash",
    spec: {
      kind: "parallaxPhoto",
      src: "backgrounds/kodak-proto.jpg",
      kicker: "ACTUAL 1975 PROTOTYPE",
      headline: "DIGITAL CAMERA",
      sub: "SUPER 8 LENS + CCD SENSOR",
      accent: "#ffb700",
      tint: "#2b2008",
      dir: "in",
    },
  },
  // 4. 9.16-11.07s — "A cassette tape. Eight pounds heavy." — Crisp 2.5D splitCompare!
  {
    kind: "cut",
    id: "specs_split",
    a: 275,
    b: 332,
    spec: {
      kind: "splitCompare",
      leftLabel: "SAVED TO",
      leftVal: "CASSETTE",
      leftColor: "#1b2845",
      rightLabel: "WEIGHT",
      rightVal: "8 LBS",
      rightColor: "#b81d33",
      kicker: "1975 TECH",
    },
  },
  // 5. 11.10-14.97s — "Point-zero-one megapixels. 23 seconds to save one blurry photo." — Back to 1975 Lab close-up!
  {
    kind: "3d",
    id: "slow_save",
    a: 333,
    b: 449,
    mood: "golden",
    set: "A",
    trans: "flash",
    liveMode: "counter_jump",
    screenTitle: "SAVING 0.01 MP PHOTO...",
    screenSub: "100×100 PX · B&W",
    camKeys: [
      { t: 0, pos: [0.85, 1.65, 3.2], look: [0.22, 1.48, -1.05], fov: 46, focus: [1.1, 1.32, -0.95], blur: 1.3 },
      { t: 1.9, pos: [-0.15, 1.8, 3.85], look: [-0.4, 1.6, -1.45], fov: 47, focus: [-0.85, 1.6, -1.65], blur: 1.1, ease: "smooth" },
      { t: 3.8, pos: [-0.65, 1.72, 3.25], look: [-0.65, 1.62, -1.55], fov: 43, focus: [-0.95, 1.65, -1.65], blur: 1.4, ease: "easeOut" },
    ],
  },
  // 6. 15.00-17.90s — "Kodak patented it in 1978. Then froze." — 2.5D receiptCard w/ REAL patent #4,131,919!
  {
    kind: "cut",
    id: "patent",
    a: 450,
    b: 537,
    trans: "flash",
    spec: {
      kind: "receiptCard",
      bgSrc: "backgrounds/kodak-tower.jpg",
      header: "U.S. PATENT #4,131,919 · DEC 26, 1978",
      quote: "“Electronic still camera — inventor Steven J. Sasson, Eastman Kodak Co.”",
      highlight: "THEN FROZE.",
      stamp: "SHELVED",
      stampColor: "#e31837",
      accent: "#ffb700",
    },
  },
  // 7. 17.93-21.17s — "Film was their cash machine, with profit margins near 70%." — REAL 35mm Kodak film roll photo!
  {
    kind: "cut",
    id: "film_cash",
    a: 538,
    b: 635,
    spec: {
      kind: "parallaxPhoto",
      src: "backgrounds/kodak-film.jpg",
      kicker: "KODAK'S CASH MACHINE",
      headline: "~70% MARGIN",
      sub: "FILM, PAPER & CHEMICALS",
      accent: "#ffb700",
      tint: "#402604",
      dir: "panRight",
    },
  },
  // 8. 21.20-23.40s — "A camera with no film didn't look like the future." — Rich Kodak Boardroom w/ towering film stacks!
  {
    kind: "3d",
    id: "boardroom",
    a: 636,
    b: 702,
    mood: "lamp",
    set: "B",
    trans: "flash",
    flyingPapers: true,
    camKeys: [
      { t: 0, pos: [-1.1, 1.98, 4.95], look: [0.0, 1.85, -1.6], fov: 50, roll: -1.2, focus: [-0.82, 1.68, -0.82], blur: 1.0 },
      { t: 1.1, pos: [0.25, 1.86, 4.35], look: [0.0, 1.8, -1.3], fov: 48, roll: 0.6, focus: [0.78, 1.65, -0.88], blur: 1.1, ease: "whip" },
      { t: 2.2, pos: [0.15, 1.82, 3.95], look: [-0.08, 1.78, -1.2], fov: 46, roll: 0, focus: [0, 1.72, -0.95], blur: 1.1, ease: "easeOut" },
    ],
  },
  // 9. 23.43-24.43s — "It looked like a threat." — Punchy red kineticImpact!
  {
    kind: "cut",
    id: "threat",
    a: 703,
    b: 733,
    trans: "redFlash",
    spec: {
      kind: "kineticImpact",
      word: "A THREAT.",
      sub: "NO FILM = NO PROFITS",
      bgColor: "#24060d",
      accent: "#e31837",
    },
  },
  // 10. 24.46-27.93s — "Executives reportedly told Sasson: 'That's cute — don't tell anyone.'" — Tight 2D Exec + Steve!
  {
    kind: "3d",
    id: "cute",
    a: 734,
    b: 838,
    mood: "lamp",
    set: "B",
    trans: "flash",
    camKeys: [
      { t: 0, pos: [-0.55, 1.82, 3.65], look: [-0.62, 1.68, -0.88], fov: 44, focus: [-0.82, 1.66, -0.82], blur: 1.6 },
      { t: 1.65, pos: [0.18, 1.8, 3.95], look: [0.0, 1.68, -0.9], fov: 46, focus: [0.1, 1.66, -0.88], blur: 1.3, ease: "whip" },
      { t: 3.45, pos: [0.42, 1.74, 3.35], look: [0.65, 1.64, -0.88], fov: 43, focus: [0.82, 1.64, -0.88], blur: 1.8, ease: "easeOut" },
    ],
    shakes: [{ t: 2.1, dur: 0.28, amp: 0.65 }],
  },
  // 11. 27.96-31.83s — "Even when Kodak later sold digital cameras, it never ditched film fast enough." — Real Kodak Tower!
  {
    kind: "cut",
    id: "tower_delay",
    a: 839,
    b: 955,
    trans: "flash",
    spec: {
      kind: "parallaxPhoto",
      src: "backgrounds/kodak-tower.jpg",
      kicker: "ROCHESTER · 1990s–2000s",
      headline: "TOO LATE",
      sub: "HELD ONTO FILM TOO LONG",
      accent: "#ff5c77",
      tint: "#280814",
      dir: "out",
    },
  },
  // 12. 31.86-32.73s — "Wait for the year." (Pre-drop tension!)
  {
    kind: "cut",
    id: "wait",
    a: 956,
    b: 982,
    spec: {
      kind: "kineticImpact",
      word: "WAIT FOR IT...",
      sub: "THE FALL",
      bgColor: "#0e0a1a",
      accent: "#ffb700",
    },
  },
  // 13. 32.76-35.90s — "January 2012. Eastman Kodak filed for bankruptcy." (DEAD-AIR DROP -> PAYOFF STING!)
  {
    kind: "cut",
    id: "bankrupt_cut",
    a: 983,
    b: 1077,
    trans: "redFlash",
    spec: {
      kind: "counterExplosion",
      bgSrc: "backgrounds/kodak-tower.jpg",
      kicker: "CHAPTER 11 BANKRUPTCY",
      fromNum: 1975,
      toNum: 2012,
      plainNumber: true,
      sub: "EASTMAN KODAK · JAN 19, 2012",
      accent: "#e31837",
      toasts: ["1975: Invented digital", "1978: Patented & shelved", "2012: Filed bankruptcy"],
    },
  },
  // 14. 35.93-39.50s — "Kodak didn't miss the future. It invented it — then protected the past." — Close-up 2D Steve!
  {
    kind: "3d",
    id: "lesson",
    a: 1078,
    b: 1185,
    mood: "golden",
    set: "A",
    trans: "flash",
    liveMode: "chart_tank",
    screenTitle: "PROTECTED THE PAST",
    screenSub: "MISSED THE PIVOT",
    camKeys: [
      { t: 0, pos: [-0.85, 1.8, 3.65], look: [-0.65, 1.65, -1.55], fov: 44, focus: [-0.92, 1.65, -1.65], blur: 1.5 },
      { t: 1.9, pos: [-0.35, 1.72, 3.1], look: [-0.8, 1.65, -1.65], fov: 41, focus: [-0.95, 1.65, -1.65], blur: 2.0, ease: "easeOut" },
      { t: 3.55, pos: [-0.15, 1.75, 3.45], look: [-0.45, 1.62, -1.35], fov: 43, focus: [-0.92, 1.62, -1.65], blur: 1.8, ease: "smooth" },
    ],
  },
  // 15. 39.53-44.00s — "Which is how Kodak invented the digital camera in 1975 — and still went bankrupt." — SEAMLESS LOOP!
  {
    kind: "3d",
    id: "loop_end",
    a: 1186,
    b: 1319,
    mood: "night",
    set: "C",
    trans: "flash",
    liveMode: "chart_tank",
    screenTitle: "1975 → 2012",
    bannerText: "KODAK · 1975 → 2012",
    crashing: true,
    exposure: 0.05,
    camKeys: [
      { t: 0, pos: [-0.55, 2.08, 6.2], look: [0, 2.32, -2.85], fov: 50, roll: -3.2, focus: [0, 1.9, -1.5], blur: 0.9 },
      { t: 2.2, pos: [0.68, 2.12, 6.45], look: [0, 2.28, -2.65], fov: 51, roll: -1.4, focus: [0, 1.85, -1.5], blur: 0.9, ease: "smooth" },
      // Matches frame-0 orbit start pose for seamless rewatch loop!
      { t: 4.45, pos: [1.49, 2.02, 5.97], look: [0, 2.25, -2.5], fov: 51, roll: -1.4, focus: [0, 1.85, -1.5], blur: 0.9, ease: "smooth" },
    ],
    shakes: [{ t: 0.3, dur: 0.3, amp: 0.75 }],
  },
];

const shotAt = (f: number): Shot => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];

const ASSET_FILES = [
  "backgrounds/kodak-tower.jpg",
  "logos/kodak_red.svg",
];

// Separate inner component for 3D+2D shots so `useLiveSprites(reg)` is called consistently
const Scene3DWith2DCast: React.FC<{
  shot: Shot3D;
  localT: number;
  globalT: number;
  shotProg: number;
}> = ({ shot, localT, globalT, shotProg }) => {
  const camEval = camTrack(shot.camKeys, localT, globalT, {
    handheld: shot.handheld ?? 1,
    shakes: shot.shakes,
  });

  // Collect crisp live 2D hand-drawn SVGs for every character in this frame!
  const reg: SpriteReg = {};

  type DrawnActor = {
    key: string;
    sprite: string;
    pos: [number, number, number];
    h: number;
    flip?: boolean;
    squash: number;
    tilt: number;
    hop: number;
  };
  const actors: DrawnActor[] = [];

  if (shot.id === "hook" || shot.id === "loop_end") {
    const steveBeats: Beat2D[] = [
      { t: -0.5, pose: "hold", expr: "shocked", prop: "camera", yaw: 0.25, pos: [-1.25, 0, -1.65] },
      { t: 1.1, dur: 0.5, pose: "point", expr: "happy", yaw: 0.35, wag: 10, hop: 0.1, pos: [-1.18, 0, -1.62] },
      { t: 2.5, dur: 0.55, pose: "shrug", expr: "weary", yaw: 0.15, pos: [-1.25, 0, -1.65] },
    ];
    const execBeats: Beat2D[] = [
      { t: -0.5, pose: "hips", expr: "smug", yaw: -0.25, pos: [1.28, 0, -1.68] },
      { t: 0.55, dur: 0.48, pose: "spread", expr: "angry", yaw: -0.3, hop: 0.08, stomp: 0.03, pos: [1.22, 0, -1.64] },
      { t: 2.2, dur: 0.55, pose: "facepalm", expr: "crying", yaw: -0.15, pos: [1.28, 0, -1.68] },
    ];
    const s = perform2D(reg, "steve", STEVE, steveBeats, localT, globalT, [-1.25, 0, -1.65], 11, {
      words: TIMED_WORDS,
      isSpeaking: true,
      hits: [0.4],
    });
    const e = perform2D(reg, "exec", EXEC, execBeats, localT, globalT, [1.28, 0, -1.68], 22, {
      hits: [0.4],
    });
    actors.push(
      { key: "steve", sprite: s.sprite, pos: s.pos, h: 2.38, squash: s.squash, tilt: s.tilt, hop: s.hop },
      { key: "exec", sprite: e.sprite, pos: e.pos, h: 2.48, flip: true, squash: e.squash, tilt: e.tilt, hop: e.hop },
    );
  } else if (shot.id === "lab_intro") {
    const steveBeats: Beat2D[] = [
      { t: -0.5, pose: "typing", expr: "happy", yaw: 0.3, pos: [-1.05, 0, -1.65] },
      { t: 1.0, dur: 0.5, pose: "hold", expr: "happy", prop: "camera", yaw: 0.25, hop: 0.1, pos: [-0.95, 0, -1.62] },
      { t: 2.1, dur: 0.5, pose: "point", expr: "smug", yaw: 0.38, wag: 10, pos: [-0.98, 0, -1.64] },
    ];
    const analystBeats: Beat2D[] = [
      { t: -0.5, pose: "hold", expr: "neutral", prop: "coffee", yaw: -0.35, pos: [2.25, 0, -1.65] },
      { t: 0.85, dur: 1.05, pose: "hold", expr: "shocked", prop: "coffee", yaw: -0.45, pos: [1.38, 0, -1.62] },
      { t: 2.0, dur: 0.48, pose: "cheer", expr: "happy", yaw: -0.3, hop: 0.08, pos: [1.36, 0, -1.62] },
    ];
    const s = perform2D(reg, "steve", STEVE, steveBeats, localT, globalT, [-1.05, 0, -1.65], 31, {
      words: TIMED_WORDS,
      isSpeaking: true,
    });
    const a = perform2D(reg, "analyst", ANALYST, analystBeats, localT, globalT, [1.5, 0, -1.65], 42);
    actors.push(
      { key: "steve", sprite: s.sprite, pos: s.pos, h: 2.42, squash: s.squash, tilt: s.tilt, hop: s.hop },
      { key: "analyst", sprite: a.sprite, pos: a.pos, h: 2.35, flip: true, squash: a.squash, tilt: a.tilt, hop: a.hop },
    );
  } else if (shot.id === "slow_save" || shot.id === "lesson") {
    const steveBeats: Beat2D[] =
      shot.id === "slow_save"
        ? [
            { t: -0.5, pose: "hold", expr: "suspicious", prop: "usb", yaw: 0.35, pos: [-0.98, 0, -1.65] },
            { t: 1.4, dur: 0.52, pose: "shrug", expr: "weary", yaw: 0.15, pos: [-0.94, 0, -1.64] },
            { t: 2.7, dur: 0.5, pose: "facepalm", expr: "shocked", yaw: -0.1, pos: [-0.96, 0, -1.65] },
          ]
        : [
            { t: -0.5, pose: "spread", expr: "sad", yaw: 0.15, pos: [-0.98, 0, -1.65] },
            { t: 1.35, dur: 0.55, pose: "hold", expr: "smug", prop: "camera", yaw: 0.28, nod: true, pos: [-0.95, 0, -1.64] },
            { t: 2.5, dur: 0.5, pose: "point", expr: "happy", yaw: 0.22, wag: 8, pos: [-0.95, 0, -1.64] },
          ];
    const s = perform2D(reg, "steve", STEVE, steveBeats, localT, globalT, [-0.98, 0, -1.65], 53, {
      words: TIMED_WORDS,
      isSpeaking: true,
    });
    actors.push({ key: "steve", sprite: s.sprite, pos: s.pos, h: 2.42, squash: s.squash, tilt: s.tilt, hop: s.hop });
  } else if (shot.id === "boardroom" || shot.id === "cute") {
    const execBeats: Beat2D[] =
      shot.id === "boardroom"
        ? [
            { t: -0.5, pose: "hips", expr: "smug", yaw: 0.3, pos: [-0.92, 0, -0.85] },
            { t: 0.75, dur: 0.5, pose: "hold", expr: "angry", prop: "cash", yaw: 0.42, wag: 8, stomp: 0.03, pos: [-0.85, 0, -0.82] },
          ]
        : [
            { t: -0.5, pose: "hips", expr: "smug", yaw: 0.35, pos: [-0.88, 0, -0.82] },
            { t: 0.9, dur: 0.48, pose: "point", expr: "angry", yaw: 0.48, wag: 12, pos: [-0.82, 0, -0.82] },
            { t: 2.1, dur: 0.5, pose: "spread", expr: "smug", yaw: 0.3, pos: [-0.84, 0, -0.82] },
          ];
    const steveBeats: Beat2D[] =
      shot.id === "boardroom"
        ? [
            { t: -0.5, pose: "hold", expr: "happy", prop: "camera", yaw: -0.35, pos: [0.85, 0, -0.88] },
            { t: 1.15, dur: 0.5, pose: "shrug", expr: "shocked", yaw: -0.4, hop: 0.08, pos: [0.88, 0, -0.9] },
          ]
        : [
            { t: -0.5, pose: "hold", expr: "happy", prop: "camera", yaw: -0.38, pos: [0.85, 0, -0.88] },
            { t: 1.45, dur: 0.48, pose: "shrug", expr: "sad", yaw: -0.25, pos: [0.88, 0, -0.9] },
            { t: 2.35, dur: 0.52, pose: "facepalm", expr: "weary", yaw: -0.1, pos: [0.9, 0, -0.92] },
          ];
    const e = perform2D(reg, "exec", EXEC, execBeats, localT, globalT, [-0.88, 0, -0.82], 64, {
      words: TIMED_WORDS,
      isSpeaking: true,
      hits: shot.id === "cute" ? [2.1] : undefined,
    });
    const s = perform2D(reg, "steve", STEVE, steveBeats, localT, globalT, [0.86, 0, -0.88], 75, {
      hits: shot.id === "cute" ? [2.1] : undefined,
    });
    actors.push(
      { key: "exec", sprite: e.sprite, pos: e.pos, h: 2.48, squash: e.squash, tilt: e.tilt, hop: e.hop },
      { key: "steve", sprite: s.sprite, pos: s.pos, h: 2.38, flip: true, squash: s.squash, tilt: s.tilt, hop: s.hop },
    );
  }

  const live = useLiveSprites(reg);

  return (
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
        <KodakLabSet
          mode={shot.liveMode ?? "coding_live"}
          progress={shotProg}
          t={globalT}
          screenTitle={shot.screenTitle}
          screenSub={shot.screenSub}
        />
      ) : null}
      {shot.set === "B" ? (
        <KodakBoardroomSet progress={clamp(0.3 + shotProg * 0.75, 0, 1)} t={globalT} flyingPapers={shot.flyingPapers} />
      ) : null}
      {shot.set === "C" ? (
        <KodakStageSet
          mode={shot.liveMode ?? "chart_tank"}
          progress={shotProg}
          t={globalT}
          crashing={shot.crashing}
          bannerText={shot.bannerText}
          screenTitle={shot.screenTitle}
        />
      ) : null}
      {actors.map((a) => (
        <Cutout
          key={a.key}
          sprite={a.sprite}
          p={a.pos}
          h={a.h}
          cam={camEval.cam.pos}
          flip={a.flip}
          squash={a.squash}
          tilt={a.tilt}
          hop={a.hop}
          lit={false}
        />
      ))}
      <Redraw ver={live.ver} done={live.done} />
    </View>
  );
};

export const KodakFilm: React.FC<{ from?: number; audio?: boolean }> = ({ from = 0, audio = true }) => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSET_FILES);
  const g = useCurrentFrame() + from;
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#140b1c" }} />;

  const globalT = g / 30;
  const shot = shotAt(g);
  const ageFrames = g - shot.a;
  const localT = ageFrames / 30;
  const shotProg = clamp(ageFrames / Math.max(1, shot.b - shot.a), 0, 1);

  // Layer 3 of the 3-layer hook (0-2.9s only, pops on frame 0!)
  const hookAlpha = g < 88 ? (g < 78 ? 1 : (88 - g) / 10) : 0;

  return (
    <AbsoluteFill style={{ background: "#140b1c" }}>
      {shot.kind === "cut" ? (
        <Cutscene25D spec={shot.spec} f={g} a={shot.a} b={shot.b} />
      ) : (
        <Scene3DWith2DCast shot={shot} localT={localT} globalT={globalT} shotProg={shotProg} />
      )}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 40,
          padding: "8px 18px",
          borderRadius: 10,
          background: "rgba(20,11,28,0.82)",
          fontFamily: "Poppins, sans-serif",
          color: "#f7efdc",
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 3.5,
        }}
      >
        STARTUP STORIES <span style={{ color: "#ffb700" }}>{"//"}</span> KODAK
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
              background: "#ffb700",
              color: "#140a16",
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
            INVENTED IN 1975
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: "Poppins, Arial Black, sans-serif",
              fontWeight: 900,
              fontSize: 64,
              color: "#ff5c77",
              WebkitTextStroke: "6px #140a16",
              paintOrder: "stroke fill",
              textShadow: "0 8px 24px rgba(0,0,0,0.85)",
            }}
          >
            KILLED ITSELF
          </div>
        </div>
      ) : null}
      <KodakCaptions t={globalT} />
      <TransitionFX kind={shot.trans} ageFrames={ageFrames} />
      {audio ? <Audio src={staticFile("narration/kodak_v2.mp3")} /> : null}
    </AbsoluteFill>
  );
};
