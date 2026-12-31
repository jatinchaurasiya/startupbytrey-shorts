// FedexFilm: "The Founder Who Bet FedEx's Last $5,000 At Blackjack" (Season 2 #13, 1973).
// 2D-on-3D pipeline: ZERO Character3D! Crisp hand-drawn 2D SVG characters (`perform2D` + `<Cutout>` + `<Redraw>`)
// inside dressed living 3D sets (VegasCasinoSet, MemphisOpsSet, BoardroomSet, FedExStageSet) + 6-mode 2.5D cutaways.
// Strictly locked to production/darktoons/work/fedex/phrases.json (43.703 s = 1311 f @ 30 fps).
//
// SHOT PLAN (1311 f @ 30 fps):
//   f   0- 108  hook       3D VegasCasinoSet   night   heroLow+roll   FRED(hold/cash->point) vs DEALER; hook sticker
//   f 108- 151  y1973      2.5D parallaxPhoto  airport-night.jpg      "SUMMER 1973 / FEDERAL EXPRESS"
//   f 151- 286  burn       3D MemphisOpsSet    day     ots            FRED(hips->facepalm) & ROGER(suspicious->shocked); chart_tank + papers
//   f 286- 333  invoice    2.5D receiptCard    $24,000 jet fuel bill  stamp "DUE NOW"
//   f 333- 362  upfront    2.5D kineticImpact  "UPFRONT." / NO CREDIT
//   f 362- 388  bank_check 3D MemphisOpsSet    day     pushImpact     FRED(shrug->shocked) + counter $5,000
//   f 388- 499  loan_pitch 3D BoardroomSet     cold    orbitKeys      FRED(point->spread->facepalm) vs EXEC(hips->shrug); DENIED
//   f 499- 535  rejected   2.5D receiptCard    General Dynamics       stamp "DENIED"
//   f 535- 615  detour     2.5D routeMap       MEMPHIS -> LAS VEGAS   glowing flight arc
//   f 615- 713  blackjack  3D VegasCasinoSet   night   orbitKeys      FRED(hips->hold/cash->point) vs DEALER(idle->suspicious)
//   f 713- 771  win_count  2.5D counterExpl    $5,000 -> $32,000      +$27,000 PROFIT toasts
//   f 771- 848  win_pop    3D VegasCasinoSet   night   pushImpact     FRED(cheer/happy) + DEALER(shrug/shocked) + confetti
//   f 848- 888  wait_drop  2.5D kineticImpact  "WAIT." / REAL TWIST   (0.37s music dead-air drop f848..859!)
//   f 888- 996  wire_back  3D MemphisOpsSet    day     whipPan        ROGER(hold/paper, shocked->happy) & FRED(smug->point); file_sync
//   f 996-1035  compare    2.5D splitCompare   VEGAS $27K vs $11M
//   f1035-1125  funding    3D FedExStageSet    golden  orbitKeys      FRED(cheer) & ROGER(cheer); chart_rocket $11M + confetti
//   f1125-1227  seven_days 3D VegasCasinoSet   night   rackFocus      FRED(hips->hold/cash->spread) 7 DAYS TO SURVIVE
//   f1227-1311  loop_end   3D VegasCasinoSet   night   heroLow        mirrors hook framing for seamless infinite loop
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
  CamKey,
  Cutscene25DSpec,
  ShakeHit,
  SpriteReg,
  TimedWord,
} from "../motion";
import { DEALER, EXEC, FRED, ROGER } from "./cast";
import { FedexCaptions } from "./FedexCaptions";
import { BoardroomSet, FedExStageSet, MemphisOpsSet, VegasCasinoSet } from "./Sets";
import { WORDS_FX } from "./words_fx";

export const FX_FRAMES = 1311;
export const FX_PART = Math.ceil(FX_FRAMES / 24);

const TIMED_WORDS: TimedWord[] = WORDS_FX.map((w) => ({ word: w.w, t0: w.s, t1: w.e }));

type Shot3D = {
  kind: "3d";
  id: string;
  a: number;
  b: number;
  set: "vegas" | "memphis" | "boardroom" | "stage";
  mood: "day" | "golden" | "night" | "cold";
  exposure?: number;
  cams: CamKey[];
  shakes?: ShakeHit[];
  memphisMode?: "chart_tank" | "counter_jump" | "file_sync";
  memphisTitle?: string;
  memphisSub?: string;
  flyingPapers?: boolean;
};

type Shot25D = {
  kind: "25d";
  id: string;
  a: number;
  b: number;
  spec: Cutscene25DSpec;
};

type Shot = Shot3D | Shot25D;

const SHOTS: Shot[] = [
  {
    kind: "3d",
    id: "hook",
    a: 0,
    b: 108,
    set: "vegas",
    mood: "night",
    exposure: 0.14,
    cams: [
      { t: 0, pos: [0.35, 1.85, 5.75], look: [0, 2.25, -2.5], fov: 50, roll: -2.4, focus: [0, 1.85, -1.5], blur: 0.65 },
      { t: 3.6, pos: [-0.22, 1.98, 4.95], look: [0, 2.3, -2.5], fov: 48, roll: 0.7, focus: [0, 1.9, -1.5], blur: 0.8, ease: "smooth" },
    ],
  },
  {
    kind: "25d",
    id: "y1973",
    a: 108,
    b: 151,
    spec: {
      kind: "parallaxPhoto",
      src: "backgrounds/airport-night.jpg",
      kicker: "SUMMER 1973",
      headline: "FEDERAL EXPRESS",
      sub: "Overnight air delivery · bleeding cash",
      accent: "#ff6200",
      dir: "in",
    },
  },
  {
    kind: "3d",
    id: "burn",
    a: 151,
    b: 286,
    set: "memphis",
    mood: "day",
    exposure: 0.08,
    memphisMode: "chart_tank",
    memphisTitle: "MEMPHIS OPS · 1973",
    memphisSub: "BURN: -$1M / MONTH",
    flyingPapers: true,
    cams: [
      { t: 0, pos: [2.05, 2.02, 4.25], look: [-0.2, 1.78, -1.2], fov: 46, roll: -0.9, focus: [0, 1.65, -1.3], blur: 0.85 },
      { t: 4.5, pos: [0.65, 1.88, 3.65], look: [-0.1, 1.65, -1.1], fov: 45, roll: 0.8, focus: [0, 1.55, -1.2], blur: 0.9, ease: "smooth" },
    ],
    shakes: [{ t: 2.63, amp: 0.85, dur: 0.3 }],
  },
  {
    kind: "25d",
    id: "invoice",
    a: 286,
    b: 333,
    spec: {
      kind: "receiptCard",
      bgSrc: "backgrounds/airport-night.jpg",
      header: "JET FUEL INVOICE · MONDAY",
      quote: "Pay $24,000 upfront before planes leave the Memphis tarmac.",
      highlight: "$24,000 upfront",
      stamp: "DUE NOW",
      stampColor: "#d92638",
      accent: "#ff6200",
    },
  },
  {
    kind: "25d",
    id: "upfront",
    a: 333,
    b: 362,
    spec: {
      kind: "kineticImpact",
      word: "UPFRONT.",
      sub: "NO CREDIT. NO FUEL.",
      bgColor: "#2e0d4d",
      accent: "#ff6200",
    },
  },
  {
    kind: "3d",
    id: "bank_check",
    a: 362,
    b: 388,
    set: "memphis",
    mood: "day",
    exposure: 0.08,
    memphisMode: "counter_jump",
    memphisTitle: "CASH IN BANK",
    memphisSub: "CRITICALLY LOW",
    cams: [
      { t: 0, pos: [-0.95, 1.86, 3.35], look: [-0.25, 1.72, -1.5], fov: 46, roll: -1.2, focus: [-0.4, 1.65, -1.5], blur: 1.0 },
      { t: 0.87, pos: [-0.55, 1.8, 2.72], look: [-0.35, 1.7, -1.5], fov: 44, roll: 1.2, focus: [-0.5, 1.65, -1.5], blur: 1.15, ease: "easeOut" },
    ],
  },
  {
    kind: "3d",
    id: "loan_pitch",
    a: 388,
    b: 499,
    set: "boardroom",
    mood: "cold",
    exposure: 0.12,
    cams: orbitKeys({ target: [0, 1.85, -1.15], dur: 3.7, radius0: 5.1, angleDeg0: 19, angleDeg1: -19, height0: 1.92, fov0: 47, blur: 0.85 }),
    shakes: [{ t: 2.8, amp: 0.7, dur: 0.28 }],
  },
  {
    kind: "25d",
    id: "rejected",
    a: 499,
    b: 535,
    spec: {
      kind: "receiptCard",
      bgSrc: "backgrounds/boardroom.jpg",
      header: "GENERAL DYNAMICS BOARD",
      quote: "Emergency bridge loan request for Federal Express: REJECTED.",
      highlight: "REJECTED",
      stamp: "DENIED",
      stampColor: "#d92638",
      accent: "#4d78ff",
    },
  },
  {
    kind: "25d",
    id: "detour",
    a: 535,
    b: 615,
    spec: {
      kind: "routeMap",
      bgSrc: "backgrounds/airport-night.jpg",
      fromLabel: "MEMPHIS, TN",
      toLabel: "LAS VEGAS, NV",
      kicker: "THE GAMBLE",
      headline: "NO FLIGHT HOME",
      accent: "#ffcf33",
    },
  },
  {
    kind: "3d",
    id: "blackjack",
    a: 615,
    b: 713,
    set: "vegas",
    mood: "night",
    exposure: 0.15,
    cams: orbitKeys({ target: [0, 1.85, -1.1], dur: 3.27, radius0: 4.85, angleDeg0: -20, angleDeg1: 21, height0: 1.95, fov0: 48, blur: 0.8 }),
  },
  {
    kind: "25d",
    id: "win_count",
    a: 713,
    b: 771,
    spec: {
      kind: "counterExplosion",
      bgSrc: "backgrounds/blackjack-cards.jpg",
      kicker: "BLACKJACK RUN",
      fromNum: 5000,
      toNum: 32000,
      prefix: "$",
      sub: "+$27,000 PROFIT OVER THE WEEKEND",
      accent: "#ffcf33",
      toasts: ["+$27,000 WIN", "FUEL COVERED", "MONDAY SAVED"],
    },
  },
  {
    kind: "3d",
    id: "win_pop",
    a: 771,
    b: 848,
    set: "vegas",
    mood: "night",
    exposure: 0.18,
    cams: [
      { t: 0, pos: [-0.45, 1.72, 4.95], look: [0, 2.05, -1.8], fov: 50, roll: -2.0, focus: [0, 1.8, -1.5], blur: 0.7 },
      { t: 2.57, pos: [0.32, 1.95, 4.05], look: [0, 2.15, -1.8], fov: 46, roll: 1.5, focus: [0, 1.85, -1.5], blur: 0.85, ease: "easeOut" },
    ],
    shakes: [{ t: 0.16, amp: 1.0, dur: 0.35 }],
  },
  {
    kind: "25d",
    id: "wait_drop",
    a: 848,
    b: 888,
    spec: {
      kind: "kineticImpact",
      word: "WAIT.",
      sub: "HERE'S THE REAL TWIST",
      bgColor: "#140624",
      accent: "#ffcf33",
    },
  },
  {
    kind: "3d",
    id: "wire_back",
    a: 888,
    b: 996,
    set: "memphis",
    mood: "day",
    exposure: 0.1,
    memphisMode: "file_sync",
    memphisTitle: "WIRE RECEIVED",
    memphisSub: "+7 DAYS OF FUEL",
    cams: [
      { t: 0, pos: [-2.15, 2.0, 4.15], look: [0.1, 1.72, -1.2], fov: 47, roll: -1.1, focus: [0, 1.65, -1.3], blur: 0.85 },
      { t: 3.6, pos: [0.4, 1.88, 3.85], look: [0, 1.72, -1.2], fov: 46, roll: 0.8, focus: [0, 1.65, -1.2], blur: 0.9, ease: "whip" },
    ],
  },
  {
    kind: "25d",
    id: "compare",
    a: 996,
    b: 1035,
    spec: {
      kind: "splitCompare",
      kicker: "WHAT ACTUALLY SAVED FEDEX",
      leftLabel: "VEGAS WIN",
      leftVal: "$27K · 1 WK",
      leftColor: "#ff6200",
      rightLabel: "INVESTORS",
      rightVal: "$11M SAVED",
      rightColor: "#4d148c",
    },
  },
  {
    kind: "3d",
    id: "funding",
    a: 1035,
    b: 1125,
    set: "stage",
    mood: "golden",
    exposure: 0.16,
    cams: orbitKeys({ target: [0, 2.0, -1.7], dur: 3.0, radius0: 5.65, angleDeg0: -18, angleDeg1: 19, height0: 1.9, fov0: 50, blur: 0.75 }),
    shakes: [{ t: 0.23, amp: 0.9, dur: 0.3 }],
  },
  {
    kind: "3d",
    id: "seven_days",
    a: 1125,
    b: 1227,
    set: "vegas",
    mood: "night",
    exposure: 0.14,
    cams: [
      { t: 0, pos: [0.85, 1.78, 3.95], look: [0, 1.9, -1.3], fov: 46, roll: 1.6, focus: [0, 0.95, -0.9], blur: 2.1 },
      { t: 1.43, pos: [0.42, 1.92, 4.75], look: [0, 2.1, -1.8], fov: 48, roll: 0.2, focus: [0, 1.85, -1.5], blur: 0.85, ease: "smooth" },
      { t: 3.4, pos: [-0.25, 1.98, 5.25], look: [0, 2.2, -2.2], fov: 49, roll: -1.6, focus: [0, 1.88, -1.5], blur: 0.75, ease: "smooth" },
    ],
  },
  {
    kind: "3d",
    id: "loop_end",
    a: 1227,
    b: FX_FRAMES,
    set: "vegas",
    mood: "night",
    exposure: 0.14,
    cams: [
      { t: 0, pos: [-0.25, 1.98, 5.25], look: [0, 2.25, -2.5], fov: 49, roll: -1.2, focus: [0, 1.88, -1.5], blur: 0.7 },
      { t: 2.8, pos: [0.35, 1.85, 5.75], look: [0, 2.25, -2.5], fov: 50, roll: -2.4, focus: [0, 1.85, -1.5], blur: 0.65, ease: "smooth" },
    ],
  },
];

const ASSETS = [
  "backgrounds/vegas-sign.jpg",
  "backgrounds/blackjack-cards.jpg",
  "backgrounds/airport-night.jpg",
  "backgrounds/boardroom.jpg",
  "logos/fedex.svg",
  "logos/fedex_white.svg",
  "logos/fedex_orange.svg",
];

type ActorSpec = {
  key: string;
  sprite: string;
  pos: [number, number, number];
  h: number;
  flip?: boolean;
  squash: number;
  tilt: number;
  hop: number;
};

const Scene3D: React.FC<{ shot: Shot3D; f: number; globalT: number }> = ({ shot, f, globalT }) => {
  const localT = (f - shot.a) / 30;
  const shotProg = clamp((f - shot.a) / Math.max(1, shot.b - shot.a), 0, 1);
  const camEval = camTrack(shot.cams, localT, globalT, { shakes: shot.shakes ?? [] });

  const reg: SpriteReg = {};
  const actors: ActorSpec[] = [];

  if (shot.id === "hook") {
    const fr = perform2D(
      reg,
      "fred",
      FRED,
      [
        { t: -0.5, pose: "hold", expr: "smug", prop: "cash", yaw: 0.25, pos: [-1.1, 0, -1.65] },
        { t: 1.5, dur: 0.45, pose: "point", expr: "happy", yaw: 0.3, hop: 0.06, nod: true, pos: [-1.05, 0, -1.6] },
      ],
      localT,
      globalT,
      [-1.08, 0, -1.65],
      11,
      { words: TIMED_WORDS, isSpeaking: true },
    );
    const dl = perform2D(
      reg,
      "dealer",
      DEALER,
      [
        { t: -0.5, pose: "idle", expr: "neutral", yaw: -0.25, pos: [1.15, 0, -1.68] },
        { t: 1.9, dur: 0.45, pose: "shrug", expr: "shocked", yaw: -0.32, pos: [1.15, 0, -1.68] },
      ],
      localT,
      globalT,
      [1.15, 0, -1.68],
      12,
    );
    actors.push(
      { key: "fred", sprite: fr.sprite, pos: fr.pos, h: 2.38, squash: fr.squash, tilt: fr.tilt, hop: fr.hop },
      { key: "dealer", sprite: dl.sprite, pos: dl.pos, h: 2.35, flip: true, squash: dl.squash, tilt: dl.tilt, hop: dl.hop },
    );
  } else if (shot.id === "burn") {
    const fr = perform2D(
      reg,
      "fred",
      FRED,
      [
        { t: -0.5, pose: "hips", expr: "suspicious", yaw: 0.25, pos: [-1.05, 0, -1.55] },
        { t: 1.8, dur: 0.45, pose: "facepalm", expr: "shocked", yaw: 0.2, pos: [-1.0, 0, -1.5] },
      ],
      localT,
      globalT,
      [-1.02, 0, -1.52],
      21,
      { words: TIMED_WORDS, isSpeaking: true, hits: [2.63] },
    );
    const rg = perform2D(
      reg,
      "roger",
      ROGER,
      [
        { t: -0.5, pose: "hold", expr: "neutral", prop: "paper", yaw: -0.22, pos: [1.05, 0, -1.58] },
        { t: 2.25, dur: 0.45, pose: "shrug", expr: "shocked", yaw: -0.3, pos: [1.05, 0, -1.58] },
      ],
      localT,
      globalT,
      [1.05, 0, -1.58],
      22,
      { hits: [2.63] },
    );
    actors.push(
      { key: "fred", sprite: fr.sprite, pos: fr.pos, h: 2.35, squash: fr.squash, tilt: fr.tilt, hop: fr.hop },
      { key: "roger", sprite: rg.sprite, pos: rg.pos, h: 2.35, flip: true, squash: rg.squash, tilt: rg.tilt, hop: rg.hop },
    );
  } else if (shot.id === "bank_check") {
    const fr = perform2D(
      reg,
      "fred",
      FRED,
      [
        { t: -0.5, pose: "shrug", expr: "weary", yaw: 0.15, pos: [-0.72, 0, -1.55] },
        { t: 0.35, dur: 0.3, pose: "hold", expr: "shocked", prop: "paper", yaw: 0.25, pos: [-0.72, 0, -1.52] },
      ],
      localT,
      globalT,
      [-0.72, 0, -1.55],
      31,
      { words: TIMED_WORDS, isSpeaking: true },
    );
    actors.push({ key: "fred", sprite: fr.sprite, pos: fr.pos, h: 2.4, squash: fr.squash, tilt: fr.tilt, hop: fr.hop });
  } else if (shot.id === "loan_pitch") {
    const fr = perform2D(
      reg,
      "fred",
      FRED,
      [
        { t: -0.5, pose: "point", expr: "neutral", yaw: 0.3, pos: [-1.08, 0, -1.55] },
        { t: 1.4, dur: 0.45, pose: "spread", expr: "weary", yaw: 0.32, pos: [-1.0, 0, -1.52] },
        { t: 2.75, dur: 0.45, pose: "facepalm", expr: "sad", yaw: 0.22, pos: [-1.0, 0, -1.52] },
      ],
      localT,
      globalT,
      [-1.04, 0, -1.54],
      41,
      { words: TIMED_WORDS, isSpeaking: true, hits: [2.8] },
    );
    const ex = perform2D(
      reg,
      "exec",
      EXEC,
      [
        { t: -0.5, pose: "hips", expr: "suspicious", yaw: -0.28, pos: [1.1, 0, -1.58] },
        { t: 2.0, dur: 0.45, pose: "shrug", expr: "angry", yaw: -0.35, wag: 10, pos: [1.1, 0, -1.58] },
      ],
      localT,
      globalT,
      [1.1, 0, -1.58],
      42,
    );
    actors.push(
      { key: "fred", sprite: fr.sprite, pos: fr.pos, h: 2.38, squash: fr.squash, tilt: fr.tilt, hop: fr.hop },
      { key: "exec", sprite: ex.sprite, pos: ex.pos, h: 2.42, flip: true, squash: ex.squash, tilt: ex.tilt, hop: ex.hop },
    );
  } else if (shot.id === "blackjack") {
    const fr = perform2D(
      reg,
      "fred",
      FRED,
      [
        { t: -0.5, pose: "hips", expr: "suspicious", yaw: 0.3, pos: [-1.08, 0, -1.65] },
        { t: 1.0, dur: 0.4, pose: "hold", expr: "smug", prop: "cash", yaw: 0.34, pos: [-1.0, 0, -1.62] },
        { t: 2.15, dur: 0.4, pose: "point", expr: "happy", yaw: 0.35, wag: 6, pos: [-0.96, 0, -1.6] },
      ],
      localT,
      globalT,
      [-1.02, 0, -1.62],
      51,
      { words: TIMED_WORDS, isSpeaking: true },
    );
    const dl = perform2D(
      reg,
      "dealer",
      DEALER,
      [
        { t: -0.5, pose: "idle", expr: "neutral", yaw: -0.25, pos: [1.15, 0, -1.66] },
        { t: 1.5, dur: 0.45, pose: "hips", expr: "suspicious", yaw: -0.32, pos: [1.15, 0, -1.66] },
      ],
      localT,
      globalT,
      [1.15, 0, -1.66],
      52,
    );
    actors.push(
      { key: "fred", sprite: fr.sprite, pos: fr.pos, h: 2.38, squash: fr.squash, tilt: fr.tilt, hop: fr.hop },
      { key: "dealer", sprite: dl.sprite, pos: dl.pos, h: 2.35, flip: true, squash: dl.squash, tilt: dl.tilt, hop: dl.hop },
    );
  } else if (shot.id === "win_pop") {
    const fr = perform2D(
      reg,
      "fred",
      FRED,
      [
        { t: -0.5, pose: "hold", expr: "happy", prop: "cash", yaw: 0.25, hop: 0.08, pos: [-1.05, 0, -1.62] },
        { t: 0.65, dur: 0.42, pose: "cheer", expr: "happy", yaw: 0.2, hop: 0.14, pos: [-0.98, 0, -1.58] },
      ],
      localT,
      globalT,
      [-1.02, 0, -1.6],
      61,
      { words: TIMED_WORDS, isSpeaking: true, hits: [0.16] },
    );
    const dl = perform2D(
      reg,
      "dealer",
      DEALER,
      [
        { t: -0.5, pose: "idle", expr: "neutral", yaw: -0.25, pos: [1.16, 0, -1.66] },
        { t: 0.56, dur: 0.4, pose: "shrug", expr: "shocked", yaw: -0.3, pos: [1.16, 0, -1.66] },
      ],
      localT,
      globalT,
      [1.16, 0, -1.66],
      62,
      { hits: [0.16] },
    );
    actors.push(
      { key: "fred", sprite: fr.sprite, pos: fr.pos, h: 2.4, squash: fr.squash, tilt: fr.tilt, hop: fr.hop },
      { key: "dealer", sprite: dl.sprite, pos: dl.pos, h: 2.35, flip: true, squash: dl.squash, tilt: dl.tilt, hop: dl.hop },
    );
  } else if (shot.id === "wire_back") {
    const rg = perform2D(
      reg,
      "roger",
      ROGER,
      [
        { t: -0.5, pose: "hold", expr: "shocked", prop: "paper", yaw: -0.25, pos: [1.05, 0, -1.56] },
        { t: 1.8, dur: 0.45, pose: "cheer", expr: "happy", yaw: -0.28, hop: 0.08, pos: [1.02, 0, -1.52] },
      ],
      localT,
      globalT,
      [1.04, 0, -1.54],
      71,
    );
    const fr = perform2D(
      reg,
      "fred",
      FRED,
      [
        { t: -0.5, pose: "hips", expr: "smug", yaw: 0.25, pos: [-1.02, 0, -1.54] },
        { t: 1.35, dur: 0.45, pose: "point", expr: "happy", yaw: 0.3, nod: true, pos: [-0.98, 0, -1.5] },
      ],
      localT,
      globalT,
      [-1.0, 0, -1.52],
      72,
      { words: TIMED_WORDS, isSpeaking: true },
    );
    actors.push(
      { key: "fred", sprite: fr.sprite, pos: fr.pos, h: 2.36, squash: fr.squash, tilt: fr.tilt, hop: fr.hop },
      { key: "roger", sprite: rg.sprite, pos: rg.pos, h: 2.36, flip: true, squash: rg.squash, tilt: rg.tilt, hop: rg.hop },
    );
  } else if (shot.id === "funding") {
    const fr = perform2D(
      reg,
      "fred",
      FRED,
      [
        { t: -0.5, pose: "spread", expr: "happy", yaw: 0.2, hop: 0.06, pos: [-1.1, 0, -1.65] },
        { t: 1.1, dur: 0.45, pose: "cheer", expr: "happy", yaw: 0.15, hop: 0.12, pos: [-1.04, 0, -1.62] },
      ],
      localT,
      globalT,
      [-1.06, 0, -1.64],
      81,
      { words: TIMED_WORDS, isSpeaking: true, hits: [0.23] },
    );
    const rg = perform2D(
      reg,
      "roger",
      ROGER,
      [
        { t: -0.5, pose: "hold", expr: "happy", prop: "paper", yaw: -0.22, pos: [1.1, 0, -1.65] },
        { t: 1.45, dur: 0.45, pose: "cheer", expr: "happy", yaw: -0.2, hop: 0.09, pos: [1.06, 0, -1.62] },
      ],
      localT,
      globalT,
      [1.08, 0, -1.64],
      82,
      { hits: [0.23] },
    );
    actors.push(
      { key: "fred", sprite: fr.sprite, pos: fr.pos, h: 2.42, squash: fr.squash, tilt: fr.tilt, hop: fr.hop },
      { key: "roger", sprite: rg.sprite, pos: rg.pos, h: 2.38, flip: true, squash: rg.squash, tilt: rg.tilt, hop: rg.hop },
    );
  } else if (shot.id === "seven_days") {
    const fr = perform2D(
      reg,
      "fred",
      FRED,
      [
        { t: -0.5, pose: "hips", expr: "smug", yaw: 0.2, pos: [-0.85, 0, -1.62] },
        { t: 1.15, dur: 0.45, pose: "hold", expr: "happy", prop: "cash", yaw: 0.25, pos: [-0.82, 0, -1.6] },
        { t: 2.3, dur: 0.45, pose: "spread", expr: "smug", yaw: 0.1, pos: [-0.78, 0, -1.6] },
      ],
      localT,
      globalT,
      [-0.82, 0, -1.6],
      91,
      { words: TIMED_WORDS, isSpeaking: true },
    );
    actors.push({ key: "fred", sprite: fr.sprite, pos: fr.pos, h: 2.42, squash: fr.squash, tilt: fr.tilt, hop: fr.hop });
  } else if (shot.id === "loop_end") {
    const fr = perform2D(
      reg,
      "fred",
      FRED,
      [
        { t: -0.5, pose: "hold", expr: "smug", prop: "cash", yaw: 0.25, pos: [-1.1, 0, -1.65] },
        { t: 1.2, dur: 0.45, pose: "hold", expr: "happy", prop: "cash", yaw: 0.25, nod: true, pos: [-1.1, 0, -1.65] },
      ],
      localT,
      globalT,
      [-1.1, 0, -1.65],
      99,
      { words: TIMED_WORDS, isSpeaking: true },
    );
    const dl = perform2D(
      reg,
      "dealer",
      DEALER,
      [{ t: -0.5, pose: "idle", expr: "neutral", yaw: -0.25, pos: [1.15, 0, -1.68] }],
      localT,
      globalT,
      [1.15, 0, -1.68],
      100,
    );
    actors.push(
      { key: "fred", sprite: fr.sprite, pos: fr.pos, h: 2.38, squash: fr.squash, tilt: fr.tilt, hop: fr.hop },
      { key: "dealer", sprite: dl.sprite, pos: dl.pos, h: 2.35, flip: true, squash: dl.squash, tilt: dl.tilt, hop: dl.hop },
    );
  }

  // Unconditional hook call before JSX return!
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
      {shot.set === "vegas" ? (
        <VegasCasinoSet
          progress={shot.id === "hook" ? clamp(shotProg * 1.35, 0, 1) : shot.id === "blackjack" ? shotProg * 0.35 : 1}
          t={globalT}
          confettiT={shot.id === "win_pop" ? localT - 0.12 : -1}
          screenTitle={shot.id === "seven_days" ? "7 DAYS TO SURVIVE" : "BLACKJACK · LAS VEGAS"}
          screenSub={shot.id === "seven_days" ? "WIRE SENT TO MEMPHIS" : "FUEL BILL: $24,000 DUE MONDAY"}
        />
      ) : null}
      {shot.set === "memphis" ? (
        <MemphisOpsSet
          mode={shot.memphisMode ?? "chart_tank"}
          progress={shotProg}
          t={globalT}
          screenTitle={shot.memphisTitle}
          screenSub={shot.memphisSub}
          flyingPapers={shot.flyingPapers}
        />
      ) : null}
      {shot.set === "boardroom" ? <BoardroomSet progress={shotProg} t={globalT} /> : null}
      {shot.set === "stage" ? <FedExStageSet progress={shotProg} t={globalT} confettiT={localT - 0.15} /> : null}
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

export const FedexFilm: React.FC<{ from?: number; audio?: boolean }> = ({ from = 0, audio = true }) => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSETS);
  const f = useCurrentFrame() + from;
  const globalT = f / 30;
  const shot = SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];

  const isHook = f < 88;
  const ageFrames = f - shot.a;
  const whipOn = (shot.id === "wire_back" && ageFrames < 7) || (shot.id === "bank_check" && ageFrames < 6);
  const fxKind = shot.id === "wait_drop" || shot.id === "rejected" ? "redFlash" : f > 0 && ageFrames < 4 ? "flash" : undefined;

  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#140822" }} />;

  return (
    <AbsoluteFill style={{ background: "#140822" }}>
      {shot.kind === "3d" ? (
        <Scene3D shot={shot} f={f} globalT={globalT} />
      ) : (
        <Cutscene25D spec={shot.spec} f={f} a={shot.a} b={shot.b} />
      )}

      <TransitionFX kind={fxKind} ageFrames={ageFrames} whipBlur={whipOn ? 0.65 : 0} />

      {/* 3-Layer opening hook sticker inside mobile safe zone */}
      {isHook ? (
        <div
          style={{
            position: "absolute",
            top: 268,
            left: 40,
            right: 140,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              background: "#ff6200",
              color: "#ffffff",
              fontFamily: "Poppins, Arial Black, sans-serif",
              fontWeight: 900,
              fontSize: 32,
              letterSpacing: 3.5,
              padding: "7px 22px",
              borderRadius: 10,
              marginBottom: 10,
              boxShadow: "0 8px 24px rgba(0,0,0,0.65)",
              transform: "rotate(-1.5deg)",
            }}
          >
            LAST $5,000
          </div>
          <div
            style={{
              fontFamily: "Poppins, Arial Black, sans-serif",
              fontWeight: 900,
              fontSize: 66,
              lineHeight: 1.0,
              color: "#ffcf33",
              WebkitTextStroke: "6px #140822",
              paintOrder: "stroke fill",
              textShadow: "0 10px 26px rgba(0,0,0,0.88)",
              textAlign: "center",
            }}
          >
            BET ON VEGAS
          </div>
        </div>
      ) : null}

      <FedexCaptions t={globalT} />

      {audio ? <Audio src={staticFile("narration/fedex_v2.mp3")} /> : null}
    </AbsoluteFill>
  );
};
