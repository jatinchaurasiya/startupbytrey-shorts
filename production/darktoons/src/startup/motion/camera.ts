// Cinematic camera choreography engine for inkbeat 3D shots:
// - Multi-keyframe smooth/eased/whip-pan camera tracks (never just flat frontal linear zooms!)
// - Orbiting arc dollies, low-angle hero tilts, over-the-shoulder (OTS), rack-focus pulls, crane reveals
// - Handheld micro-breathing + damped impact shakes (position + roll kick)
import type { Cam } from "../../inkbeat/core/rig";
import type { V3 } from "../../inkbeat/types";
import { clamp, lerp } from "../../inkbeat/util";

export type CamEase = "smooth" | "easeOut" | "easeIn" | "whip" | "linear";

export type CamKey = {
  /** Local time in seconds relative to shot start (0 = shot start). */
  t: number;
  pos: V3;
  look: V3;
  fov: number;
  roll?: number;
  /** Optional DOF focus point at this keyframe (enables animated rack-focus pulls!). */
  focus?: V3;
  /** Optional DOF blur strength at this keyframe. */
  blur?: number;
  /** Easing used when traveling INTO this key from the previous key. */
  ease?: CamEase;
};

export type ShakeHit = {
  /** Local time in seconds when the impact occurs. */
  t: number;
  /** Duration in seconds (default 0.35s). */
  dur?: number;
  /** Strength multiplier (default 1.0). */
  amp?: number;
};

export type CamEval = {
  cam: Cam;
  focus: V3;
  blur: number;
  /** 0..1 whip-pan velocity indicator (use for subtle motion-blur/flash overlay on fast pans). */
  whipBlur: number;
};

const applyEase = (u: number, mode: CamEase): number => {
  const x = clamp(u, 0, 1);
  switch (mode) {
    case "linear":
      return x;
    case "easeOut":
      return 1 - Math.pow(1 - x, 2.4);
    case "easeIn":
      return Math.pow(x, 2.2);
    case "whip":
      // ultra-fast snap in the middle (feels like a real whip-pan cut!)
      return x < 0.5 ? 16 * Math.pow(x, 5) : 1 - Math.pow(-2 * x + 2, 5) / 2;
    default:
      return x * x * (3 - 2 * x);
  }
};

const lerpV = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];

/**
 * Evaluate a multi-keyframe camera track with handheld micro-drift, rack-focus pull, and impact shakes.
 */
export const camTrack = (
  keys: CamKey[],
  localT: number,
  globalT: number,
  opts?: { handheld?: number; shakes?: ShakeHit[]; defaultFocus?: V3; defaultBlur?: number },
): CamEval => {
  const hh = opts?.handheld ?? 1;
  const sorted = [...keys].sort((a, b) => a.t - b.t);
  let i = 0;
  for (let k = 0; k < sorted.length - 1; k++) {
    if (localT >= sorted[k].t) i = k;
  }
  const k0 = sorted[i];
  const k1 = sorted[Math.min(sorted.length - 1, i + 1)];
  const span = Math.max(0.001, k1.t - k0.t);
  const rawU = clamp((localT - k0.t) / span, 0, 1);
  const mode: CamEase = k1.ease ?? "smooth";
  const u = applyEase(rawU, mode);

  const pos = lerpV(k0.pos, k1.pos, u);
  const look = lerpV(k0.look, k1.look, u);
  const fov = lerp(k0.fov, k1.fov, u);
  let roll = lerp(k0.roll ?? 0, k1.roll ?? 0, u);

  const f0 = k0.focus ?? opts?.defaultFocus ?? k0.look;
  const f1 = k1.focus ?? opts?.defaultFocus ?? k1.look;
  const focus = lerpV(f0, f1, u);
  const blur = lerp(k0.blur ?? opts?.defaultBlur ?? 1.2, k1.blur ?? opts?.defaultBlur ?? 1.2, u);

  // Subtle multi-frequency handheld drift (keeps even holds alive)
  pos[0] += (Math.sin(globalT * 1.9) * 0.028 + Math.sin(globalT * 3.7) * 0.008) * hh;
  pos[1] += (Math.sin(globalT * 2.4 + 1.1) * 0.02 + Math.cos(globalT * 4.1) * 0.006) * hh;
  roll += Math.sin(globalT * 1.5 + 0.5) * 0.25 * hh;

  // Damped impact shakes (desk slams, crashes, number reveals)
  if (opts?.shakes) {
    for (const s of opts.shakes) {
      const dur = s.dur ?? 0.35;
      const dt = localT - s.t;
      if (dt >= 0 && dt < dur) {
        const decay = Math.pow(1 - dt / dur, 1.8) * (s.amp ?? 1);
        pos[0] += Math.sin(dt * 95) * 0.14 * decay;
        pos[1] += Math.cos(dt * 112) * 0.1 * decay;
        roll += Math.sin(dt * 84) * 2.8 * decay;
      }
    }
  }

  // Detect fast whip-pan velocity near middle of a "whip" key segment
  const whipBlur = mode === "whip" && rawU > 0.22 && rawU < 0.78 ? Math.sin(((rawU - 0.22) / 0.56) * Math.PI) : 0;

  return { cam: { pos, look, fov, roll }, focus, blur, whipBlur };
};

/**
 * Helper: Orbiting arc dolly around a subject point (gives dramatic 3D parallax across foreground/background!).
 */
export const orbitKeys = (opts: {
  target: V3;
  dur: number;
  radius0: number;
  radius1?: number;
  angleDeg0: number;
  angleDeg1: number;
  height0: number;
  height1?: number;
  fov0?: number;
  fov1?: number;
  roll0?: number;
  roll1?: number;
  blur?: number;
}): CamKey[] => {
  const steps = 4;
  const r1 = opts.radius1 ?? opts.radius0;
  const h1 = opts.height1 ?? opts.height0;
  const fov0 = opts.fov0 ?? 48;
  const fov1 = opts.fov1 ?? fov0;
  const out: CamKey[] = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const ang = (lerp(opts.angleDeg0, opts.angleDeg1, u) * Math.PI) / 180;
    const r = lerp(opts.radius0, r1, u);
    const h = lerp(opts.height0, h1, u);
    out.push({
      t: u * opts.dur,
      pos: [opts.target[0] + Math.sin(ang) * r, h, opts.target[2] + Math.cos(ang) * r],
      look: opts.target,
      fov: lerp(fov0, fov1, u),
      roll: lerp(opts.roll0 ?? 0, opts.roll1 ?? 0, u),
      focus: opts.target,
      blur: opts.blur ?? 1.2,
      ease: "linear",
    });
  }
  return out;
};
