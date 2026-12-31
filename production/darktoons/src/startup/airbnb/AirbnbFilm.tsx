// AirbnbFilm: "Founders Who Sold Cereal To Pay Rent" (Season 2 Opener #11, 2008).
// 2D-on-3D pipeline: ZERO Character3D! Crisp hand-drawn 2D SVG characters (`perform2D` + `<Cutout>` + `<Redraw>`)
// inside dressed living 3D sets (SFAptSet, YCInterviewSet, AirbnbStageSet) + custom Obama O's / Cap'n McCain's boxes!
// Strictly locked to production/darktoons/work/airbnb/phrases.json (43.42 s = 1302 f @ 30 fps).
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
import { BRIAN, JOE, PG } from "./cast";
import { AirbnbCaptions } from "./AirbnbCaptions";
import { AirbnbStageSet, SFAptSet, YCInterviewSet } from "./Sets";
import { WORDS_AB } from "./words_ab";

export const AB_FRAMES = 1302;
export const AB_PART = Math.ceil(AB_FRAMES / 24);

const TIMED_WORDS: TimedWord[] = WORDS_AB.map((w) => ({ word: w.w, t0: w.s, t1: w.e }));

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
  fromNum?: number;
  toNum?: number;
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
  // 1. 0.00-3.33s — 3-Layer Stun Hook on Airbnb coral/navy stage ($0->$30,000 + cereal boxes + 2D Brian & Joe!)
  {
    kind: "3d",
    id: "hook",
    a: 0,
    b: 100,
    mood: "night",
    set: "C",
    liveMode: "counter_jump",
    screenTitle: "SOLD @ $40/BOX",
    screenSub: "SURVIVED BANKRUPTCY",
    camKeys: orbitKeys({
      target: [0, 2.25, -2.5],
      dur: 3.33,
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
  // 2. 3.36-5.73s — "It was 2008. Three broke founders — Brian Chesky, Joe Gebbia..." (real SF Painted Ladies!)
  {
    kind: "cut",
    id: "sf_2008",
    a: 101,
    b: 172,
    trans: "flash",
    spec: {
      kind: "parallaxPhoto",
      src: "backgrounds/sf-day.jpg",
      kicker: "SAN FRANCISCO · 2008",
      headline: "ALMOST DEAD",
      sub: "BINDERS OF CREDIT CARDS",
      accent: "#ff5a5f",
      tint: "#2b0d14",
      dir: "in",
    },
  },
  // 3. 5.76-10.87s — "...Joe Gebbia, and Nathan Blecharczyk — maxed-out credit cards." (Bright SF Apt!)
  {
    kind: "3d",
    id: "broke_apt",
    a: 173,
    b: 326,
    mood: "day",
    set: "A",
    trans: "flash",
    liveMode: "chart_tank",
    screenTitle: "BOOKINGS: ~ZERO",
    screenSub: "MAXED CREDIT CARDS",
    camKeys: [
      { t: 0, pos: [-1.15, 1.88, 4.95], look: [0, 1.72, -1.55], fov: 50, roll: -0.6, focus: [-0.92, 1.62, -1.65], blur: 0.95 },
      { t: 2.5, pos: [0.22, 1.8, 4.25], look: [0.1, 1.64, -1.2], fov: 47, roll: 0.5, focus: [0, 1.48, -0.82], blur: 1.1, ease: "smooth" },
      { t: 5.1, pos: [0.05, 1.78, 3.85], look: [-0.1, 1.6, -1.18], fov: 45, roll: 0, focus: [0, 1.52, -1.0], blur: 1.15, ease: "easeOut" },
    ],
  },
  // 4. 10.90-19.20s — "Nobody wanted to sleep on a stranger's air mattress... Hand-glued custom collector boxes."
  {
    kind: "3d",
    id: "glue_hustle",
    a: 327,
    b: 576,
    mood: "golden",
    set: "A",
    trans: "flash",
    liveMode: "counter_jump",
    screenTitle: "HAND-GLUED BOXES",
    screenSub: "2008 ELECTION HUSTLE",
    fromNum: 0,
    toNum: 1000,
    camKeys: [
      { t: 0, pos: [-0.85, 1.82, 4.45], look: [-0.1, 1.62, -1.25], fov: 48, focus: [-0.9, 1.62, -1.65], blur: 1.1 },
      { t: 4.1, pos: [0.35, 1.75, 3.65], look: [0.0, 1.55, -0.95], fov: 44, roll: 0.6, focus: [0, 1.38, -0.8], blur: 1.25, ease: "whip" },
      { t: 8.2, pos: [0.08, 1.76, 3.95], look: [0.0, 1.58, -1.1], fov: 46, roll: 0, focus: [0, 1.5, -0.9], blur: 1.15, ease: "easeOut" },
    ],
  },
  // 5. 19.23-21.10s — "Obama O's. And Cap'n McCain's." — Crisp splitCompare!
  {
    kind: "cut",
    id: "cereal_split",
    a: 577,
    b: 633,
    trans: "flash",
    spec: {
      kind: "splitCompare",
      leftLabel: "BREAKFAST OF CHANGE",
      leftVal: "OBAMA O's",
      leftColor: "#1758a8",
      rightLabel: "MAVERICK IN EVERY BITE",
      rightVal: "McCAIN's",
      rightColor: "#b81d24",
      kicker: "2008 STUNT",
    },
  },
  // 6. 21.13-22.33s — "Forty dollars a box." — Punchy kineticImpact!
  {
    kind: "cut",
    id: "forty_box",
    a: 634,
    b: 670,
    trans: "flash",
    spec: {
      kind: "kineticImpact",
      word: "$40 / BOX",
      sub: "LIMITED EDITION CEREAL",
      bgColor: "#14182b",
      accent: "#ffe047",
    },
  },
  // 7. 22.36-26.20s — "The stunt exploded. Roughly thirty thousand dollars rolled in — keeping Airbnb alive."
  {
    kind: "cut",
    id: "thirty_k",
    a: 671,
    b: 786,
    trans: "flash",
    spec: {
      kind: "counterExplosion",
      bgSrc: "backgrounds/us-100-bill.jpg",
      kicker: "CEREAL REVENUE",
      fromNum: 0,
      toNum: 30000,
      prefix: "$",
      sub: "PAID OFF CREDIT CARDS",
      accent: "#ff5a5f",
      toasts: ["Obama O's: SOLD OUT", "Cap'n McCain's: VIRAL", "Debt paid, runway saved"],
    },
  },
  // 8. 26.23-30.93s — "Then came the Y Combinator interview. Paul Graham hated the air-mattress idea."
  {
    kind: "3d",
    id: "yc_skeptic",
    a: 787,
    b: 928,
    mood: "lamp",
    set: "B",
    trans: "flash",
    liveMode: "chart_tank",
    screenTitle: "AIR MATTRESS IDEA?",
    screenSub: "PAUL GRAHAM: SKEPTICAL",
    flyingPapers: true,
    camKeys: [
      { t: 0, pos: [-0.95, 1.95, 4.95], look: [0, 1.85, -1.6], fov: 50, roll: -1.0, focus: [-0.88, 1.66, -0.85], blur: 1.0 },
      { t: 2.3, pos: [0.22, 1.84, 4.15], look: [0, 1.8, -1.2], fov: 47, roll: 0.6, focus: [0.85, 1.64, -0.88], blur: 1.2, ease: "whip" },
      { t: 4.6, pos: [0.05, 1.82, 3.85], look: [0, 1.78, -1.18], fov: 45, roll: 0, focus: [0, 1.72, -1.0], blur: 1.15, ease: "easeOut" },
    ],
  },
  // 9. 30.96-31.80s — "Wait for the turn." (DEAD-AIR DROP!)
  {
    kind: "cut",
    id: "wait",
    a: 929,
    b: 954,
    spec: {
      kind: "kineticImpact",
      word: "WAIT FOR IT...",
      sub: "ONE CEREAL BOX",
      bgColor: "#141016",
      accent: "#ff6600",
    },
  },
  // 10. 31.83-33.63s — "They handed him a box of Obama O's." — Tight YC Room close-up!
  {
    kind: "3d",
    id: "yc_handoff",
    a: 955,
    b: 1009,
    mood: "lamp",
    set: "B",
    trans: "flash",
    liveMode: "counter_jump",
    screenTitle: "YC INTERVIEW",
    screenSub: "OBAMA O's ON THE DESK",
    fromNum: 0,
    toNum: 20000,
    camKeys: [
      { t: 0, pos: [-0.35, 1.82, 3.65], look: [0, 1.65, -0.85], fov: 44, focus: [0, 1.38, 0.16], blur: 1.4 },
      { t: 1.75, pos: [0.22, 1.76, 3.35], look: [0.28, 1.65, -0.85], fov: 42, focus: [0.85, 1.64, -0.88], blur: 1.6, ease: "easeOut" },
    ],
    shakes: [{ t: 0.25, dur: 0.28, amp: 0.7 }],
  },
  // 11. 33.66-35.90s — "He invested twenty thousand dollars for six percent." — ReceiptCard w/ ACCEPTED stamp!
  {
    kind: "cut",
    id: "yc_deal",
    a: 1010,
    b: 1077,
    trans: "flash",
    spec: {
      kind: "receiptCard",
      bgSrc: "backgrounds/sf-office.jpg",
      header: "Y COMBINATOR · WINTER 2009 BATCH",
      quote: "“If you can sell $40 cereal, you can figure out anything.”",
      highlight: "$20,000 FOR 6%",
      stamp: "FUNDED!",
      stampColor: "#14a35b",
      accent: "#ff6600",
    },
  },
  // 12. 35.93-39.33s — "Because founders who can sell forty-dollar cereal simply refuse to die."
  {
    kind: "3d",
    id: "lesson",
    a: 1078,
    b: 1180,
    mood: "day",
    set: "A",
    trans: "flash",
    liveMode: "chart_rocket",
    screenTitle: "REFUSED TO DIE",
    screenSub: "GLOBAL HOSPITALITY GIANT",
    camKeys: [
      { t: 0, pos: [-0.75, 1.82, 3.85], look: [-0.45, 1.65, -1.45], fov: 45, focus: [-0.92, 1.62, -1.65], blur: 1.35 },
      { t: 1.7, pos: [-0.25, 1.75, 3.25], look: [-0.65, 1.64, -1.55], fov: 42, focus: [-0.92, 1.62, -1.65], blur: 1.8, ease: "easeOut" },
      { t: 3.35, pos: [-0.1, 1.78, 3.6], look: [-0.35, 1.62, -1.35], fov: 44, focus: [-0.92, 1.62, -1.65], blur: 1.6, ease: "smooth" },
    ],
  },
  // 13. 39.36-43.40s — Seamless loop back to Airbnb coral/navy night stage + confetti celebration!
  {
    kind: "3d",
    id: "loop_end",
    a: 1181,
    b: 1301,
    mood: "night",
    set: "C",
    trans: "flash",
    liveMode: "counter_jump",
    screenTitle: "SOLD @ $40/BOX",
    screenSub: "SURVIVED BANKRUPTCY",
    exposure: 0.05,
    camKeys: [
      { t: 0, pos: [-0.55, 2.08, 6.2], look: [0, 2.32, -2.85], fov: 50, roll: -3.2, focus: [0, 1.9, -1.5], blur: 0.9 },
      { t: 2.0, pos: [0.68, 2.12, 6.45], look: [0, 2.28, -2.65], fov: 51, roll: -1.4, focus: [0, 1.85, -1.5], blur: 0.9, ease: "smooth" },
      { t: 4.0, pos: [1.49, 2.02, 5.97], look: [0, 2.25, -2.5], fov: 51, roll: -1.4, focus: [0, 1.85, -1.5], blur: 0.9, ease: "smooth" },
    ],
    shakes: [{ t: 0.25, dur: 0.3, amp: 0.72 }],
  },
];

const shotAt = (f: number): Shot => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];

const ASSET_FILES = [
  "backgrounds/sf-day.jpg",
  "backgrounds/sf-night.jpg",
  "logos/airbnb.svg",
  "logos/airbnb_white.svg",
  "logos/yc.svg",
];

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
    const brianBeats: Beat2D[] = [
      { t: -0.5, pose: "cheer", expr: "happy", yaw: 0.25, hop: 0.1, pos: [-1.25, 0, -1.65] },
      { t: 1.4, dur: 0.5, pose: "hold", expr: "smug", prop: "cash", yaw: 0.32, pos: [-1.2, 0, -1.62] },
    ];
    const joeBeats: Beat2D[] = [
      { t: -0.5, pose: "point", expr: "shocked", yaw: -0.25, pos: [1.28, 0, -1.68] },
      { t: 0.9, dur: 0.5, pose: "cheer", expr: "happy", yaw: -0.28, hop: 0.12, pos: [1.22, 0, -1.64] },
    ];
    const b = perform2D(reg, "brian", BRIAN, brianBeats, localT, globalT, [-1.25, 0, -1.65], 11, {
      words: TIMED_WORDS,
      isSpeaking: true,
      hits: [0.4],
    });
    const j = perform2D(reg, "joe", JOE, joeBeats, localT, globalT, [1.28, 0, -1.68], 22, { hits: [0.4] });
    actors.push(
      { key: "brian", sprite: b.sprite, pos: b.pos, h: 2.38, squash: b.squash, tilt: b.tilt, hop: b.hop },
      { key: "joe", sprite: j.sprite, pos: j.pos, h: 2.38, flip: true, squash: j.squash, tilt: j.tilt, hop: j.hop },
    );
  } else if (shot.id === "broke_apt" || shot.id === "glue_hustle") {
    const brianBeats: Beat2D[] =
      shot.id === "broke_apt"
        ? [
            { t: -0.5, pose: "facepalm", expr: "sad", yaw: 0.2, pos: [-1.05, 0, -1.65] },
            { t: 2.1, dur: 0.52, pose: "shrug", expr: "weary", yaw: 0.32, pos: [-0.98, 0, -1.62] },
          ]
        : [
            { t: -0.5, pose: "typing", expr: "happy", yaw: 0.25, pos: [-1.02, 0, -1.65] },
            { t: 3.0, dur: 0.52, pose: "point", expr: "smug", yaw: 0.38, wag: 10, pos: [-0.96, 0, -1.62] },
            { t: 5.8, dur: 0.5, pose: "cheer", expr: "happy", yaw: 0.25, hop: 0.1, pos: [-0.96, 0, -1.62] },
          ];
    const joeBeats: Beat2D[] =
      shot.id === "broke_apt"
        ? [
            { t: -0.5, pose: "hold", expr: "weary", prop: "paper", yaw: -0.3, pos: [1.12, 0, -1.65] },
            { t: 2.6, dur: 0.52, pose: "spread", expr: "shocked", yaw: -0.38, pos: [1.06, 0, -1.62] },
          ]
        : [
            { t: -0.5, pose: "spread", expr: "neutral", yaw: -0.3, pos: [1.15, 0, -1.65] },
            { t: 3.4, dur: 0.5, pose: "hold", expr: "happy", prop: "cash", yaw: -0.32, hop: 0.08, pos: [1.08, 0, -1.62] },
          ];
    const b = perform2D(reg, "brian", BRIAN, brianBeats, localT, globalT, [-1.02, 0, -1.65], 33, {
      words: TIMED_WORDS,
      isSpeaking: true,
    });
    const j = perform2D(reg, "joe", JOE, joeBeats, localT, globalT, [1.12, 0, -1.65], 44);
    actors.push(
      { key: "brian", sprite: b.sprite, pos: b.pos, h: 2.38, squash: b.squash, tilt: b.tilt, hop: b.hop },
      { key: "joe", sprite: j.sprite, pos: j.pos, h: 2.38, flip: true, squash: j.squash, tilt: j.tilt, hop: j.hop },
    );
  } else if (shot.id === "yc_skeptic" || shot.id === "yc_handoff") {
    const brianBeats: Beat2D[] =
      shot.id === "yc_skeptic"
        ? [
            { t: -0.5, pose: "spread", expr: "happy", yaw: 0.3, pos: [-0.92, 0, -0.88] },
            { t: 2.2, dur: 0.5, pose: "shrug", expr: "sad", yaw: 0.25, pos: [-0.92, 0, -0.88] },
          ]
        : [
            { t: -0.5, pose: "point", expr: "smug", yaw: 0.38, wag: 8, pos: [-0.92, 0, -0.88] },
            { t: 0.9, dur: 0.48, pose: "cheer", expr: "happy", yaw: 0.3, hop: 0.1, pos: [-0.88, 0, -0.86] },
          ];
    const pgBeats: Beat2D[] =
      shot.id === "yc_skeptic"
        ? [
            { t: -0.5, pose: "hips", expr: "suspicious", yaw: -0.35, pos: [0.88, 0, -0.9] },
            { t: 2.6, dur: 0.48, pose: "shrug", expr: "bored", yaw: -0.25, pos: [0.92, 0, -0.9] },
          ]
        : [
            { t: -0.5, pose: "hips", expr: "suspicious", yaw: -0.35, pos: [0.88, 0, -0.9] },
            { t: 0.65, dur: 0.45, pose: "spread", expr: "shocked", yaw: -0.42, hop: 0.12, pos: [0.88, 0, -0.88] },
          ];
    const b = perform2D(reg, "brian", BRIAN, brianBeats, localT, globalT, [-0.92, 0, -0.88], 55, {
      words: TIMED_WORDS,
      isSpeaking: true,
    });
    const p = perform2D(reg, "pg", PG, pgBeats, localT, globalT, [0.9, 0, -0.9], 66, {
      hits: shot.id === "yc_handoff" ? [0.25] : undefined,
    });
    actors.push(
      { key: "brian", sprite: b.sprite, pos: b.pos, h: 2.4, squash: b.squash, tilt: b.tilt, hop: b.hop },
      { key: "pg", sprite: p.sprite, pos: p.pos, h: 2.48, flip: true, squash: p.squash, tilt: p.tilt, hop: p.hop },
    );
  } else if (shot.id === "lesson") {
    const b = perform2D(
      reg,
      "brian",
      BRIAN,
      [
        { t: -0.5, pose: "hold", expr: "smug", prop: "cash", yaw: 0.25, pos: [-0.95, 0, -1.65] },
        { t: 1.8, dur: 0.52, pose: "point", expr: "happy", yaw: 0.3, wag: 10, nod: true, pos: [-0.92, 0, -1.62] },
      ],
      localT,
      globalT,
      [-0.95, 0, -1.65],
      77,
      { words: TIMED_WORDS, isSpeaking: true },
    );
    actors.push({ key: "brian", sprite: b.sprite, pos: b.pos, h: 2.42, squash: b.squash, tilt: b.tilt, hop: b.hop });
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
        <SFAptSet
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
        <YCInterviewSet
          mode={shot.liveMode ?? "counter_jump"}
          progress={shotProg}
          t={globalT}
          screenTitle={shot.screenTitle}
          screenSub={shot.screenSub}
          fromNum={shot.fromNum}
          toNum={shot.toNum}
          flyingPapers={shot.flyingPapers}
        />
      ) : null}
      {shot.set === "C" ? (
        <AirbnbStageSet
          mode={shot.liveMode ?? "counter_jump"}
          progress={shot.id === "hook" ? clamp(shotProg * 1.4, 0, 1) : 1}
          t={globalT}
          confettiT={shot.id === "loop_end" ? localT - 0.1 : -1}
          screenTitle={shot.screenTitle}
          screenSub={shot.screenSub}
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

export const AirbnbFilm: React.FC<{ from?: number; audio?: boolean }> = ({ from = 0, audio = true }) => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSET_FILES);
  const g = useCurrentFrame() + from;
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#0e1224" }} />;

  const globalT = g / 30;
  const shot = shotAt(g);
  const ageFrames = g - shot.a;
  const localT = ageFrames / 30;
  const shotProg = clamp(ageFrames / Math.max(1, shot.b - shot.a), 0, 1);

  const hookAlpha = g < 88 ? (g < 78 ? 1 : (88 - g) / 10) : 0;

  return (
    <AbsoluteFill style={{ background: "#0e1224" }}>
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
          background: "rgba(14,18,36,0.84)",
          fontFamily: "Poppins, sans-serif",
          color: "#f7efdc",
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 3.5,
        }}
      >
        STARTUP STORIES <span style={{ color: "#ff5a5f" }}>{"//"}</span> AIRBNB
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
              background: "#ff5a5f",
              color: "#ffffff",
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
            BROKE FOUNDERS
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: "Poppins, Arial Black, sans-serif",
              fontWeight: 900,
              fontSize: 66,
              color: "#ffe047",
              WebkitTextStroke: "6px #0e1224",
              paintOrder: "stroke fill",
              textShadow: "0 8px 24px rgba(0,0,0,0.85)",
            }}
          >
            $40 CEREAL
          </div>
        </div>
      ) : null}
      <AirbnbCaptions t={globalT} />
      <TransitionFX kind={shot.trans} ageFrames={ageFrames} />
      {audio ? <Audio src={staticFile("narration/airbnb_v2.mp3")} /> : null}
    </AbsoluteFill>
  );
};
