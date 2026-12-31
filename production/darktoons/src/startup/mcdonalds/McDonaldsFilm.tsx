// McDonaldsFilm: "Businesses Sued For The Most Insane Reasons" (pick #8, Liebeck v. McDonald's 1992/1994 — DECK FINALE 10/10!).
// 2D-on-3D pipeline: ZERO Character3D! Crisp hand-drawn 2D SVG characters (`perform2D` + `<Cutout>` + `<Redraw>`)
// inside dressed living 3D sets (DriveThruSet, CourtroomSet, McDonaldsStageSet) + all 2.5D cutaway modes.
// Strictly locked to production/darktoons/work/mcdonalds/phrases.json (51.82 s = 1554 f @ 30 fps).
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
import { EXEC, JUDGE, STELLA } from "./cast";
import { McDonaldsCaptions } from "./McDonaldsCaptions";
import { CourtroomSet, DriveThruSet, McDonaldsStageSet } from "./Sets";
import { WORDS_MC } from "./words_mc";

export const MC_FRAMES = 1554;
export const MC_PART = Math.ceil(MC_FRAMES / 24);

const TIMED_WORDS: TimedWord[] = WORDS_MC.map((w) => ({ word: w.w, t0: w.s, t1: w.e }));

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
  fromNum?: number;
  toNum?: number;
  unitPrefix?: string;
  unitSuffix?: string;
  flyingPapers?: boolean;
  sparks?: boolean;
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
  // 1. 0.00-3.93s — 3-Layer Stun Hook on glowing crimson/gold stage (live 130->190°F + steaming cup + 2D Stella & Exec)
  {
    kind: "3d",
    id: "hook",
    a: 0,
    b: 118,
    mood: "night",
    set: "C",
    liveMode: "counter_jump",
    screenTitle: "COFFEE TEMP",
    screenSub: "180°–190°F (82°–88°C)",
    bannerText: "HOT COFFEE · 1992",
    fromNum: 130,
    toNum: 190,
    unitSuffix: "°F",
    sparks: true,
    camKeys: orbitKeys({
      target: [0, 2.25, -2.5],
      dur: 3.93,
      radius0: 8.6,
      radius1: 7.3,
      angleDeg0: 10,
      angleDeg1: -5,
      height0: 2.02,
      height1: 2.18,
      fov0: 51,
      fov1: 47,
      roll0: -1.4,
      roll1: 0.6,
      blur: 0.85,
    }),
    shakes: [{ t: 0.4, dur: 0.3, amp: 0.75 }],
  },
  // 2. 3.96-8.83s — Real McCafé coffee cup photo (Albuquerque 1992)
  {
    kind: "cut",
    id: "albuquerque",
    a: 119,
    b: 265,
    trans: "flash",
    spec: {
      kind: "parallaxPhoto",
      src: "backgrounds/mcd-coffee.jpg",
      kicker: "ALBUQUERQUE · 1992",
      headline: "HOT COFFEE",
      sub: "79-YEAR-OLD STELLA LIEBECK",
      accent: "#ffc72c",
      tint: "#3b1408",
      dir: "in",
    },
  },
  // 3. 8.86-10.47s — "Sounds like a joke, right? Wait."
  {
    kind: "cut",
    id: "joke_wait",
    a: 266,
    b: 314,
    spec: {
      kind: "kineticImpact",
      word: "WAIT.",
      sub: "HEAR THE REAL TEMP",
      bgColor: "#24080e",
      accent: "#ffc72c",
    },
  },
  // 4. 10.50-15.00s — Drive-thru Set A golden hour (180°–190°F + steaming cup + 2D Stella shocked!)
  {
    kind: "3d",
    id: "temp_reveal",
    a: 315,
    b: 450,
    mood: "golden",
    set: "A",
    trans: "flash",
    liveMode: "counter_jump",
    screenTitle: "SERVING TEMP (°F)",
    screenSub: "3RD-DEGREE BURNS IN SECONDS",
    fromNum: 130,
    toNum: 190,
    camKeys: [
      { t: 0, pos: [-1.15, 1.88, 4.9], look: [0.0, 1.72, -1.55], fov: 50, roll: -0.8, focus: [0, 1.55, -0.85], blur: 0.95 },
      { t: 2.2, pos: [0.15, 1.8, 4.15], look: [0.15, 1.68, -1.2], fov: 47, roll: 0.6, focus: [0.02, 1.48, -0.78], blur: 1.1, ease: "smooth" },
      { t: 4.5, pos: [-0.25, 1.76, 3.65], look: [-0.3, 1.62, -1.15], fov: 45, roll: 0, focus: [-0.88, 1.62, -1.65], blur: 1.25, ease: "easeOut" },
    ],
    shakes: [{ t: 1.5, dur: 0.28, amp: 0.7 }],
  },
  // 5. 15.03-19.50s — "She spent 8 days in the hospital needing skin grafts. All she asked for was $20,000..."
  {
    kind: "cut",
    id: "hospital_ask",
    a: 451,
    b: 585,
    spec: {
      kind: "splitCompare",
      leftLabel: "HOSPITAL STAY",
      leftVal: "8 DAYS",
      leftColor: "#241628",
      rightLabel: "MEDICAL BILLS",
      rightVal: "$20,000",
      rightColor: "#a81d22",
      kicker: "ALL SHE ASKED",
    },
  },
  // 6. 19.53-23.13s — Drive-thru Set A: Stella asks modestly, Exec brushes her off!
  {
    kind: "3d",
    id: "drive_thru_ask",
    a: 586,
    b: 694,
    mood: "golden",
    set: "A",
    trans: "flash",
    liveMode: "chart_rocket",
    screenTitle: "16% OF HER BODY",
    screenSub: "SKIN GRAFTS REQUIRED",
    camKeys: [
      { t: 0, pos: [-0.65, 1.82, 4.15], look: [-0.25, 1.65, -1.45], fov: 47, focus: [-0.88, 1.62, -1.65], blur: 1.2 },
      { t: 1.8, pos: [0.35, 1.78, 3.85], look: [0.22, 1.62, -1.45], fov: 45, focus: [1.0, 1.62, -1.65], blur: 1.35, ease: "whip" },
      { t: 3.6, pos: [0.15, 1.78, 3.55], look: [0.05, 1.62, -1.4], fov: 44, focus: [0, 1.58, -1.1], blur: 1.2, ease: "easeOut" },
    ],
  },
  // 7. 23.16-24.40s — "McDonald's offered eight hundred." — Slam red kineticImpact!
  {
    kind: "cut",
    id: "eight_hundred",
    a: 695,
    b: 732,
    trans: "redFlash",
    spec: {
      kind: "kineticImpact",
      word: "$800",
      sub: "McDONALD'S OFFER",
      bgColor: "#260508",
      accent: "#ffc72c",
    },
  },
  // 8. 24.43-26.93s — "So in 1994, she went to court." — REAL U.S. Courthouse interior photo!
  {
    kind: "cut",
    id: "court_open",
    a: 733,
    b: 808,
    trans: "flash",
    spec: {
      kind: "parallaxPhoto",
      src: "backgrounds/courthouse.jpg",
      kicker: "AUGUST 1994",
      headline: "IN COURT",
      sub: "LIEBECK v. McDONALD'S",
      accent: "#ffc72c",
      tint: "#1f1208",
      dir: "out",
    },
  },
  // 9. 26.96-29.47s — "And the jury saw something shocking." — Wood-paneled Courtroom Set B!
  {
    kind: "3d",
    id: "jury_reveal",
    a: 809,
    b: 884,
    mood: "lamp",
    set: "B",
    trans: "flash",
    liveMode: "chart_rocket",
    screenTitle: "INTERNAL RECORDS",
    screenSub: "1982–1992 COMPLAINTS",
    flyingPapers: true,
    camKeys: [
      { t: 0, pos: [-0.95, 1.95, 4.95], look: [0, 1.88, -1.6], fov: 50, roll: -1.0, focus: [-0.88, 1.66, -0.85], blur: 1.0 },
      { t: 1.25, pos: [0.22, 1.85, 4.25], look: [0, 1.82, -1.25], fov: 47, roll: 0.6, focus: [0.85, 1.64, -0.88], blur: 1.15, ease: "whip" },
      { t: 2.5, pos: [0.08, 1.82, 3.85], look: [0, 1.8, -1.2], fov: 45, roll: 0, focus: [0, 1.72, -1.0], blur: 1.1, ease: "easeOut" },
    ],
  },
  // 10. 29.50-31.83s — "Over 700 prior burn complaints." (DEAD-AIR DROP -> SHOCKING PAYOFF!)
  {
    kind: "cut",
    id: "prior_700",
    a: 885,
    b: 955,
    trans: "redFlash",
    spec: {
      kind: "counterExplosion",
      bgSrc: "backgrounds/courthouse.jpg",
      kicker: "PRIOR BURN REPORTS",
      fromNum: 0,
      toNum: 700,
      suffix: "+",
      sub: "WARNINGS BEFORE 1992",
      accent: "#ffc72c",
      toasts: ["180°–190°F required", "700+ prior burn cases", "Refused to lower temp"],
    },
  },
  // 11. 31.86-37.60s — "The jury hit McDonald's with $2.7M punitive — ~2 days coffee sales — plus $160K compensatory."
  {
    kind: "3d",
    id: "verdict_27m",
    a: 956,
    b: 1128,
    mood: "lamp",
    set: "B",
    trans: "flash",
    liveMode: "counter_jump",
    screenTitle: "PUNITIVE VERDICT",
    screenSub: "~2 DAYS COFFEE SALES + $160K",
    fromNum: 160000,
    toNum: 2700000,
    unitPrefix: "$",
    unitSuffix: "",
    flyingPapers: true,
    camKeys: [
      { t: 0, pos: [-0.6, 1.88, 4.45], look: [-0.1, 1.82, -1.35], fov: 48, focus: [0, 2.2, -2.5], blur: 0.95 },
      { t: 2.8, pos: [0.35, 1.82, 3.95], look: [0.15, 1.76, -1.2], fov: 45, roll: 0.8, focus: [0.85, 1.65, -0.88], blur: 1.2, ease: "smooth" },
      { t: 5.6, pos: [0.05, 1.78, 3.65], look: [0.0, 1.75, -1.15], fov: 44, roll: 0, focus: [0, 1.72, -1.0], blur: 1.15, ease: "easeOut" },
    ],
    shakes: [{ t: 0.35, dur: 0.3, amp: 0.8 }],
  },
  // 12. 37.63-42.83s — "The judge cut it to $640,000, and they settled confidentially under $600,000."
  {
    kind: "cut",
    id: "reduced",
    a: 1129,
    b: 1285,
    trans: "flash",
    spec: {
      kind: "receiptCard",
      bgSrc: "backgrounds/courthouse.jpg",
      header: "COURT RECORD · 1994 REDUCTION",
      quote: "Judge cut award to $640,000. Settled before appeal —",
      highlight: "UNDER $600,000",
      stamp: "SETTLED",
      stampColor: "#da291c",
      accent: "#ffc72c",
    },
  },
  // 13. 42.86-47.23s — "It sounded like a joke — until the jury saw how hot it was..." — Warm dignified Stella close-up!
  {
    kind: "3d",
    id: "twist",
    a: 1286,
    b: 1417,
    mood: "golden",
    set: "A",
    trans: "flash",
    liveMode: "counter_jump",
    screenTitle: "LESSONS IN SAFETY",
    screenSub: "NOT A JOKE LAWSUIT",
    fromNum: 180,
    toNum: 190,
    camKeys: [
      { t: 0, pos: [-0.85, 1.8, 3.75], look: [-0.62, 1.65, -1.5], fov: 45, focus: [-0.92, 1.62, -1.65], blur: 1.5 },
      { t: 2.2, pos: [-0.35, 1.72, 3.18], look: [-0.78, 1.64, -1.62], fov: 42, focus: [-0.92, 1.62, -1.65], blur: 2.0, ease: "easeOut" },
      { t: 4.3, pos: [-0.15, 1.74, 3.48], look: [-0.48, 1.62, -1.4], fov: 43, focus: [-0.92, 1.62, -1.65], blur: 1.8, ease: "smooth" },
    ],
  },
  // 14. 47.26-51.80s — Seamless loop back into frame-0 crimson/gold stage!
  {
    kind: "3d",
    id: "loop_end",
    a: 1418,
    b: 1553,
    mood: "night",
    set: "C",
    trans: "flash",
    liveMode: "counter_jump",
    screenTitle: "COFFEE TEMP",
    screenSub: "180°–190°F (82°–88°C)",
    bannerText: "HOT COFFEE · 1992",
    fromNum: 130,
    toNum: 190,
    unitSuffix: "°F",
    sparks: true,
    exposure: 0.05,
    camKeys: [
      { t: 0, pos: [-0.55, 2.08, 6.2], look: [0, 2.32, -2.85], fov: 50, roll: -3.2, focus: [0, 1.9, -1.5], blur: 0.9 },
      { t: 2.2, pos: [0.68, 2.12, 6.45], look: [0, 2.28, -2.65], fov: 51, roll: -1.4, focus: [0, 1.85, -1.5], blur: 0.9, ease: "smooth" },
      { t: 4.5, pos: [1.49, 2.02, 5.97], look: [0, 2.25, -2.5], fov: 51, roll: -1.4, focus: [0, 1.85, -1.5], blur: 0.9, ease: "smooth" },
    ],
    shakes: [{ t: 0.3, dur: 0.3, amp: 0.72 }],
  },
];

const shotAt = (f: number): Shot => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];

const ASSET_FILES = ["backgrounds/courthouse.jpg", "logos/mcdonalds.svg"];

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
    const stellaBeats: Beat2D[] = [
      { t: -0.5, pose: "hold", expr: "shocked", prop: "coffee", yaw: 0.25, pos: [-1.25, 0, -1.65] },
      { t: 1.2, dur: 0.5, pose: "spread", expr: "sad", yaw: 0.28, pos: [-1.2, 0, -1.62] },
      { t: 2.7, dur: 0.52, pose: "hold", expr: "suspicious", prop: "coffee", yaw: 0.2, pos: [-1.25, 0, -1.65] },
    ];
    const execBeats: Beat2D[] = [
      { t: -0.5, pose: "hips", expr: "smug", yaw: -0.25, pos: [1.28, 0, -1.68] },
      { t: 0.65, dur: 0.48, pose: "spread", expr: "happy", yaw: -0.28, pos: [1.22, 0, -1.64] },
      { t: 2.3, dur: 0.55, pose: "facepalm", expr: "shocked", yaw: -0.15, hop: 0.08, pos: [1.28, 0, -1.68] },
    ];
    const s = perform2D(reg, "stella", STELLA, stellaBeats, localT, globalT, [-1.25, 0, -1.65], 11, {
      words: TIMED_WORDS,
      isSpeaking: true,
      hits: [0.4],
    });
    const e = perform2D(reg, "exec", EXEC, execBeats, localT, globalT, [1.28, 0, -1.68], 22, { hits: [0.4] });
    actors.push(
      { key: "stella", sprite: s.sprite, pos: s.pos, h: 2.36, squash: s.squash, tilt: s.tilt, hop: s.hop },
      { key: "exec", sprite: e.sprite, pos: e.pos, h: 2.48, flip: true, squash: e.squash, tilt: e.tilt, hop: e.hop },
    );
  } else if (shot.id === "temp_reveal" || shot.id === "twist") {
    const stellaBeats: Beat2D[] =
      shot.id === "temp_reveal"
        ? [
            { t: -0.5, pose: "hold", expr: "neutral", prop: "coffee", yaw: 0.25, pos: [-0.95, 0, -1.65] },
            { t: 1.5, dur: 0.48, pose: "spread", expr: "shocked", yaw: 0.35, hop: 0.1, pos: [-0.92, 0, -1.62] },
            { t: 3.1, dur: 0.52, pose: "facepalm", expr: "sad", yaw: 0.15, pos: [-0.95, 0, -1.65] },
          ]
        : [
            { t: -0.5, pose: "shrug", expr: "sad", yaw: 0.2, pos: [-0.95, 0, -1.65] },
            { t: 1.6, dur: 0.55, pose: "hold", expr: "suspicious", prop: "coffee", yaw: 0.28, nod: true, pos: [-0.92, 0, -1.62] },
            { t: 3.1, dur: 0.52, pose: "point", expr: "smug", yaw: 0.22, wag: 8, pos: [-0.92, 0, -1.62] },
          ];
    const s = perform2D(reg, "stella", STELLA, stellaBeats, localT, globalT, [-0.95, 0, -1.65], 33, {
      words: TIMED_WORDS,
      isSpeaking: true,
    });
    actors.push({ key: "stella", sprite: s.sprite, pos: s.pos, h: 2.4, squash: s.squash, tilt: s.tilt, hop: s.hop });
  } else if (shot.id === "drive_thru_ask") {
    const stellaBeats: Beat2D[] = [
      { t: -0.5, pose: "hold", expr: "sad", prop: "paper", yaw: 0.35, pos: [-0.98, 0, -1.65] },
      { t: 1.2, dur: 0.5, pose: "spread", expr: "weary", yaw: 0.4, pos: [-0.92, 0, -1.62] },
    ];
    const execBeats: Beat2D[] = [
      { t: -0.5, pose: "hips", expr: "smug", yaw: -0.35, pos: [1.05, 0, -1.65] },
      { t: 1.6, dur: 0.48, pose: "shrug", expr: "bored", yaw: -0.25, pos: [1.08, 0, -1.65] },
    ];
    const s = perform2D(reg, "stella", STELLA, stellaBeats, localT, globalT, [-0.98, 0, -1.65], 44, {
      words: TIMED_WORDS,
      isSpeaking: true,
    });
    const e = perform2D(reg, "exec", EXEC, execBeats, localT, globalT, [1.05, 0, -1.65], 55);
    actors.push(
      { key: "stella", sprite: s.sprite, pos: s.pos, h: 2.38, squash: s.squash, tilt: s.tilt, hop: s.hop },
      { key: "exec", sprite: e.sprite, pos: e.pos, h: 2.48, flip: true, squash: e.squash, tilt: e.tilt, hop: e.hop },
    );
  } else if (shot.id === "jury_reveal" || shot.id === "verdict_27m") {
    const judgeBeats: Beat2D[] =
      shot.id === "jury_reveal"
        ? [
            { t: -0.5, pose: "hold", expr: "suspicious", prop: "paper", yaw: 0.3, pos: [-0.92, 0, -0.88] },
            { t: 0.85, dur: 0.5, pose: "point", expr: "angry", yaw: 0.42, wag: 10, pos: [-0.85, 0, -0.86] },
          ]
        : [
            { t: -0.5, pose: "point", expr: "angry", yaw: 0.38, wag: 12, pos: [-0.88, 0, -0.86] },
            { t: 2.1, dur: 0.52, pose: "hold", expr: "neutral", prop: "paper", yaw: 0.25, nod: true, pos: [-0.88, 0, -0.86] },
            { t: 4.1, dur: 0.5, pose: "spread", expr: "suspicious", yaw: 0.32, pos: [-0.85, 0, -0.86] },
          ];
    const execBeats: Beat2D[] =
      shot.id === "jury_reveal"
        ? [
            { t: -0.5, pose: "hips", expr: "smug", yaw: -0.32, pos: [0.88, 0, -0.9] },
            { t: 1.2, dur: 0.48, pose: "shrug", expr: "shocked", yaw: -0.4, hop: 0.08, pos: [0.92, 0, -0.92] },
          ]
        : [
            { t: -0.5, pose: "spread", expr: "shocked", yaw: -0.35, hop: 0.1, pos: [0.9, 0, -0.9] },
            { t: 1.8, dur: 0.52, pose: "facepalm", expr: "weary", yaw: -0.2, pos: [0.92, 0, -0.92] },
            { t: 3.9, dur: 0.52, pose: "shrug", expr: "crying", yaw: -0.15, pos: [0.94, 0, -0.92] },
          ];
    const j = perform2D(reg, "judge", JUDGE, judgeBeats, localT, globalT, [-0.9, 0, -0.86], 66, {
      words: TIMED_WORDS,
      isSpeaking: true,
      hits: shot.id === "verdict_27m" ? [0.35] : undefined,
    });
    const e = perform2D(reg, "exec", EXEC, execBeats, localT, globalT, [0.9, 0, -0.9], 77, {
      hits: shot.id === "verdict_27m" ? [0.35] : undefined,
    });
    actors.push(
      { key: "judge", sprite: j.sprite, pos: j.pos, h: 2.48, squash: j.squash, tilt: j.tilt, hop: j.hop },
      { key: "exec", sprite: e.sprite, pos: e.pos, h: 2.45, flip: true, squash: e.squash, tilt: e.tilt, hop: e.hop },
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
        <DriveThruSet
          mode={shot.liveMode ?? "counter_jump"}
          progress={shotProg}
          t={globalT}
          screenTitle={shot.screenTitle}
          screenSub={shot.screenSub}
          fromNum={shot.fromNum}
          toNum={shot.toNum}
        />
      ) : null}
      {shot.set === "B" ? (
        <CourtroomSet
          mode={shot.liveMode ?? "chart_rocket"}
          progress={shotProg}
          t={globalT}
          screenTitle={shot.screenTitle}
          screenSub={shot.screenSub}
          fromNum={shot.fromNum}
          toNum={shot.toNum}
          unitPrefix={shot.unitPrefix}
          unitSuffix={shot.unitSuffix}
          flyingPapers={shot.flyingPapers}
        />
      ) : null}
      {shot.set === "C" ? (
        <McDonaldsStageSet
          mode={shot.liveMode ?? "counter_jump"}
          progress={shot.id === "hook" ? clamp(shotProg * 1.4, 0, 1) : 1}
          t={globalT}
          bannerText={shot.bannerText}
          screenTitle={shot.screenTitle}
          screenSub={shot.screenSub}
          fromNum={shot.fromNum}
          toNum={shot.toNum}
          unitPrefix={shot.unitPrefix}
          unitSuffix={shot.unitSuffix}
          sparks={shot.sparks}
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

export const McDonaldsFilm: React.FC<{ from?: number; audio?: boolean }> = ({ from = 0, audio = true }) => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSET_FILES);
  const g = useCurrentFrame() + from;
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#14080e" }} />;

  const globalT = g / 30;
  const shot = shotAt(g);
  const ageFrames = g - shot.a;
  const localT = ageFrames / 30;
  const shotProg = clamp(ageFrames / Math.max(1, shot.b - shot.a), 0, 1);

  const hookAlpha = g < 88 ? (g < 78 ? 1 : (88 - g) / 10) : 0;

  return (
    <AbsoluteFill style={{ background: "#14080e" }}>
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
          background: "rgba(20,8,14,0.84)",
          fontFamily: "Poppins, sans-serif",
          color: "#f7efdc",
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 3.5,
        }}
      >
        STARTUP STORIES <span style={{ color: "#ffc72c" }}>{"//"}</span> McDONALD&apos;S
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
              background: "#ffc72c",
              color: "#1a080c",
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
            HOT COFFEE LAWSUIT
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: "Poppins, Arial Black, sans-serif",
              fontWeight: 900,
              fontSize: 66,
              color: "#ff5c47",
              WebkitTextStroke: "6px #1a080c",
              paintOrder: "stroke fill",
              textShadow: "0 8px 24px rgba(0,0,0,0.85)",
            }}
          >
            190°F TRUTH
          </div>
        </div>
      ) : null}
      <McDonaldsCaptions t={globalT} />
      <TransitionFX kind={shot.trans} ageFrames={ageFrames} />
      {audio ? <Audio src={staticFile("narration/mcdonalds_v2.mp3")} /> : null}
    </AbsoluteFill>
  );
};
