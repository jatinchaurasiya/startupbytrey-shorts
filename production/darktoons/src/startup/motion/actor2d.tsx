// First-class 2D Hand-Drawn Character Engine for StartupByTrey Shorts:
// Replaces clunky 3D egg-head Character3D models with crisp, expressive 2D SVG cartoon cutouts
// (`rig2d.gen.js` + `Cutout.tsx`) standing inside real lit 3D sets with depth, shadows, and camera motion.
// Features:
// - Smooth frame-by-frame in-betweening (arm swing, finger morphing, 2.5D head-turn parallax)
// - Anticipation, spring overshoot, lagging off-hand, squash & stretch, impact flinches, walking hops
// - Word-timed lip-sync (`words.json`) driving dynamic mouth shapes + mouthOpen syllable motion
// - Startup-ready hand props: mic, flag, paper, phone, coffee, cash, usb, camera
import { Cutout, Redraw, hashKey, useLiveSprites, useSprites } from "../../gulf/Cutout";
import { charLive } from "../../gulf/rig2d.gen";
import type { V3 } from "../../inkbeat/types";
import { clamp, lerp } from "../../inkbeat/util";
import type { TimedWord } from "./acting";

export { Cutout, Redraw, hashKey, useLiveSprites, useSprites };

export type Hair2D = "side" | "short" | "long" | "bun" | "curly" | "sides" | "none";
export type Hat2D = "beret" | "helmet" | "cap" | "tophat" | "ghutra" | "crown" | "none";
export type Facial2D = "moustache" | "walrus" | "big";
export type Outfit2DType = "hoodie" | "suit" | "uniform" | "robe";
export type Prop2D = "mic" | "flag" | "paper" | "phone" | "coffee" | "cash" | "usb" | "camera";

export type Pose2D = "idle" | "hips" | "point" | "cheer" | "facepalm" | "hold" | "spread" | "shrug" | "typing";
export type Expr2D =
  | "neutral"
  | "happy"
  | "smug"
  | "angry"
  | "sad"
  | "shocked"
  | "crying"
  | "suspicious"
  | "weary"
  | "bored"
  | "dazed"
  | "stare"
  | "sleepy";

export type Char2DSpec = {
  hair?: Hair2D;
  hairColor?: string;
  hat?: Hat2D;
  hatColor?: string;
  glasses?: boolean;
  facial?: Facial2D;
  beard?: boolean;
  outfit: {
    type: Outfit2DType;
    color: string;
    accent?: string;
    pants?: string;
    sleeve?: "short" | "long";
    db?: boolean;
    plain?: boolean;
  };
  prop?: Prop2D;
};

export type Beat2D = {
  /** Local time in seconds relative to shot start (first beat should be <= 0). */
  t: number;
  pose: Pose2D;
  expr: Expr2D;
  /** Transition duration in seconds (default 0.52s). */
  dur?: number;
  /** World position at this beat — moving > 0.14m automatically adds walking stride bounce! */
  pos?: V3;
  /** Head horizontal turn (-1 left .. +1 right) with 2.5D parallax across face/hair/hat. */
  yaw?: number;
  /** Head vertical pitch (-1 up .. +1 down). */
  pitch?: number;
  /** Whole-card lean in radians. */
  lean?: number;
  /** Extra head tilt in degrees. */
  head?: number;
  /** Finger/hand wag amplitude (great for lecturing, pointing, cheering). */
  wag?: number;
  /** Impact hop amplitude (e.g. 0.14 for surprise/celebration). */
  hop?: number;
  /** Rhythmic agreement nod. */
  nod?: boolean;
  /** Angry/excited stomp rhythm. */
  stomp?: number;
  /** Override prop for this beat (shows automatically when pose === "hold"). */
  prop?: Prop2D;
  /** Force talking animation even without word timing array. */
  talk?: boolean;
};

export type SpriteReg = Record<string, string>;

export type Perform2DResult = {
  sprite: string;
  pos: V3;
  squash: number;
  tilt: number;
  hop: number;
};

const ANT = 0.2;
const smooth = (x: number) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

/**
 * Evaluate a 2D hand-drawn character at `(localT, globalT)` and register its live SVG into `reg`.
 * Pass `reg` to `useLiveSprites(reg)` and render `<Redraw ver={live.ver} done={live.done} />` inside `<View>`.
 */
export const perform2D = (
  reg: SpriteReg,
  id: string,
  spec: Char2DSpec,
  beats: Beat2D[],
  localT: number,
  globalT: number,
  fallbackPos: V3,
  seed: number,
  opts?: {
    words?: readonly TimedWord[];
    isSpeaking?: boolean;
    /** Local times (seconds) when nearby slams/explosions happen — triggers a crisp flinch reaction! */
    hits?: number[];
    /** Raster resolution multiplier (default 2 = 1320x1440 crisp vector texture). */
    px?: number;
  },
): Perform2DResult => {
  const sorted = [...beats].sort((a, b) => a.t - b.t);
  let i = 0;
  while (i < sorted.length - 1 && localT >= sorted[i + 1].t) i++;
  const cur = sorted[i];
  const prev = sorted[Math.max(0, i - 1)];
  const moving = i > 0;
  const dur = Math.max(0.14, cur.dur ?? 0.52);
  const tau = Math.max(0, localT - cur.t);
  const x = moving ? tau / dur : 9;
  const xl = moving ? Math.max(0, tau - 0.08) / dur : 9;

  // Anticipation dip -> spring overshoot -> settle
  const spring = (q: number) => {
    const w = Math.max(0, (q - ANT) / (1 - ANT));
    return q < ANT ? -0.07 * Math.sin((Math.PI * q) / ANT) : 1 - Math.exp(-4.4 * w) * Math.cos(5.4 * w);
  };

  // Flinch reaction on nearby impact hits
  let flinch = 0;
  for (const h of opts?.hits ?? []) {
    const dt = localT - h - seed * 0.015;
    if (dt >= 0 && dt < 0.65) flinch += Math.exp(-7.5 * dt) * Math.cos(15 * dt);
  }

  // Position blocking + automatic walking hop bounce
  const pos0 = prev.pos ?? fallbackPos;
  const pos1 = cur.pos ?? pos0;
  const uPos = moving ? smooth(x) : 1;
  const pos: V3 = [lerp(pos0[0], pos1[0], uPos), lerp(pos0[1], pos1[1], uPos), lerp(pos0[2], pos1[2], uPos)];
  const distXZ = Math.hypot(pos1[0] - pos0[0], pos1[2] - pos0[2]);
  const isWalking = moving && distXZ > 0.14 && uPos > 0.02 && uPos < 0.98;
  const walkHop = isWalking ? Math.abs(Math.sin(uPos * Math.max(2, distXZ * 3.2) * Math.PI)) * 0.065 : 0;
  const walkTilt = isWalking ? Math.sin(uPos * Math.max(2, distXZ * 3.2) * Math.PI * 2) * 0.045 : 0;

  // Stomp / hop motion
  const st = cur.stomp ? smooth((tau - 0.4) / 0.25) * cur.stomp : 0;
  const stPh = (tau * 1.9 + seed * 0.3) % 1;
  const stUp = st * Math.max(0, Math.sin(Math.PI * Math.min(1, stPh / 0.55)));
  const stLand = st * (stPh > 0.55 ? Math.exp(-9 * (stPh - 0.55)) : 0);

  const k = spring(x);
  const y = Math.max(0, (x - ANT) / (1 - ANT));
  const ring = Math.exp(-4.2 * y);
  const ke = clamp(x / 0.48, 0, 1);
  const kk = smooth(x / 0.78);

  // Natural blinks + transition blink hiding eye swaps
  const period = 2.7 + seed * 0.37;
  const ph = (globalT + seed * 1.3) % period;
  const nat = ph < 0.15 ? Math.abs(ph - 0.075) / 0.075 : 1;
  const chg = moving && prev.expr !== cur.expr && x < 0.48 ? clamp(Math.abs(x - 0.24) / 0.19, 0, 1) : 1;

  // Word-timed lip-sync from words.json (or fallback beat `talk`)
  let mouthOverride: string | undefined;
  let mouthOpen = cur.expr === "happy" ? 0.8 + 0.18 * Math.sin(globalT * 8) : 1;
  let syl = 0;

  if (opts?.isSpeaking && opts.words && opts.words.length > 0) {
    const active = opts.words.find((w) => globalT >= w.t0 - 0.02 && globalT <= w.t1 + 0.02);
    if (active) {
      const span = Math.max(0.06, active.t1 - active.t0);
      const wu = clamp((globalT - active.t0) / span, 0, 1);
      const syllables = Math.max(1, Math.min(3, Math.round(active.word.length / 3.4)));
      const sPhase = (wu * syllables) % 1;
      syl = Math.sin(sPhase * Math.PI);
      const round = /[ou0-9]/i.test(active.word);
      mouthOverride = cur.expr === "angry" ? "shout" : round && syl > 0.45 ? "o" : syl > 0.25 ? "open" : "smile";
      mouthOpen = 0.28 + 0.72 * syl;
    }
  } else if (cur.talk) {
    syl = Math.abs(Math.sin(tau * 9.5 + seed * 2)) * (0.55 + 0.45 * Math.sin(tau * 3.1 + seed));
    if (syl > 0.3) {
      mouthOverride = cur.expr === "angry" ? "shout" : "open";
      mouthOpen = 0.35 + 0.65 * syl;
    }
  }

  // Hand sway + rapid typing jitter + wagging
  const isTyping = cur.pose === "typing";
  const wagK = cur.wag ? smooth((tau - 0.3) / 0.25) * cur.wag : 0;
  const wag = wagK * Math.sin(tau * Math.PI * 2 * 1.8);
  const up = (pose: Pose2D) => (pose === "point" || pose === "cheer" || pose === "hold" || pose === "shrug" ? 1 : 0);
  const sway = isTyping
    ? [
        Math.sin(globalT * 24 + seed) * 14,
        Math.cos(globalT * 28 + seed) * 10,
        Math.cos(globalT * 25 + seed) * 14,
        Math.sin(globalT * 27 + seed) * 10,
      ]
    : [
        3 * Math.sin(globalT * 1.8 + seed) + (cur.pose === "cheer" ? -wag : 0),
        2.5 * Math.sin(globalT * 2.2 + seed * 2) + Math.abs(wag) * 0.35 * (cur.pose === "cheer" ? 1 : 0),
        3 * Math.sin(globalT * 1.6 + seed * 3) + wag * up(cur.pose),
        2.5 * Math.sin(globalT * 2.0 + seed * 4) + Math.abs(wag) * 0.35 * up(cur.pose),
      ];

  const nod = cur.nod ? Math.max(0, Math.sin((tau - 0.45) * Math.PI * 2 * 1.4)) * clamp(1.8 - tau, 0, 1) * clamp((tau - 0.45) * 4, 0, 1) : 0;
  const hopK = cur.hop
    ? cur.hop * Math.abs(Math.sin(Math.max(0, tau - 0.1) * Math.PI * 2.4)) * Math.exp(-1.1 * tau) * clamp((tau - 0.1) * 20, 0, 1)
    : 0;

  const activeSpec = cur.prop ? { ...spec, prop: cur.prop } : spec;
  const svg = charLive(
    activeSpec as unknown as Record<string, unknown>,
    {
      a: { pose: prev.pose, expr: prev.expr },
      b: moving ? { pose: cur.pose, expr: cur.expr } : undefined,
      k,
      kL: spring(xl),
      ke,
      blink: Math.min(nat, chg),
      mouth: mouthOverride,
      mouthOpen,
      yaw: lerp(prev.yaw ?? 0, cur.yaw ?? 0, moving ? kk : 1) + 0.05 * Math.sin(globalT * 0.9 + seed),
      pitch: lerp(prev.pitch ?? 0, cur.pitch ?? 0, moving ? kk : 1) + nod * 0.85 + (x < ANT ? 0.45 * Math.sin((Math.PI * x) / ANT) : 0),
      tilt:
        1.8 * Math.sin(globalT * 1.0 + seed * 2) +
        lerp(prev.head ?? 0, cur.head ?? 0, moving ? kk : 1) +
        (moving ? -5 * ring * Math.sin(6 * y) : 0) +
        wag * 0.12 +
        syl * 2.2 * Math.sin(globalT * 6) +
        flinch * 4,
      dy: (x < ANT ? 9 * Math.sin((Math.PI * x) / ANT) : moving ? -7 * ring * Math.sin(6 * y) : 0) + nod * 10 - syl * 3.5 + flinch * 12 + stLand * 55,
      sway,
    },
    opts?.px ?? 2,
  );

  const key = hashKey(id, svg);
  reg[key] = svg;

  return {
    sprite: key,
    pos,
    squash:
      1 +
      0.014 * Math.sin(globalT * 2.3 + seed) +
      (x < ANT ? -0.065 * Math.sin((Math.PI * x) / ANT) : moving ? 0.065 * ring * Math.sin(7 * y) : 0) +
      syl * 0.014 -
      flinch * 0.08 -
      stLand * 0.75,
    tilt: lerp(prev.lean ?? 0, cur.lean ?? 0, moving ? clamp(k, 0, 1) : 1) + (moving ? 0.03 * ring * Math.sin(6 * y) : 0) + walkTilt,
    hop: hopK + stUp + walkHop,
  };
};
