// Keyframed character acting engine for inkbeat Character3D:
// - Smooth pose & expression interpolation with anticipation + overshoot (never static frozen poses!)
// - Real word-timed lip-sync (`speakFace`) from work/<slug>/words.json
// - Automatic walk-cycle phase computed from real XZ blocking movement
// - Organic micro-motion (breathing, conversational hand emphasis, eye saccades)
import type { FaceState, Pose } from "../../inkbeat/char/Character3D";
import type { V3 } from "../../inkbeat/types";
import { clamp, lerp } from "../../inkbeat/util";

export type ArmAngles = [number, number];

export type PoseSpec = {
  armL: ArmAngles;
  armR: ArmAngles;
  armLFwd: number;
  armRFwd: number;
  lean: number;
  bob: number;
  headTilt: number;
  headNod: number;
  headYaw: number;
};

export type PoseName =
  | "idle"
  | "explain"
  | "pointScreen"
  | "pointUp"
  | "pointLeft"
  | "celebrate"
  | "shocked"
  | "facepalm"
  | "typing"
  | "shrug"
  | "deskSlam"
  | "crossed"
  | "holdRight"
  | "holdLeft"
  | "leanIn"
  | "wave"
  | "think";

/** Expressive startup-storyteller pose presets (all numeric fields present for smooth interpolation). */
export const POSE_LIB: Record<PoseName, PoseSpec> = {
  idle:        { armL: [10, 14],  armR: [10, 14],  armLFwd: 12, armRFwd: 12, lean: 0,  bob: 0,  headTilt: 0,  headNod: 0,  headYaw: 0 },
  explain:     { armL: [34, 62],  armR: [48, 56],  armLFwd: 48, armRFwd: 54, lean: 4,  bob: 2,  headTilt: 4,  headNod: -2, headYaw: 0 },
  pointScreen: { armL: [14, 24],  armR: [88, 12],  armLFwd: 20, armRFwd: 48, lean: 5,  bob: 1,  headTilt: -3, headNod: -3, headYaw: -10 },
  pointLeft:   { armL: [88, 12],  armR: [14, 24],  armLFwd: 48, armRFwd: 20, lean: 5,  bob: 1,  headTilt: 3,  headNod: -3, headYaw: 10 },
  pointUp:     { armL: [16, 22],  armR: [152, 14], armLFwd: 18, armRFwd: 24, lean: -2, bob: 4,  headTilt: -4, headNod: -8, headYaw: 0 },
  celebrate:   { armL: [156, 18], armR: [156, 18], armLFwd: 20, armRFwd: 20, lean: -4, bob: 10, headTilt: 3,  headNod: -10, headYaw: 0 },
  shocked:     { armL: [118, 44], armR: [118, 44], armLFwd: 58, armRFwd: 58, lean: -8, bob: 6,  headTilt: -5, headNod: -6, headYaw: 0 },
  facepalm:    { armL: [16, 28],  armR: [116, 98], armLFwd: 18, armRFwd: 74, lean: 8,  bob: -2, headTilt: 8,  headNod: 14, headYaw: -4 },
  typing:      { armL: [46, 74],  armR: [46, 74],  armLFwd: 78, armRFwd: 78, lean: 10, bob: 0,  headTilt: -2, headNod: 12, headYaw: 0 },
  shrug:       { armL: [68, 72],  armR: [68, 72],  armLFwd: 36, armRFwd: 36, lean: -2, bob: 3,  headTilt: 9,  headNod: -4, headYaw: 0 },
  deskSlam:    { armL: [52, 42],  armR: [52, 42],  armLFwd: 72, armRFwd: 72, lean: 16, bob: -6, headTilt: -3, headNod: 8,  headYaw: 0 },
  crossed:     { armL: [38, 118], armR: [38, 118], armLFwd: 52, armRFwd: 52, lean: -3, bob: 0,  headTilt: -5, headNod: 2,  headYaw: 6 },
  holdRight:   { armL: [12, 18],  armR: [58, 66],  armLFwd: 14, armRFwd: 68, lean: 3,  bob: 1,  headTilt: 3,  headNod: 4,  headYaw: -6 },
  holdLeft:    { armL: [58, 66],  armR: [12, 18],  armLFwd: 68, armRFwd: 14, lean: 3,  bob: 1,  headTilt: -3, headNod: 4,  headYaw: 6 },
  leanIn:      { armL: [26, 48],  armR: [36, 54],  armLFwd: 54, armRFwd: 62, lean: 13, bob: 1,  headTilt: 5,  headNod: -6, headYaw: 0 },
  wave:        { armL: [12, 16],  armR: [146, 26], armLFwd: 14, armRFwd: 24, lean: -2, bob: 3,  headTilt: 5,  headNod: -4, headYaw: 0 },
  think:       { armL: [32, 92],  armR: [92, 94],  armLFwd: 46, armRFwd: 68, lean: 4,  bob: 0,  headTilt: -7, headNod: 5,  headYaw: 8 },
};

export type ActingBeat = {
  /** Local time in seconds relative to shot start (first beat should be t: 0 or negative). */
  t: number;
  /** Transition duration into this beat (default 0.28s). */
  dur?: number;
  pose: PoseName | Partial<PoseSpec>;
  face?: FaceState;
  /** World position at this beat (if moved across beats, walk cycle activates automatically). */
  pos?: V3;
  yaw?: number;
  /** Extra expressive energy: 0 = still, 1 = normal, 1.5 = emphatic hand gestures / typing / waving. */
  energy?: number;
  /** Small impact hop (e.g. surprise/celebration beat). */
  hop?: number;
  /** Optional override for individual pose channels. */
  lean?: number;
  headTilt?: number;
  headNod?: number;
  headYaw?: number;
};

export type ActResult = {
  pos: V3;
  yaw: number;
  pose: Pose;
  face: FaceState;
};

/** Anticipation + subtle overshoot ease (feels hand-animated instead of robotic linear/smoothstep). */
const easeOver = (u: number): number => {
  const x = clamp(u, 0, 1);
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  // brief anticipation dip near 0..0.15, brisk move, gentle overshoot ~1.09 near 0.82, settle at 1
  const c1 = 1.65;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

const smooth = (u: number): number => {
  const x = clamp(u, 0, 1);
  return x * x * (3 - 2 * x);
};

const resolvePose = (p: PoseName | Partial<PoseSpec>, b: ActingBeat): PoseSpec => {
  const base = typeof p === "string" ? POSE_LIB[p] : { ...POSE_LIB.idle, ...p };
  return {
    ...base,
    lean: b.lean ?? base.lean,
    headTilt: b.headTilt ?? base.headTilt,
    headNod: b.headNod ?? base.headNod,
    headYaw: b.headYaw ?? base.headYaw,
  };
};

/**
 * Evaluate a character's animated position, yaw, pose, and expression at `localT` (seconds into shot).
 * Pass `globalT` (video time in seconds) for continuous breathing/micro-sway/typing/waving.
 */
export const actAt = (
  beats: ActingBeat[],
  localT: number,
  globalT: number,
  fallbackPos: V3,
  fallbackYaw = 0,
  seed = 1,
): ActResult => {
  if (beats.length === 0) {
    return { pos: fallbackPos, yaw: fallbackYaw, pose: POSE_LIB.idle, face: { eyes: "open", mouth: "smile", brows: "neutral" } };
  }
  const sorted = [...beats].sort((a, b) => a.t - b.t);
  let idx = 0;
  for (let i = 0; i < sorted.length; i++) {
    if (localT >= sorted[i].t) idx = i;
  }
  const cur = sorted[idx];
  const prev = idx > 0 ? sorted[idx - 1] : cur;
  const dur = Math.max(0.08, cur.dur ?? 0.28);
  const rawU = idx === 0 ? 1 : clamp((localT - cur.t) / dur, 0, 1);
  const uPose = easeOver(rawU);
  const uPos = smooth(rawU);

  const p0 = resolvePose(prev.pose, prev);
  const p1 = resolvePose(cur.pose, cur);

  const pos0 = prev.pos ?? fallbackPos;
  const pos1 = cur.pos ?? pos0;
  const pos: V3 = [lerp(pos0[0], pos1[0], uPos), lerp(pos0[1], pos1[1], uPos), lerp(pos0[2], pos1[2], uPos)];

  const yaw0 = prev.yaw ?? fallbackYaw;
  const yaw1 = cur.yaw ?? yaw0;
  const yaw = lerp(yaw0, yaw1, uPos);

  // Automatic walk phase if character is physically walking between beats
  const distXZ = Math.hypot(pos1[0] - pos0[0], pos1[2] - pos0[2]);
  const isWalking = idx > 0 && distXZ > 0.14 && rawU > 0.02 && rawU < 0.98;
  const walk = isWalking ? rawU * Math.max(1.5, distXZ * 2.6) * Math.PI * 2 : undefined;

  // Impact hop arc at beat onset
  const hopAmp = cur.hop ?? 0;
  const hopArc = hopAmp > 0 && rawU < 0.75 ? Math.sin((rawU / 0.75) * Math.PI) * hopAmp : 0;

  // Organic living micro-motion (never frozen!)
  const energy = cur.energy ?? 1;
  const curName = typeof cur.pose === "string" ? cur.pose : "";
  const isTyping = curName === "typing";
  const isWaving = curName === "wave";
  const sway = Math.sin(globalT * 2.2 + seed * 1.7) * 2.4 * energy;
  const gestureL = isTyping
    ? Math.sin(globalT * 22 + seed) * 7
    : Math.sin(globalT * 4.4 + seed * 2.3) * 4.2 * energy;
  const gestureR = isTyping
    ? Math.cos(globalT * 24 + seed) * 7
    : isWaving
      ? Math.sin(globalT * 11 + seed) * 20
      : Math.cos(globalT * 4.9 + seed * 1.1) * 5.2 * energy;
  const headLifeNod = Math.sin(globalT * 3.3 + seed * 0.9) * 2.2 * energy;
  const headLifeTilt = Math.cos(globalT * 2.1 + seed * 2.1) * 2.0 * energy;

  const pose: Pose = {
    armL: [lerp(p0.armL[0], p1.armL[0], uPose) + gestureL * 0.6, lerp(p0.armL[1], p1.armL[1], uPose) + gestureL],
    armR: [lerp(p0.armR[0], p1.armR[0], uPose) + gestureR * 0.6, lerp(p0.armR[1], p1.armR[1], uPose) + gestureR],
    armLFwd: lerp(p0.armLFwd, p1.armLFwd, uPose) + sway * 0.6,
    armRFwd: lerp(p0.armRFwd, p1.armRFwd, uPose) - sway * 0.6,
    lean: lerp(p0.lean, p1.lean, uPose) + Math.sin(globalT * 1.8 + seed) * 0.9 * energy,
    bob: lerp(p0.bob, p1.bob, uPose) + hopArc + Math.abs(Math.sin(globalT * 5.2 + seed)) * 1.4 * energy,
    headTilt: lerp(p0.headTilt, p1.headTilt, uPose) + headLifeTilt,
    headNod: lerp(p0.headNod, p1.headNod, uPose) + headLifeNod,
    headYaw: lerp(p0.headYaw, p1.headYaw, uPose) + Math.sin(globalT * 1.4 + seed * 3.1) * 2.5 * energy,
    walk,
  };

  const face: FaceState = rawU < 0.25 && prev.face ? { ...prev.face } : { ...(cur.face ?? prev.face ?? {}) };
  // subtle natural eye glance micro-movement when not locked
  if (face.look === undefined) {
    face.look = Math.sin(globalT * 1.3 + seed * 2.7) * 0.18;
  }

  return { pos, yaw, pose, face };
};

export type TimedWord = { word: string; t0: number; t1: number };

/**
 * Word-timed lip-sync: cycles natural mouth shapes ("open" | "o" | "smile" | "flat")
 * while a word is actively spoken in `words.json`, settling back to `base.mouth` in pauses.
 */
export const speakFace = (
  base: FaceState,
  words: readonly TimedWord[],
  globalT: number,
  isSpeaking = true,
): FaceState => {
  if (!isSpeaking) return base;
  const active = words.find((w) => globalT >= w.t0 - 0.02 && globalT <= w.t1 + 0.02);
  if (!active) return base;
  const span = Math.max(0.06, active.t1 - active.t0);
  const u = clamp((globalT - active.t0) / span, 0, 1);
  // 2–3 mouth pulses per longer word so talking reads smoothly at 30 fps
  const syllables = Math.max(1, Math.min(3, Math.round(active.word.length / 3.5)));
  const phase = (u * syllables) % 1;
  const clean = active.word.toLowerCase();
  const roundVowel = /[ou0-9]/.test(clean);
  let mouth = base.mouth ?? "smile";
  if (phase < 0.22) {
    mouth = base.mouth === "frown" ? "frown" : "flat";
  } else if (phase < 0.78) {
    mouth = roundVowel ? "o" : base.mouth === "yell" ? "yell" : "open";
  } else {
    mouth = base.mouth === "frown" ? "flat" : "smile";
  }
  return { ...base, mouth };
};
