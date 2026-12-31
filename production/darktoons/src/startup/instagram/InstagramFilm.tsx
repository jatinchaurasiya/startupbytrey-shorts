// InstagramFilm: "The Failed Check-In App Worth $1 Billion" (Season 2 #12, Burbn -> Instagram 2010/2012).
// 2D-on-3D pipeline: ZERO Character3D! Crisp hand-drawn 2D SVG characters (`perform2D` + `<Cutout>` + `<Redraw>`)
// inside dressed living 3D sets (IGStudioSet, BurbnLabSet, IGStageSet) + all 2.5D cutaway modes.
// Strictly locked to production/darktoons/work/instagram/phrases.json (47.28 s = 1418 f @ 30 fps).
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
  ShakeHit,
  SpriteReg,
  TimedWord,
} from "../motion";
import { KEVIN, MARK, MIKE } from "./cast";
import { InstagramCaptions } from "./InstagramCaptions";
import { BurbnLabSet, IGStageSet, IGStudioSet } from "./Sets";
import { WORDS_IG } from "./words_ig";

export const IG_FRAMES = 1418;
export const IG_PART = Math.ceil(IG_FRAMES / 24);

const TIMED_WORDS: TimedWord[] = WORDS_IG.map((w) => ({ word: w.w, t0: w.s, t1: w.e }));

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
  flyingPapers?: boolean;
  showFB?: boolean;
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
  // 1. 0.00-4.33s — 3-Layer Stun Hook on glowing violet/magenta stage ($1B + 2D Kevin & Mike!)
  {
    kind: "3d",
    id: "hook",
    a: 0,
    b: 130,
    mood: "night",
    set: "C",
    showFB: true,
    camKeys: orbitKeys({
      target: [0, 2.25, -2.5],
      dur: 4.33,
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
  // 2. 4.36-5.97s — "In 2010, Kevin Systrom launched Burbn." (Cold cluttered lab!)
  {
    kind: "3d",
    id: "burbn_intro",
    a: 131,
    b: 179,
    mood: "cold",
    set: "B",
    trans: "flash",
    camKeys: [
      { t: 0, pos: [-0.95, 1.9, 4.75], look: [-0.15, 1.72, -1.5], fov: 49, focus: [-0.88, 1.65, -0.88], blur: 1.0 },
      { t: 1.6, pos: [0.08, 1.82, 4.15], look: [-0.08, 1.68, -1.35], fov: 46, focus: [0, 1.7, -1.2], blur: 1.15, ease: "easeOut" },
    ],
  },
  // 3. 6.00-9.63s — "Check-ins. Plans. Points. Maps. Photos."
  {
    kind: "cut",
    id: "clutter_card",
    a: 180,
    b: 289,
    trans: "flash",
    spec: {
      kind: "receiptCard",
      bgSrc: "backgrounds/macro-code.jpg",
      header: "BURBN APP · 2010 FEATURES",
      quote: "Check-ins. Plans. Points. Maps. Photos. Everything in one app.",
      highlight: "WAY TOO CLUTTERED",
      stamp: "BLOATED",
      stampColor: "#e4405f",
      accent: "#ffe047",
    },
  },
  // 4. 9.66-12.20s — "It was cluttered. Confusing. Going nowhere."
  {
    kind: "cut",
    id: "nowhere",
    a: 290,
    b: 366,
    trans: "redFlash",
    spec: {
      kind: "kineticImpact",
      word: "GOING NOWHERE",
      sub: "TOO CONFUSING",
      bgColor: "#1a0a1e",
      accent: "#ff4b6e",
    },
  },
  // 5. 12.23-15.77s — "So he and co-founder Mike Krieger checked what users actually clicked."
  {
    kind: "3d",
    id: "mike_joins",
    a: 367,
    b: 473,
    mood: "cold",
    set: "B",
    trans: "flash",
    camKeys: [
      { t: 0, pos: [-0.85, 1.88, 4.65], look: [0, 1.72, -1.2], fov: 49, roll: -0.8, focus: [-0.88, 1.65, -0.86], blur: 1.0 },
      { t: 1.8, pos: [0.22, 1.8, 4.05], look: [0.05, 1.68, -1.1], fov: 46, roll: 0.6, focus: [0.85, 1.64, -0.9], blur: 1.2, ease: "whip" },
      { t: 3.5, pos: [0.02, 1.78, 3.75], look: [0, 1.66, -1.05], fov: 45, roll: 0, focus: [0, 1.68, -1.0], blur: 1.15, ease: "easeOut" },
    ],
  },
  // 6. 15.80-18.20s — "Not plans. Not points. Just photos."
  {
    kind: "cut",
    id: "just_photos",
    a: 474,
    b: 546,
    trans: "flash",
    spec: {
      kind: "splitCompare",
      leftLabel: "DELETED",
      leftVal: "BLOAT",
      leftColor: "#26162e",
      rightLabel: "KEPT ONLY",
      rightVal: "PHOTOS",
      rightColor: "#c13584",
      kicker: "THE PIVOT",
    },
  },
  // 7. 18.23-20.57s — "So they threw away almost every line of code." (Bright golden SF loft!)
  {
    kind: "3d",
    id: "throw_code",
    a: 547,
    b: 617,
    mood: "golden",
    set: "A",
    trans: "flash",
    flyingPapers: true,
    camKeys: [
      { t: 0, pos: [-0.95, 1.88, 4.85], look: [-0.08, 1.68, -1.45], fov: 50, focus: [-0.92, 1.62, -1.65], blur: 1.0 },
      { t: 2.3, pos: [0.22, 1.78, 4.05], look: [0.05, 1.6, -1.15], fov: 46, roll: 0.8, focus: [0.05, 1.48, -0.92], blur: 1.2, ease: "easeOut" },
    ],
    shakes: [{ t: 0.6, dur: 0.28, amp: 0.7 }],
  },
  // 8. 20.60-25.03s — "Kept only photos, likes, and comments. Rebuilt the whole app in eight weeks."
  {
    kind: "cut",
    id: "eight_weeks",
    a: 618,
    b: 751,
    trans: "flash",
    spec: {
      kind: "parallaxPhoto",
      src: "backgrounds/laptop-code.jpg",
      kicker: "REBUILT FROM SCRATCH",
      headline: "8 WEEKS",
      sub: "PHOTOS · LIKES · COMMENTS",
      accent: "#e4405f",
      tint: "#280b38",
      dir: "in",
    },
  },
  // 9. 25.06-28.57s — "Renamed it Instagram. October 6, 2010. Launch day."
  {
    kind: "cut",
    id: "launch_day",
    a: 752,
    b: 857,
    trans: "flash",
    spec: {
      kind: "kineticImpact",
      word: "INSTAGRAM",
      sub: "LAUNCHED OCT 6, 2010",
      bgColor: "#240a30",
      accent: "#ffe047",
    },
  },
  // 10. 28.60-33.97s — "25,000 users in 24 hours. One million in under three months."
  {
    kind: "cut",
    id: "traction",
    a: 858,
    b: 1019,
    trans: "flash",
    spec: {
      kind: "counterExplosion",
      bgSrc: "backgrounds/earth-lights.jpg",
      kicker: "DAY-1 EXPLOSION",
      fromNum: 0,
      toNum: 25000,
      sub: "USERS IN 24 HOURS",
      accent: "#e4405f",
      toasts: ["Day 1: 25,000 users", "< 3 months: 1M users", "#1 App Store hit"],
    },
  },
  // 11. 34.00-35.33s — "Wait for the exit." (DEAD-AIR DROP!)
  {
    kind: "3d",
    id: "wait_exit",
    a: 1020,
    b: 1060,
    mood: "night",
    set: "C",
    showFB: true,
    camKeys: [
      { t: 0, pos: [0.32, 2.05, 5.45], look: [0, 2.35, -2.9], fov: 49, focus: [0, 2.2, -2.6], blur: 0.9 },
      { t: 1.3, pos: [0.05, 2.15, 4.75], look: [0, 2.48, -3.1], fov: 46, focus: [0, 2.3, -2.8], blur: 0.85, ease: "easeOut" },
    ],
  },
  // 12. 35.36-39.40s — "Eighteen months after launch — April 2012 — Facebook bought Instagram for $1 billion."
  {
    kind: "cut",
    id: "fb_deal",
    a: 1061,
    b: 1182,
    trans: "flash",
    spec: {
      kind: "parallaxPhoto",
      src: "backgrounds/fb-hq.jpg",
      kicker: "APRIL 2012 · FACEBOOK",
      headline: "$1 BILLION",
      sub: "18 MONTHS AFTER LAUNCH",
      accent: "#ffe047",
      tint: "#0a2458",
      dir: "out",
    },
  },
  // 13. 39.43-42.53s — "They didn't win by building more. They won by cutting everything else."
  {
    kind: "3d",
    id: "lesson",
    a: 1183,
    b: 1276,
    mood: "day",
    set: "A",
    trans: "flash",
    camKeys: [
      { t: 0, pos: [-0.85, 1.85, 4.55], look: [-0.15, 1.66, -1.45], fov: 48, focus: [-0.95, 1.62, -1.65], blur: 1.1 },
      { t: 3.1, pos: [0.18, 1.78, 3.85], look: [0.0, 1.62, -1.35], fov: 45, focus: [0, 1.6, -1.2], blur: 1.3, ease: "easeOut" },
    ],
  },
  // 14. 42.56-47.26s — Seamless loop back into frame-0 violet/magenta stage + confetti!
  {
    kind: "3d",
    id: "loop_end",
    a: 1277,
    b: 1417,
    mood: "night",
    set: "C",
    trans: "flash",
    showFB: true,
    exposure: 0.05,
    camKeys: [
      { t: 0, pos: [-0.55, 2.08, 6.2], look: [0, 2.32, -2.85], fov: 50, roll: -3.2, focus: [0, 1.9, -1.5], blur: 0.9 },
      { t: 2.3, pos: [0.68, 2.12, 6.45], look: [0, 2.28, -2.65], fov: 51, roll: -1.4, focus: [0, 1.85, -1.5], blur: 0.9, ease: "smooth" },
      { t: 4.65, pos: [1.49, 2.02, 5.97], look: [0, 2.25, -2.5], fov: 51, roll: -1.4, focus: [0, 1.85, -1.5], blur: 0.9, ease: "smooth" },
    ],
    shakes: [{ t: 0.25, dur: 0.3, amp: 0.72 }],
  },
];

const shotAt = (f: number): Shot => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];

const ASSET_FILES = [
  "backgrounds/sf-office.jpg",
  "backgrounds/macro-code.jpg",
  "backgrounds/sf-night.jpg",
  "logos/instagram.svg",
  "logos/instagram_white.svg",
  "logos/facebook.svg",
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

  if (shot.id === "hook" || shot.id === "wait_exit" || shot.id === "loop_end") {
    const kBeats: Beat2D[] = [
      { t: -0.5, pose: "hold", expr: "happy", prop: "camera", yaw: 0.25, pos: [-1.25, 0, -1.65] },
      { t: 1.5, dur: 0.5, pose: "cheer", expr: "happy", yaw: 0.32, hop: 0.12, pos: [-1.2, 0, -1.62] },
    ];
    const mBeats: Beat2D[] = [
      { t: -0.5, pose: "point", expr: "shocked", yaw: -0.25, pos: [1.28, 0, -1.68] },
      { t: 1.1, dur: 0.5, pose: "cheer", expr: "happy", yaw: -0.28, hop: 0.1, pos: [1.22, 0, -1.64] },
    ];
    const k = perform2D(reg, "kevin", KEVIN, kBeats, localT, globalT, [-1.25, 0, -1.65], 11, {
      words: TIMED_WORDS,
      isSpeaking: true,
      hits: shot.id === "wait_exit" ? undefined : [0.4],
    });
    const m = perform2D(reg, "mike", MIKE, mBeats, localT, globalT, [1.28, 0, -1.68], 22, {
      hits: shot.id === "wait_exit" ? undefined : [0.4],
    });
    actors.push(
      { key: "kevin", sprite: k.sprite, pos: k.pos, h: 2.4, squash: k.squash, tilt: k.tilt, hop: k.hop },
      { key: "mike", sprite: m.sprite, pos: m.pos, h: 2.4, flip: true, squash: m.squash, tilt: m.tilt, hop: m.hop },
    );
  } else if (shot.id === "burbn_intro" || shot.id === "mike_joins") {
    const kBeats: Beat2D[] =
      shot.id === "burbn_intro"
        ? [{ t: -0.5, pose: "typing", expr: "weary", yaw: 0.25, pos: [-0.95, 0, -0.88] }]
        : [
            { t: -0.5, pose: "shrug", expr: "weary", yaw: 0.3, pos: [-0.92, 0, -0.88] },
            { t: 1.5, dur: 0.5, pose: "point", expr: "smug", yaw: 0.38, wag: 10, pos: [-0.88, 0, -0.86] },
          ];
    const k = perform2D(reg, "kevin", KEVIN, kBeats, localT, globalT, [-0.92, 0, -0.88], 33, {
      words: TIMED_WORDS,
      isSpeaking: true,
    });
    actors.push({ key: "kevin", sprite: k.sprite, pos: k.pos, h: 2.42, squash: k.squash, tilt: k.tilt, hop: k.hop });
    if (shot.id === "mike_joins") {
      const m = perform2D(
        reg,
        "mike",
        MIKE,
        [
          { t: -0.5, pose: "hold", expr: "neutral", prop: "coffee", yaw: -0.35, pos: [2.0, 0, -0.92] },
          { t: 0.8, dur: 1.0, pose: "hold", expr: "shocked", prop: "coffee", yaw: -0.4, pos: [0.92, 0, -0.9] },
        ],
        localT,
        globalT,
        [1.1, 0, -0.9],
        44,
      );
      actors.push({ key: "mike", sprite: m.sprite, pos: m.pos, h: 2.42, flip: true, squash: m.squash, tilt: m.tilt, hop: m.hop });
    }
  } else if (shot.id === "throw_code") {
    const k = perform2D(
      reg,
      "kevin",
      KEVIN,
      [
        { t: -0.5, pose: "spread", expr: "angry", yaw: 0.3, pos: [-1.02, 0, -1.65] },
        { t: 0.9, dur: 0.48, pose: "point", expr: "happy", yaw: 0.36, wag: 10, hop: 0.1, pos: [-0.95, 0, -1.62] },
      ],
      localT,
      globalT,
      [-1.0, 0, -1.65],
      55,
      { words: TIMED_WORDS, isSpeaking: true, hits: [0.6] },
    );
    const m = perform2D(
      reg,
      "mike",
      MIKE,
      [
        { t: -0.5, pose: "typing", expr: "neutral", yaw: -0.25, pos: [1.12, 0, -1.65] },
        { t: 1.25, dur: 0.48, pose: "cheer", expr: "happy", yaw: -0.3, hop: 0.08, pos: [1.08, 0, -1.62] },
      ],
      localT,
      globalT,
      [1.1, 0, -1.65],
      66,
      { hits: [0.6] },
    );
    actors.push(
      { key: "kevin", sprite: k.sprite, pos: k.pos, h: 2.4, squash: k.squash, tilt: k.tilt, hop: k.hop },
      { key: "mike", sprite: m.sprite, pos: m.pos, h: 2.4, flip: true, squash: m.squash, tilt: m.tilt, hop: m.hop },
    );
  } else if (shot.id === "lesson") {
    const k = perform2D(
      reg,
      "kevin",
      KEVIN,
      [
        { t: -0.5, pose: "hold", expr: "smug", prop: "camera", yaw: 0.25, pos: [-1.0, 0, -1.65] },
        { t: 1.4, dur: 0.52, pose: "point", expr: "happy", yaw: 0.3, nod: true, wag: 8, pos: [-0.95, 0, -1.62] },
      ],
      localT,
      globalT,
      [-0.98, 0, -1.65],
      77,
      { words: TIMED_WORDS, isSpeaking: true },
    );
    const z = perform2D(
      reg,
      "mark",
      MARK,
      [{ t: -0.5, pose: "hold", expr: "happy", prop: "cash", yaw: -0.3, pos: [1.08, 0, -1.65] }],
      localT,
      globalT,
      [1.08, 0, -1.65],
      88,
    );
    actors.push(
      { key: "kevin", sprite: k.sprite, pos: k.pos, h: 2.4, squash: k.squash, tilt: k.tilt, hop: k.hop },
      { key: "mark", sprite: z.sprite, pos: z.pos, h: 2.38, flip: true, squash: z.squash, tilt: z.tilt, hop: z.hop },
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
      {shot.set === "A" ? <IGStudioSet progress={shotProg} t={globalT} flyingPapers={shot.flyingPapers} /> : null}
      {shot.set === "B" ? <BurbnLabSet progress={shotProg} t={globalT} /> : null}
      {shot.set === "C" ? (
        <IGStageSet
          progress={shot.id === "hook" ? clamp(shotProg * 1.4, 0, 1) : 1}
          t={globalT}
          confettiT={shot.id === "loop_end" ? localT - 0.1 : -1}
          showFB={shot.showFB}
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

export const InstagramFilm: React.FC<{ from?: number; audio?: boolean }> = ({ from = 0, audio = true }) => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSET_FILES);
  const g = useCurrentFrame() + from;
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#140920" }} />;

  const globalT = g / 30;
  const shot = shotAt(g);
  const ageFrames = g - shot.a;
  const localT = ageFrames / 30;
  const shotProg = clamp(ageFrames / Math.max(1, shot.b - shot.a), 0, 1);

  const hookAlpha = g < 88 ? (g < 78 ? 1 : (88 - g) / 10) : 0;

  return (
    <AbsoluteFill style={{ background: "#140920" }}>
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
          background: "rgba(20,9,32,0.84)",
          fontFamily: "Poppins, sans-serif",
          color: "#f7efdc",
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 3.5,
        }}
      >
        STARTUP STORIES <span style={{ color: "#e4405f" }}>{"//"}</span> INSTAGRAM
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
              background: "#e4405f",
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
            DELETED 90%
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: "Poppins, Arial Black, sans-serif",
              fontWeight: 900,
              fontSize: 64,
              color: "#ffe047",
              WebkitTextStroke: "6px #140920",
              paintOrder: "stroke fill",
              textShadow: "0 8px 24px rgba(0,0,0,0.85)",
            }}
          >
            $1B IN 18 MOS
          </div>
        </div>
      ) : null}
      <InstagramCaptions t={globalT} />
      <TransitionFX kind={shot.trans} ageFrames={ageFrames} />
      {audio ? <Audio src={staticFile("narration/instagram_v2.mp3")} /> : null}
    </AbsoluteFill>
  );
};
