// Shot plan for "The Cereal Boxes That Saved Airbnb" — timed to voice.mp3 (13.94 s, 418 f @ 30 fps).
// Phrase times:
//   0.00-0.84  f0-25    "In 2008,"
//   1.38-5.20  f41-155  "three broke founders sold cereal for forty dollars a box to pay rent."
//   5.83-7.24  f174-217 "Investors laughed and passed."
//   7.82-9.84  f234-295 "So they printed limited election boxes,"
//  10.09-10.73 f302-321 "sold out,"
//  11.03-13.56 f330-406 "and raised thirty thousand dollars to save Airbnb."
import { M, camFromKeys, idle, blinkAt, q, clamp, ramp } from './motion.js';

export const FPS = 30, TOTAL = 418;
export const SHOTS = [
  { id: 'hook',   a: 0,   b: 167, light: 'nightDesk' },
  { id: 'doubt',  a: 168, b: 227, light: 'vcOffice' },
  { id: 'idea',   a: 228, b: 289, light: 'morning' },
  { id: 'macro',  a: 290, b: 329, light: 'morning' },
  { id: 'payoff', a: 330, b: 417, light: 'golden' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];

// ---------- dynamic lighting presets ----------
export const LIGHTS = {
  nightDesk: {
    az: 135, el: 38, sky: '#4d6fb8', ground: '#302424', hemi: 0.95, sun: '#9db8ff', sunI: 1.0, deskI: 9.5,
    fog: '#1c2b4f', fogNear: 18, fogFar: 120, skyTop: '#0d1936', skyHor: '#253d70',
    sat: 1.12, gain: '#fff6ea', lift: '#02040a', vig: 0.30, shadowExt: 8,
  },
  morning: {
    az: 145, el: 48, sky: '#d4e6ff', ground: '#a68b6a', hemi: 1.25, sun: '#fff1d6', sunI: 2.35, deskI: 0,
    fog: '#d8e7f5', fogNear: 24, fogFar: 160, skyTop: '#4c94e0', skyHor: '#d2e7fa',
    sat: 1.12, gain: '#ffffff', vig: 0.18, shadowExt: 10,
  },
  vcOffice: {
    az: 160, el: 58, sky: '#dbeeff', ground: '#94a6b8', hemi: 1.35, sun: '#f2f7ff', sunI: 2.0, deskI: 0,
    fog: '#d2e2f0', fogNear: 22, fogFar: 150, skyTop: '#7ea8cc', skyHor: '#dcebf7',
    sat: 1.04, gain: '#f8fbff', vig: 0.20, shadowExt: 10,
  },
  golden: {
    az: 18, el: 12, sky: '#a59ad4', ground: '#785042', hemi: 1.15, sun: '#ffba70', sunI: 2.9, deskI: 0,
    fog: '#f5be8e', fogNear: 55, fogFar: 320, skyTop: '#5659a6', skyHor: '#ffc478',
    sunDisc: '#fff2cf', sunSize: 0.005, sat: 1.24, gain: '#fff4e3', vig: 0.22, shadowExt: 14,
  },
};
export const lightFor = (S) => ({ ...LIGHTS[S.light] });

// ---------- cameras ----------
const CAMS = {
  hook: [
    { f: 0,   pos: [0.05, 1.72, 3.25], look: [0.02, 1.38, -0.75], fov: 46 },
    { f: 90,  pos: [0.04, 1.66, 2.92], look: [0.04, 1.38, -0.75], fov: 44 },
    { f: 167, pos: [0.10, 1.60, 2.65], look: [0.08, 1.38, -0.75], fov: 42 },
  ],
  doubt: [
    { f: 168, pos: [80.0, 1.76, 5.15], look: [80.0, 1.48, -0.2], fov: 48 },
    { f: 227, pos: [79.82, 1.70, 4.60], look: [79.92, 1.50, -0.25], fov: 45 },
  ],
  idea: [
    { f: 228, pos: [40.0, 2.38, 5.1],  look: [40.0, 1.38, -0.6], fov: 48 },
    { f: 289, pos: [40.38, 2.48, 4.62], look: [40.0, 1.42, -0.55], fov: 46, ease: 'smooth' },
  ],
  macro: [
    { f: 290, pos: [40.25, 1.46, 1.98], look: [40.0, 1.20, 0.18], fov: 38 },
    { f: 329, pos: [40.04, 1.36, 1.58], look: [40.0, 1.20, 0.18], fov: 36, roll: -2.0 },
  ],
  payoff: [
    { f: 330, pos: [120.0, 1.75, 4.8],  look: [120.0, 1.9, -1.2], fov: 48 },
    { f: 417, pos: [120.60, 2.40, 6.25], look: [120.0, 2.28, -1.5], fov: 50, roll: 3.5, ease: 'easeOut' },
  ],
};
const KICKS = [{ f: 300, a: 0.048 }, { f: 332, a: 0.032 }];

export const camAt = (f) => {
  const S = shotAt(f);
  const c = camFromKeys(CAMS[S.id], f, { kicks: KICKS });
  // 6-frame flash on time/location cuts
  if (f >= 168 && f < 174) c.flash = (1 - (f - 168) / 6) * 0.55;
  else if (f >= 228 && f < 234) c.flash = (1 - (f - 228) / 6) * 0.55;
  else if (f >= 330 && f < 336) c.flash = (1 - (f - 330) / 6) * 0.60;
  else c.flash = 0;
  c.shadowAt = S.id === 'hook' ? [0, 1.2, -0.6] : S.id === 'doubt' ? [80, 1.2, 0] : S.id === 'idea' || S.id === 'macro' ? [40, 1.2, 0] : [120, 1.5, -1.5];
  return c;
};

// ---------- lens ----------
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => {
  const S = shotAt(f), C = camAt(f);
  if (S.id === 'hook') return { focus: dist(C.pos, [0.0, 1.4, -0.8]), cinf: 7 };
  if (S.id === 'doubt') return { focus: dist(C.pos, [80.0, 1.5, 0.0]), cinf: 6 };
  if (S.id === 'macro') return { focus: dist(C.pos, [40.0, 1.20, 0.18]), cinf: 12 };
  return { focus: 6, cinf: 0 };
};

// ---------- world state ----------
export const worldAt = (f) => {
  const S = shotAt(f);
  return {
    heroBoxRot: S.id === 'macro' ? Math.sin((f - 290) / 40 * Math.PI) * 0.25 : 0,
    heroBoxBounce: S.id === 'macro' && f >= 300 && f < 308 ? -0.04 * Math.sin((f - 300) / 8 * Math.PI) : 0,
    heroBoxScale: S.id === 'macro' ? 1.45 : 0.92,
    barProg: S.id === 'payoff' ? clamp((f - 330) / 42) : 0,
    signScale: S.id === 'payoff' ? M.back(ramp(f, 344, 366)) : 0,
  };
};

// ---------- actors ----------
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });

export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const tint = S.light === 'nightDesk' ? '#d8e4ff' : S.light === 'golden' ? '#ffe6cc' : '#ffffff';
  const idl = (seed) => { const d = idle(f, seed); return { bob: q(d.bob, 3), tilt: q(d.tilt, 1), headTilt: q(d.headTilt, 1) }; };

  if (S.id === 'hook') {
    out.push(R(T, 'founderA', { seed: 3, expr: f > 85 ? 'shock' : 'tired', L: 'cheek', R: 'cheek', blink: blinkAt(f, 3), ...idl(3) }, [-0.52, 0.0, -1.55], { tint }));
  } else if (S.id === 'doubt') {
    out.push(R(T, 'vc', { seed: 21, expr: f < 204 ? 'smug' : 'squint', L: 'belly', R: 'point', facing: -1, tilt: q(Math.sin(f * 0.35) * 3.5, 1), blink: blinkAt(f, 21) }, [80.62, 0.0, -0.82], { tint }));
    out.push(R(T, 'founderA', { seed: 3, expr: 'smug', L: 'cross', R: 'hold', facing: 1, blink: blinkAt(f, 3), ...idl(3) }, [79.28, 0.0, -0.95], { tint }));
  } else if (S.id === 'idea') {
    const hop = (seed) => q(Math.abs(Math.sin((f + seed * 4) * 0.25)) * 0.025, 3);
    out.push(R(T, 'founderA', { seed: 3, expr: 'grin', L: 'up', R: 'hold', blink: blinkAt(f, 3), bob: hop(1) }, [40.0, 0.0, -0.95], { tint }));
    out.push(R(T, 'founderB', { seed: 7, expr: 'smile', L: 'wave', R: 'hip', wv: q(f * 0.3, 1), blink: blinkAt(f, 7), bob: hop(2) }, [39.12, 0.0, -1.35], { tint }));
    out.push(R(T, 'founderC', { seed: 11, expr: 'grin', L: 'hip', R: 'point', blink: blinkAt(f, 11), bob: hop(3) }, [40.92, 0.0, -1.35], { tint }));
  } else if (S.id === 'payoff') {
    const cheer = (seed) => q(Math.abs(Math.sin((f + seed * 5) * 0.38)) * 0.035, 3);
    out.push(R(T, 'founderA', { seed: 3, expr: 'grin', L: 'up', R: 'up', bob: cheer(1) }, [120.0, 0.0, -0.35], { tint }));
    out.push(R(T, 'founderB', { seed: 7, expr: 'grin', L: 'up', R: 'wave', wv: q(f * 0.4, 1), bob: cheer(2) }, [119.05, 0.0, -0.85], { tint }));
    out.push(R(T, 'founderC', { seed: 11, expr: 'grin', L: 'wave', R: 'up', wv: q(f * 0.4 + 1, 1), bob: cheer(3) }, [120.95, 0.0, -0.85], { tint }));
  }
  return out;
};

// ---------- 2D FX ----------
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [];
  if (S.id === 'hook') {
    const drop = q(((f % 36) / 36) * 0.25, 2);
    out.push(FX('sweat', (p) => T.fxSweat(p), [-0.08, 1.98 - drop, -1.45], 0.18));
  }
  if (S.id === 'idea' && f >= 240) {
    const t = q(((f - 240) / 30) % 1, 2);
    out.push(FX('bulb' + t, (p) => T.fxBulb(p, t), [40.0, 2.38, -0.85], 0.46));
  }
  if (S.id === 'macro' && f >= 300) {
    const k = q(clamp((f - 300) / 6), 2);
    out.push(FX('sold' + k, (p) => T.fxStampSold(p, k), [40.0, 0.80, 0.34], 0.38));
    if (f < 320) {
      const d = q((f - 300) / 20, 2);
      out.push(FX('puff' + d, (p) => T.fxDust(p, d, '#fff1d6'), [40.0, 0.76, 0.26], 0.36));
    }
  }
  if (S.id === 'payoff') {
    for (let i = 0; i < 6; i++) {
      const t = ((f * 0.024 + i * 0.17) % 1);
      const bx = 118.4 + i * 0.65 + Math.sin(t * 6.28 + i) * 0.2;
      const by = 4.2 - t * 3.4;
      out.push(FX('bill', (p) => T.fxBill(p), [bx, by, -0.5 + (i % 2) * 0.4], 0.24, { roll: q(t * 3 + i, 1) }));
    }
    const sp = q((f * 0.08) % 1, 2);
    out.push(FX('sp1' + sp, (p) => T.fxSpark(p, sp), [121.3, 3.8, -1.8], 0.45));
    out.push(FX('sp2' + sp, (p) => T.fxSpark(p, (sp + 0.5) % 1), [118.7, 3.5, -1.8], 0.4));
  }
  return out;
};
