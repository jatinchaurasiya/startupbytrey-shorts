// YahooFilm: "Why Everyone Remembers the WRONG Google Rejection ($750K vs $5B)" (Season 2 #14).
// 2D-on-3D pipeline: ZERO Character3D! Crisp hand-drawn 2D SVG characters (`perform2D` + `<Cutout>` + `<Redraw>`)
// inside dressed living 3D sets (YahooStageSet, GoogleLabSet, YahooBoardSet, GoogleStageSet) + 6-mode 2.5D cutaways.
// Strictly locked to production/darktoons/work/yahoo/phrases.json (46.498 s = 1395 f @ 30 fps).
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
import { BELL, LARRY, SERGEY, TERRY } from "./cast";
import { GoogleLabSet, GoogleStageSet, YahooBoardSet, YahooStageSet } from "./Sets";
import { YahooCaptions } from "./YahooCaptions";
import { WORDS_YH } from "./words_yh";

export const YH_FRAMES = 1395;
export const YH_PART = Math.ceil(YH_FRAMES / 24);

const TIMED_WORDS: TimedWord[] = WORDS_YH.map((w) => ({ word: w.w, t0: w.s, t1: w.e }));

type Shot3D = {
  kind: "3d";
  id: string;
  a: number;
  b: number;
  set: "ystage" | "glab" | "yboard" | "gstage";
  mood: "day" | "golden" | "night" | "cold";
  exposure?: number;
  cams: CamKey[];
  shakes?: ShakeHit[];
  boardMode?: "chart_tank" | "counter_jump";
  boardTitle?: string;
  boardSub?: string;
  showYahoo?: boolean;
  flyingPapers?: boolean;
  labMode?: "coding_live" | "counter_jump";
  labTitle?: string;
  labSub?: string;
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
    b: 93,
    set: "ystage",
    mood: "night",
    exposure: 0.14,
    cams: [
      { t: 0, pos: [0.35, 1.85, 5.75], look: [0, 2.25, -2.5], fov: 50, roll: -2.4, focus: [0, 1.85, -1.5], blur: 0.65 },
      { t: 3.1, pos: [-0.22, 1.98, 4.95], look: [0, 2.3, -2.5], fov: 48, roll: 0.7, focus: [0, 1.9, -1.5], blur: 0.8, ease: "smooth" },
    ],
  },
  {
    kind: "25d",
    id: "wrong_co",
    a: 93,
    b: 123,
    spec: {
      kind: "kineticImpact",
      word: "WRONG CO.",
      sub: "IT WASN'T YAHOO",
      bgColor: "#2e0d4d",
      accent: "#fbbc05",
    },
  },
  {
    kind: "25d",
    id: "y1999",
    a: 123,
    b: 168,
    spec: {
      kind: "parallaxPhoto",
      src: "backgrounds/googleplex.jpg",
      kicker: "EARLY 1999",
      headline: "STANFORD → GOOGLE",
      sub: "Two PhD students wanted to sell",
      accent: "#4285f4",
      dir: "in",
    },
  },
  {
    kind: "3d",
    id: "lab_sell",
    a: 168,
    b: 297,
    set: "glab",
    mood: "day",
    exposure: 0.1,
    labMode: "coding_live",
    labTitle: "pagerank_1999.py",
    labSub: "FOR SALE: $1,000,000",
    cams: [
      { t: 0, pos: [2.0, 2.0, 4.25], look: [-0.2, 1.78, -1.2], fov: 46, roll: -0.9, focus: [0, 1.65, -1.3], blur: 0.85 },
      { t: 4.3, pos: [0.55, 1.88, 3.6], look: [-0.1, 1.68, -1.1], fov: 45, roll: 0.8, focus: [0, 1.6, -1.2], blur: 0.9, ease: "smooth" },
    ],
  },
  {
    kind: "3d",
    id: "price_tag",
    a: 297,
    b: 355,
    set: "glab",
    mood: "day",
    exposure: 0.1,
    labMode: "counter_jump",
    labTitle: "ASKING PRICE",
    labSub: "FOR SALE · 1999",
    cams: [
      { t: 0, pos: [-0.85, 1.86, 3.45], look: [-0.2, 1.72, -1.5], fov: 46, roll: -1.1, focus: [-0.35, 1.65, -1.5], blur: 0.9 },
      { t: 1.93, pos: [-0.38, 1.8, 2.85], look: [-0.25, 1.7, -1.5], fov: 44, roll: 1.1, focus: [-0.4, 1.65, -1.5], blur: 1.05, ease: "easeOut" },
    ],
  },
  {
    kind: "25d",
    id: "negotiate",
    a: 355,
    b: 435,
    spec: {
      kind: "splitCompare",
      kicker: "NEGOTIATED DOWN",
      leftLabel: "INITIAL ASK",
      leftVal: "$1.0M",
      leftColor: "#4285f4",
      rightLabel: "FINAL PRICE",
      rightVal: "$750K",
      rightColor: "#34a853",
    },
  },
  {
    kind: "25d",
    id: "who_excite",
    a: 435,
    b: 485,
    spec: {
      kind: "kineticImpact",
      word: "EXCITE.",
      sub: "STILL SAID NO",
      bgColor: "#1d1433",
      accent: "#ea4335",
    },
  },
  {
    kind: "3d",
    id: "excite_no",
    a: 485,
    b: 613,
    set: "yboard",
    mood: "cold",
    exposure: 0.14,
    showYahoo: false,
    boardMode: "chart_tank",
    boardTitle: "EXCITE · 1999",
    boardSub: "PORTAL ADS > FAST SEARCH",
    cams: orbitKeys({ target: [0, 1.85, -1.15], dur: 4.27, radius0: 5.1, angleDeg0: 20, angleDeg1: -20, height0: 1.92, fov0: 47, blur: 0.85 }),
    shakes: [{ t: 2.1, amp: 0.7, dur: 0.28 }],
  },
  {
    kind: "25d",
    id: "wait_yahoo",
    a: 613,
    b: 695,
    spec: {
      kind: "kineticImpact",
      word: "WAIT.",
      sub: "YAHOO'S REAL BLUNDER",
      bgColor: "#140624",
      accent: "#fbbc05",
    },
  },
  {
    kind: "3d",
    id: "offer_3b",
    a: 695,
    b: 804,
    set: "yboard",
    mood: "cold",
    exposure: 0.14,
    showYahoo: true,
    boardMode: "counter_jump",
    boardTitle: "YAHOO OFFER · 2002",
    boardSub: "TRYING TO BUY GOOGLE",
    cams: [
      { t: 0, pos: [-2.05, 2.0, 4.35], look: [0.1, 1.8, -1.2], fov: 47, roll: -1.0, focus: [0, 1.75, -1.3], blur: 0.85 },
      { t: 3.63, pos: [0.55, 1.88, 3.8], look: [0, 1.78, -1.2], fov: 46, roll: 0.8, focus: [0, 1.7, -1.2], blur: 0.9, ease: "smooth" },
    ],
  },
  {
    kind: "25d",
    id: "counter_5b",
    a: 804,
    b: 866,
    spec: {
      kind: "receiptCard",
      bgSrc: "backgrounds/boardroom.jpg",
      header: "GOOGLE COUNTEROFFER · 2002",
      quote: "Page and Brin asked Yahoo for $5 billion to acquire Google.",
      highlight: "$5 billion",
      stamp: "REJECTED",
      stampColor: "#d92638",
      accent: "#6001d2",
    },
  },
  {
    kind: "3d",
    id: "walk_away",
    a: 866,
    b: 904,
    set: "yboard",
    mood: "cold",
    exposure: 0.14,
    showYahoo: true,
    boardMode: "chart_tank",
    boardTitle: "YAHOO WALKED AWAY",
    boardSub: "DECLINED $5B DEAL",
    cams: [
      { t: 0, pos: [1.1, 1.9, 3.65], look: [0, 1.8, -1.5], fov: 46, roll: -1.3, focus: [0, 1.75, -1.5], blur: 0.9 },
      { t: 1.27, pos: [-0.25, 1.92, 4.4], look: [0, 1.82, -1.5], fov: 48, roll: 1.1, focus: [0, 1.75, -1.5], blur: 0.8, ease: "whip" },
    ],
  },
  {
    kind: "3d",
    id: "ipo_2004",
    a: 904,
    b: 1017,
    set: "gstage",
    mood: "golden",
    exposure: 0.16,
    cams: orbitKeys({ target: [0, 2.0, -1.7], dur: 3.77, radius0: 5.65, angleDeg0: -19, angleDeg1: 20, height0: 1.92, fov0: 50, blur: 0.75 }),
    shakes: [{ t: 0.25, amp: 0.85, dur: 0.3 }],
  },
  {
    kind: "3d",
    id: "verizon",
    a: 1017,
    b: 1179,
    set: "yboard",
    mood: "cold",
    exposure: 0.12,
    showYahoo: true,
    flyingPapers: true,
    boardMode: "chart_tank",
    boardTitle: "YAHOO → VERIZON · 2017",
    boardSub: "CORE BUSINESS: $4.48B",
    cams: [
      { t: 0, pos: [1.85, 2.05, 4.35], look: [-0.15, 1.85, -1.4], fov: 47, roll: 1.0, focus: [0, 1.75, -1.4], blur: 0.85 },
      { t: 5.4, pos: [-0.45, 1.9, 3.85], look: [0, 1.8, -1.4], fov: 46, roll: -1.1, focus: [0, 1.75, -1.4], blur: 0.9, ease: "smooth" },
    ],
    shakes: [{ t: 2.8, amp: 0.8, dur: 0.3 }],
  },
  {
    kind: "25d",
    id: "compare_end",
    a: 1179,
    b: 1268,
    spec: {
      kind: "splitCompare",
      kicker: "15 YEARS LATER",
      leftLabel: "GOOGLE 2002 ASK",
      leftVal: "$5.00B",
      leftColor: "#4285f4",
      rightLabel: "YAHOO 2017 SALE",
      rightVal: "$4.48B",
      rightColor: "#6001d2",
    },
  },
  {
    kind: "3d",
    id: "loop_end",
    a: 1268,
    b: YH_FRAMES,
    set: "ystage",
    mood: "night",
    exposure: 0.14,
    cams: [
      { t: 0, pos: [-0.25, 1.98, 5.2], look: [0, 2.25, -2.5], fov: 49, roll: -1.1, focus: [0, 1.88, -1.5], blur: 0.7 },
      { t: 4.23, pos: [0.35, 1.85, 5.75], look: [0, 2.25, -2.5], fov: 50, roll: -2.4, focus: [0, 1.85, -1.5], blur: 0.65, ease: "smooth" },
    ],
  },
];

const ASSETS = [
  "backgrounds/googleplex.jpg",
  "backgrounds/boardroom.jpg",
  "backgrounds/sf-night.jpg",
  "logos/google.svg",
  "logos/google_white.svg",
  "logos/yahoo.svg",
  "logos/yahoo_white.svg",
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
    const la = perform2D(
      reg,
      "larry",
      LARRY,
      [
        { t: -0.5, pose: "hold", expr: "smug", prop: "paper", yaw: 0.25, pos: [-1.1, 0, -1.65] },
        { t: 1.5, dur: 0.45, pose: "point", expr: "happy", yaw: 0.3, hop: 0.06, nod: true, pos: [-1.05, 0, -1.6] },
      ],
      localT,
      globalT,
      [-1.08, 0, -1.65],
      11,
      { words: TIMED_WORDS, isSpeaking: true },
    );
    const te = perform2D(
      reg,
      "terry",
      TERRY,
      [
        { t: -0.5, pose: "hips", expr: "suspicious", yaw: -0.25, pos: [1.15, 0, -1.68] },
        { t: 1.9, dur: 0.45, pose: "shrug", expr: "shocked", yaw: -0.32, pos: [1.15, 0, -1.68] },
      ],
      localT,
      globalT,
      [1.15, 0, -1.68],
      12,
    );
    actors.push(
      { key: "larry", sprite: la.sprite, pos: la.pos, h: 2.38, squash: la.squash, tilt: la.tilt, hop: la.hop },
      { key: "terry", sprite: te.sprite, pos: te.pos, h: 2.38, flip: true, squash: te.squash, tilt: te.tilt, hop: te.hop },
    );
  } else if (shot.id === "lab_sell" || shot.id === "price_tag") {
    const la = perform2D(
      reg,
      "larry",
      LARRY,
      [
        { t: -0.5, pose: "typing", expr: "neutral", yaw: 0.25, pos: [-1.05, 0, -1.55] },
        { t: 1.6, dur: 0.45, pose: "hold", expr: "happy", prop: "paper", yaw: 0.25, pos: [-1.0, 0, -1.52] },
      ],
      localT,
      globalT,
      [-1.02, 0, -1.52],
      21,
      { words: TIMED_WORDS, isSpeaking: true },
    );
    const se = perform2D(
      reg,
      "sergey",
      SERGEY,
      [
        { t: -0.5, pose: "hold", expr: "neutral", prop: "usb", yaw: -0.22, pos: [1.05, 0, -1.58] },
        { t: 2.0, dur: 0.45, pose: "shrug", expr: "smug", yaw: -0.28, pos: [1.05, 0, -1.58] },
      ],
      localT,
      globalT,
      [1.05, 0, -1.58],
      22,
    );
    actors.push(
      { key: "larry", sprite: la.sprite, pos: la.pos, h: 2.35, squash: la.squash, tilt: la.tilt, hop: la.hop },
      { key: "sergey", sprite: se.sprite, pos: se.pos, h: 2.35, flip: true, squash: se.squash, tilt: se.tilt, hop: se.hop },
    );
  } else if (shot.id === "excite_no") {
    const la = perform2D(
      reg,
      "larry",
      LARRY,
      [
        { t: -0.5, pose: "point", expr: "neutral", yaw: 0.3, pos: [-1.08, 0, -1.55] },
        { t: 2.1, dur: 0.45, pose: "facepalm", expr: "sad", yaw: 0.2, pos: [-1.02, 0, -1.52] },
      ],
      localT,
      globalT,
      [-1.04, 0, -1.54],
      31,
      { words: TIMED_WORDS, isSpeaking: true, hits: [2.1] },
    );
    const bl = perform2D(
      reg,
      "bell",
      BELL,
      [
        { t: -0.5, pose: "hips", expr: "suspicious", yaw: -0.28, pos: [1.1, 0, -1.58] },
        { t: 1.6, dur: 0.45, pose: "shrug", expr: "angry", yaw: -0.35, wag: 10, pos: [1.1, 0, -1.58] },
      ],
      localT,
      globalT,
      [1.1, 0, -1.58],
      32,
    );
    actors.push(
      { key: "larry", sprite: la.sprite, pos: la.pos, h: 2.38, squash: la.squash, tilt: la.tilt, hop: la.hop },
      { key: "bell", sprite: bl.sprite, pos: bl.pos, h: 2.42, flip: true, squash: bl.squash, tilt: bl.tilt, hop: bl.hop },
    );
  } else if (shot.id === "offer_3b" || shot.id === "walk_away") {
    const la = perform2D(
      reg,
      "larry",
      LARRY,
      [
        { t: -0.5, pose: "hips", expr: "smug", yaw: 0.28, pos: [-1.08, 0, -1.55] },
        { t: 1.4, dur: 0.45, pose: "spread", expr: "happy", yaw: 0.3, pos: [-1.02, 0, -1.52] },
      ],
      localT,
      globalT,
      [-1.04, 0, -1.54],
      41,
      { words: TIMED_WORDS, isSpeaking: true },
    );
    const te = perform2D(
      reg,
      "terry",
      TERRY,
      [
        { t: -0.5, pose: "hold", expr: "neutral", prop: "cash", yaw: -0.25, pos: [1.1, 0, -1.58] },
        { t: shot.id === "walk_away" ? 0.2 : 2.0, dur: 0.45, pose: "shrug", expr: "angry", yaw: -0.32, pos: [1.1, 0, -1.58] },
      ],
      localT,
      globalT,
      [1.1, 0, -1.58],
      42,
    );
    actors.push(
      { key: "larry", sprite: la.sprite, pos: la.pos, h: 2.38, squash: la.squash, tilt: la.tilt, hop: la.hop },
      { key: "terry", sprite: te.sprite, pos: te.pos, h: 2.38, flip: true, squash: te.squash, tilt: te.tilt, hop: te.hop },
    );
  } else if (shot.id === "ipo_2004") {
    const la = perform2D(
      reg,
      "larry",
      LARRY,
      [
        { t: -0.5, pose: "spread", expr: "happy", yaw: 0.2, hop: 0.06, pos: [-1.1, 0, -1.65] },
        { t: 1.1, dur: 0.45, pose: "cheer", expr: "happy", yaw: 0.15, hop: 0.12, pos: [-1.04, 0, -1.62] },
      ],
      localT,
      globalT,
      [-1.06, 0, -1.64],
      51,
      { words: TIMED_WORDS, isSpeaking: true, hits: [0.25] },
    );
    const se = perform2D(
      reg,
      "sergey",
      SERGEY,
      [
        { t: -0.5, pose: "hold", expr: "happy", prop: "usb", yaw: -0.22, pos: [1.1, 0, -1.65] },
        { t: 1.45, dur: 0.45, pose: "cheer", expr: "happy", yaw: -0.2, hop: 0.09, pos: [1.06, 0, -1.62] },
      ],
      localT,
      globalT,
      [1.08, 0, -1.64],
      52,
      { hits: [0.25] },
    );
    actors.push(
      { key: "larry", sprite: la.sprite, pos: la.pos, h: 2.42, squash: la.squash, tilt: la.tilt, hop: la.hop },
      { key: "sergey", sprite: se.sprite, pos: se.pos, h: 2.38, flip: true, squash: se.squash, tilt: se.tilt, hop: se.hop },
    );
  } else if (shot.id === "verizon") {
    const te = perform2D(
      reg,
      "terry",
      TERRY,
      [
        { t: -0.5, pose: "shrug", expr: "weary", yaw: 0.15, pos: [-0.45, 0, -1.56] },
        { t: 2.5, dur: 0.45, pose: "facepalm", expr: "sad", yaw: 0.1, pos: [-0.4, 0, -1.52] },
      ],
      localT,
      globalT,
      [-0.42, 0, -1.54],
      61,
      { words: TIMED_WORDS, isSpeaking: true, hits: [2.8] },
    );
    actors.push({ key: "terry", sprite: te.sprite, pos: te.pos, h: 2.42, squash: te.squash, tilt: te.tilt, hop: te.hop });
  } else if (shot.id === "loop_end") {
    const la = perform2D(
      reg,
      "larry",
      LARRY,
      [
        { t: -0.5, pose: "hold", expr: "smug", prop: "paper", yaw: 0.25, pos: [-1.1, 0, -1.65] },
        { t: 1.5, dur: 0.45, pose: "hold", expr: "happy", prop: "paper", yaw: 0.25, nod: true, pos: [-1.1, 0, -1.65] },
      ],
      localT,
      globalT,
      [-1.1, 0, -1.65],
      71,
      { words: TIMED_WORDS, isSpeaking: true },
    );
    const te = perform2D(
      reg,
      "terry",
      TERRY,
      [{ t: -0.5, pose: "shrug", expr: "shocked", yaw: -0.25, pos: [1.15, 0, -1.68] }],
      localT,
      globalT,
      [1.15, 0, -1.68],
      72,
    );
    actors.push(
      { key: "larry", sprite: la.sprite, pos: la.pos, h: 2.38, squash: la.squash, tilt: la.tilt, hop: la.hop },
      { key: "terry", sprite: te.sprite, pos: te.pos, h: 2.38, flip: true, squash: te.squash, tilt: te.tilt, hop: te.hop },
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
      {shot.set === "ystage" ? <YahooStageSet progress={shot.id === "hook" ? clamp(shotProg * 1.4, 0, 1) : 1} t={globalT} /> : null}
      {shot.set === "glab" ? (
        <GoogleLabSet mode={shot.labMode ?? "coding_live"} progress={shotProg} t={globalT} screenTitle={shot.labTitle} screenSub={shot.labSub} />
      ) : null}
      {shot.set === "yboard" ? (
        <YahooBoardSet
          mode={shot.boardMode ?? "chart_tank"}
          progress={shotProg}
          t={globalT}
          screenTitle={shot.boardTitle}
          screenSub={shot.boardSub}
          showYahoo={shot.showYahoo}
          flyingPapers={shot.flyingPapers}
        />
      ) : null}
      {shot.set === "gstage" ? <GoogleStageSet progress={shotProg} t={globalT} confettiT={localT - 0.15} /> : null}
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

export const YahooFilm: React.FC<{ from?: number; audio?: boolean }> = ({ from = 0, audio = true }) => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSETS);
  const f = useCurrentFrame() + from;
  const globalT = f / 30;
  const shot = SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];

  const isHook = f < 86;
  const ageFrames = f - shot.a;
  const whipOn = shot.id === "walk_away" && ageFrames < 7;
  const fxKind = shot.id === "wait_yahoo" || shot.id === "who_excite" ? "redFlash" : f > 0 && ageFrames < 4 ? "flash" : undefined;

  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#140822" }} />;

  return (
    <AbsoluteFill style={{ background: "#140822" }}>
      {shot.kind === "3d" ? (
        <Scene3D shot={shot} f={f} globalT={globalT} />
      ) : (
        <Cutscene25D spec={shot.spec} f={f} a={shot.a} b={shot.b} />
      )}

      <TransitionFX kind={fxKind} ageFrames={ageFrames} whipBlur={whipOn ? 0.65 : 0} />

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
              background: "#6001d2",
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
            WRONG COMPANY
          </div>
          <div
            style={{
              fontFamily: "Poppins, Arial Black, sans-serif",
              fontWeight: 900,
              fontSize: 68,
              lineHeight: 1.0,
              color: "#fbbc05",
              WebkitTextStroke: "6px #140822",
              paintOrder: "stroke fill",
              textShadow: "0 10px 26px rgba(0,0,0,0.88)",
              textAlign: "center",
            }}
          >
            $1M MYTH
          </div>
        </div>
      ) : null}

      <YahooCaptions t={globalT} />

      {audio ? <Audio src={staticFile("narration/yahoo_v2.mp3")} /> : null}
    </AbsoluteFill>
  );
};
