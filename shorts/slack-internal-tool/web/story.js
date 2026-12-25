// Shot plan for "Side Projects That Outlived The Whole Company" (Slack) — timed to voice.mp3 (60.77 s, 1823 f @ 30 fps).
// Phrase times (f):
//   0-72 title | 90-117 failed game | 132-168 hacked chat | 188-257 five-million chance
//   269-293 In 2012 | 300-347 shut down Glitch | 353-418 confusing game | 439-495 visitors left
//   506-559 investors | 565-633 $5M left | 640-664 no product | 677-726 backed a game | 730-769 not chat
//   780-805 Except one thing | 818-853 building game | 856-921 internal chat | 932-1015 three cities
//   1028-1062 searchable | 1071-1095 shared files | 1107-1155 saved forever | 1167-1233 lived inside
//   1241-1290 dangerous question | 1305-1358 real product? | 1376-1469 released as Slack
//   1482-1639 $1M in 3 days | 1655-1694 Glitch died | 1710-1811 throwaway chat tool became the company
import { M, camFromKeys, idle, blinkAt, q, clamp, ramp } from './motion.js';

export const FPS = 30, TOTAL = 1823;
export const SHOTS = [
  { id: 'hook',     a: 0,    b: 179,  light: 'nightDesk' },
  { id: 'chance',   a: 180,  b: 268,  light: 'morning' },
  { id: 'shutdown', a: 269,  b: 418,  light: 'vcOffice' },
  { id: 'leaving',  a: 419,  b: 505,  light: 'morning' },
  { id: 'money',    a: 506,  b: 664,  light: 'vcOffice' },
  { id: 'backed',   a: 665,  b: 779,  light: 'vcOffice' },
  { id: 'except',   a: 780,  b: 931,  light: 'morning' },
  { id: 'cities',   a: 932,  b: 1027, light: 'morning' },
  { id: 'macro',    a: 1028, b: 1155, light: 'morning' },
  { id: 'lived',    a: 1156, b: 1375, light: 'nightDesk' },
  { id: 'release',  a: 1376, b: 1481, light: 'golden' },
  { id: 'signup',   a: 1482, b: 1654, light: 'golden' },
  { id: 'twist',    a: 1655, b: 1822, light: 'golden' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];

// ---------- dynamic lighting presets (reused from proven test project) ----------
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
// Sets: A night desk x=0 | B morning loft x=40 | C boardroom x=80 | D rooftop x=120
const CAMS = {
  hook: [
    { f: 0,   pos: [0.05, 1.72, 3.25], look: [0.02, 1.38, -0.75], fov: 46 },
    { f: 179, pos: [0.10, 1.60, 2.65], look: [0.08, 1.38, -0.75], fov: 42 },
  ],
  chance: [
    { f: 180, pos: [40.0, 2.30, 5.0],  look: [40.0, 1.38, -0.7], fov: 48 },
    { f: 268, pos: [40.35, 2.42, 4.55], look: [40.05, 1.42, -0.65], fov: 46, ease: 'smooth' },
  ],
  shutdown: [
    { f: 269, pos: [80.0, 1.80, 5.1], look: [80.0, 1.55, -1.2], fov: 48 },
    { f: 418, pos: [79.85, 1.72, 4.55], look: [79.95, 1.60, -1.4], fov: 45 },
  ],
  leaving: [
    { f: 419, pos: [40.0, 2.05, 5.3], look: [40.0, 1.40, -0.9], fov: 48 },
    { f: 505, pos: [39.75, 1.95, 4.8], look: [39.9, 1.42, -0.9], fov: 46 },
  ],
  money: [
    { f: 506, pos: [76.45, 2.00, 4.10], look: [76.45, 2.05, -3.2], fov: 42 },
    { f: 664, pos: [76.45, 1.95, 3.55], look: [76.45, 2.00, -3.2], fov: 40 },
  ],
  backed: [
    { f: 665, pos: [80.15, 1.78, 5.0], look: [80.05, 1.50, -1.0], fov: 48 },
    { f: 779, pos: [79.95, 1.70, 4.45], look: [79.95, 1.52, -1.1], fov: 45 },
  ],
  except: [
    { f: 780, pos: [40.05, 2.05, 4.9], look: [40.02, 1.42, -0.7], fov: 47 },
    { f: 931, pos: [40.30, 2.20, 4.30], look: [40.05, 1.45, -0.6], fov: 44, ease: 'smooth' },
  ],
  cities: [
    { f: 932,  pos: [40.0, 2.45, 6.3], look: [40.0, 1.65, -1.4], fov: 50 },
    { f: 1027, pos: [40.25, 2.55, 5.7], look: [40.05, 1.70, -1.4], fov: 49, ease: 'smooth' },
  ],
  macro: [
    { f: 1028, pos: [40.18, 1.52, 2.15], look: [40.02, 1.32, 0.10], fov: 38 },
    { f: 1155, pos: [40.05, 1.46, 1.70], look: [40.0, 1.30, 0.10], fov: 36, roll: -1.5 },
  ],
  lived: [
    { f: 1156, pos: [0.02, 1.66, 3.05], look: [0.02, 1.40, -0.8], fov: 45 },
    { f: 1375, pos: [0.14, 1.58, 2.55], look: [0.10, 1.40, -0.8], fov: 42 },
  ],
  release: [
    { f: 1376, pos: [120.0, 1.85, 5.4], look: [120.0, 2.05, -1.4], fov: 49 },
    { f: 1481, pos: [120.45, 2.10, 5.9], look: [120.05, 2.15, -1.4], fov: 50, ease: 'easeOut' },
  ],
  signup: [
    { f: 1482, pos: [120.55, 2.20, 6.05], look: [120.05, 2.20, -1.5], fov: 50 },
    { f: 1654, pos: [120.30, 2.05, 5.45], look: [120.0, 2.10, -1.4], fov: 48 },
  ],
  twist: [
    { f: 1655, pos: [120.25, 2.05, 5.60], look: [120.0, 2.20, -1.3], fov: 48, roll: -1.5 },
    { f: 1822, pos: [120.10, 2.00, 5.00], look: [120.0, 2.25, -1.2], fov: 46, roll: -3.0, ease: 'easeOut' },
  ],
};
const KICKS = [{ f: 300, a: 0.048 }, { f: 1502, a: 0.038 }, { f: 1710, a: 0.030 }];
const FLASH_AT = [180, 269, 419, 506, 665, 780, 1156, 1376];

export const camAt = (f) => {
  const S = shotAt(f);
  const c = camFromKeys(CAMS[S.id], f, { kicks: KICKS });
  c.flash = 0;
  for (const fa of FLASH_AT) if (f >= fa && f < fa + 6) c.flash = (1 - (f - fa) / 6) * 0.55;
  c.shadowAt = S.id === 'hook' || S.id === 'lived' ? [0, 1.2, -0.6]
    : S.id === 'money' ? [76.45, 1.6, -1.5]
    : (S.id === 'shutdown' || S.id === 'backed') ? [80, 1.4, -0.8]
    : (S.id === 'release' || S.id === 'signup' || S.id === 'twist') ? [120, 1.8, -1.4]
    : [40, 1.2, -0.3];
  return c;
};

// ---------- lens ----------
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => {
  const S = shotAt(f), C = camAt(f);
  if (S.id === 'hook' || S.id === 'lived') return { focus: dist(C.pos, [0.0, 1.4, -0.8]), cinf: 7 };
  if (S.id === 'macro') return { focus: dist(C.pos, [40.0, 1.32, 0.10]), cinf: 12 };
  if (S.id === 'money') return { focus: dist(C.pos, [76.45, 2.1, -3.4]), cinf: 6 };
  if (S.id === 'shutdown' || S.id === 'backed') return { focus: dist(C.pos, [80.0, 1.5, -0.8]), cinf: 6 };
  return { focus: 6, cinf: 0 };
};

// ---------- world state ----------
export const worldAt = (f) => {
  const S = shotAt(f);
  const heroSlack = ['except', 'cities', 'macro'].includes(S.id);
  return {
    heroSlack,
    showMap: S.id === 'cities',
    laptopSlack: S.id === 'lived',
    heroRot: S.id === 'macro' ? Math.sin((f - 1028) / 127 * Math.PI) * 0.18 : 0,
    heroBounce: S.id === 'macro' && f >= 1040 && f < 1048 ? -0.03 * Math.sin((f - 1040) / 8 * Math.PI) : 0,
    heroScale: S.id === 'macro' ? 1.25 : 0.85,
    barProg: (S.id === 'signup' || S.id === 'twist') ? clamp((f - 1482) / 130) : 0,
    slackSignScale: f >= 1376 ? M.back(ramp(f, 1392, 1416)) : 0,
    millionScale: (S.id === 'signup' || S.id === 'twist') ? M.back(ramp(f, 1502, 1528)) : 0,
  };
};

// ---------- actors ----------
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });

export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const tint = S.light === 'nightDesk' ? '#d8e4ff' : S.light === 'golden' ? '#ffe6cc' : '#ffffff';
  const idl = (seed) => { const d = idle(f, seed); return { bob: q(d.bob, 3), tilt: q(d.tilt, 1), headTilt: q(d.headTilt, 1) }; };
  const hop = (seed) => q(Math.abs(Math.sin((f + seed * 4) * 0.25)) * 0.025, 3);
  const cheer = (seed) => q(Math.abs(Math.sin((f + seed * 5) * 0.38)) * 0.035, 3);

  if (S.id === 'hook') {
    const expr = f < 90 ? 'tired' : f < 132 ? 'shock' : 'grin';
    const pose = f < 132 ? { L: 'cheek', R: 'cheek' } : { L: 'cheek', R: 'point', facing: -1 };
    out.push(R(T, 'founderA', { seed: 3, expr, ...pose, blink: blinkAt(f, 3), ...idl(3) }, [-0.52, 0.0, -1.55], { tint }));
  } else if (S.id === 'chance') {
    out.push(R(T, 'founderA', { seed: 3, expr: 'grin', L: 'up', R: 'point', blink: blinkAt(f, 3), bob: hop(1) }, [40.0, 0.0, -0.95], { tint }));
    out.push(R(T, 'founderB', { seed: 7, expr: 'smile', L: 'wave', R: 'hip', wv: q(f * 0.3, 1), blink: blinkAt(f, 7), bob: hop(2) }, [39.12, 0.0, -1.35], { tint }));
    out.push(R(T, 'founderC', { seed: 11, expr: 'grin', L: 'hip', R: 'up', blink: blinkAt(f, 11), bob: hop(3) }, [40.92, 0.0, -1.35], { tint }));
  } else if (S.id === 'shutdown') {
    out.push(R(T, 'founderA', { seed: 3, expr: f < 353 ? 'tired' : 'shock', L: 'cross', R: 'cross', blink: blinkAt(f, 3), headTilt: q(4 + Math.sin(f * 0.05) * 2, 1) }, [79.28, 0.0, -0.95], { tint }));
    out.push(R(T, 'vc', { seed: 21, expr: 'smug', L: 'belly', R: 'point', facing: -1, tilt: q(Math.sin(f * 0.3) * 3, 1), blink: blinkAt(f, 21) }, [80.62, 0.0, -0.82], { tint }));
  } else if (S.id === 'leaving') {
    out.push(R(T, 'founderA', { seed: 3, expr: 'tired', L: 'cross', R: 'cross', facing: 1, blink: blinkAt(f, 3), headTilt: 6 }, [39.25, 0.0, -1.20], { tint }));
    out.push(R(T, 'founderB', { seed: 7, expr: 'tired', L: 'hang', R: 'cheek', facing: -1, blink: blinkAt(f, 7), headTilt: -5 }, [40.75, 0.0, -1.25], { tint }));
    out.push(R(T, 'founderC', { seed: 11, expr: 'squint', L: 'point', R: 'hip', facing: 1, blink: blinkAt(f, 11) }, [40.0, 0.0, -1.55], { tint }));
  } else if (S.id === 'money') {
    out.push(R(T, 'founderA', { seed: 3, expr: f < 640 ? 'shock' : 'tired', L: 'cheek', R: 'cheek', blink: blinkAt(f, 3), ...idl(3) }, [76.02, 0.0, -1.15], { tint }));
    out.push(R(T, 'vc', { seed: 21, expr: 'smug', L: 'belly', R: 'point', facing: 0, tilt: q(Math.sin(f * 0.3) * 2.5, 1), blink: blinkAt(f, 21) }, [76.85, 0.0, -1.05], { tint }));
  } else if (S.id === 'backed') {
    out.push(R(T, 'founderA', { seed: 3, expr: 'stubborn', L: 'cross', R: 'cross', facing: 1, blink: blinkAt(f, 3), ...idl(3) }, [79.28, 0.0, -0.95], { tint }));
    out.push(R(T, 'vc', { seed: 21, expr: f < 730 ? 'smug' : 'squint', L: 'belly', R: 'point', facing: -1, tilt: q(Math.sin(f * 0.32) * 3.5, 1), blink: blinkAt(f, 21) }, [80.62, 0.0, -0.82], { tint }));
  } else if (S.id === 'except') {
    out.push(R(T, 'founderA', { seed: 3, expr: 'grin', L: 'up', R: 'point', blink: blinkAt(f, 3), bob: hop(1) }, [40.0, 0.0, -1.05], { tint }));
    out.push(R(T, 'founderB', { seed: 7, expr: 'grin', L: 'wave', R: 'hip', wv: q(f * 0.35, 1), blink: blinkAt(f, 7), bob: hop(2) }, [39.08, 0.0, -1.40], { tint }));
    out.push(R(T, 'founderC', { seed: 11, expr: 'smile', L: 'hip', R: 'point', blink: blinkAt(f, 11), bob: hop(3) }, [40.95, 0.0, -1.40], { tint }));
  } else if (S.id === 'cities') {
    out.push(R(T, 'founderA', { seed: 3, expr: 'grin', L: 'up', R: 'point', blink: blinkAt(f, 3), bob: hop(1) }, [38.55, 0.0, -1.30], { tint }));
    out.push(R(T, 'founderB', { seed: 7, expr: 'smile', L: 'point', R: 'wave', wv: q(f * 0.3, 1), blink: blinkAt(f, 7), bob: hop(2) }, [40.0, 0.0, -1.05], { tint }));
    out.push(R(T, 'founderC', { seed: 11, expr: 'grin', L: 'point', R: 'up', blink: blinkAt(f, 11), bob: hop(3) }, [41.45, 0.0, -1.30], { tint }));
  } else if (S.id === 'macro') {
    out.push(R(T, 'founderA', { seed: 3, expr: 'grin', L: 'hip', R: 'point', blink: blinkAt(f, 3), ...idl(3) }, [41.05, 0.0, -1.05], { tint }));
  } else if (S.id === 'lived') {
    const expr = f < 1241 ? 'grin' : f < 1305 ? 'shock' : 'grin';
    const pose = f < 1305 ? { L: 'cheek', R: 'point', facing: -1 } : { L: 'up', R: 'point', facing: -1 };
    out.push(R(T, 'founderA', { seed: 3, expr, ...pose, blink: blinkAt(f, 3), ...idl(3) }, [-0.52, 0.0, -1.55], { tint }));
  } else if (S.id === 'release' || S.id === 'signup') {
    out.push(R(T, 'founderA', { seed: 3, expr: 'grin', L: 'up', R: 'up', bob: cheer(1), blink: blinkAt(f, 3) }, [120.0, 0.0, -0.35], { tint }));
    out.push(R(T, 'founderB', { seed: 7, expr: 'grin', L: 'up', R: 'wave', wv: q(f * 0.4, 1), bob: cheer(2), blink: blinkAt(f, 7) }, [119.05, 0.0, -0.85], { tint }));
    out.push(R(T, 'founderC', { seed: 11, expr: 'grin', L: 'wave', R: 'up', wv: q(f * 0.4 + 1, 1), bob: cheer(3), blink: blinkAt(f, 11) }, [120.95, 0.0, -0.85], { tint }));
  } else if (S.id === 'twist') {
    out.push(R(T, 'founderA', { seed: 3, expr: 'grin', L: 'up', R: 'point', facing: -1, bob: q(Math.abs(Math.sin(f * 0.2)) * 0.02, 3), blink: blinkAt(f, 3) }, [120.0, 0.0, -0.30], { tint }));
    out.push(R(T, 'founderB', { seed: 7, expr: 'smile', L: 'hip', R: 'wave', wv: q(f * 0.25, 1), blink: blinkAt(f, 7), bob: hop(2) }, [119.02, 0.0, -0.80], { tint }));
    out.push(R(T, 'founderC', { seed: 11, expr: 'smile', L: 'wave', R: 'hip', wv: q(f * 0.25 + 1, 1), blink: blinkAt(f, 11), bob: hop(3) }, [120.98, 0.0, -0.80], { tint }));
  }
  return out;
};

// ---------- 2D FX ----------
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [];
  if ((S.id === 'hook' || S.id === 'lived') && f < (S.id === 'hook' ? 120 : 1241)) {
    const drop = q(((f % 36) / 36) * 0.25, 2);
    out.push(FX('sweat', (p) => T.fxSweat(p), [-0.08, 1.98 - drop, -1.45], 0.18));
  }
  if ((S.id === 'except' && f >= 792) || (S.id === 'lived' && f >= 1241 && f < 1305)) {
    const bx = S.id === 'except' ? 40.0 : -0.52;
    const t = q(((f - (S.id === 'except' ? 792 : 1241)) / 30) % 1, 2);
    out.push(FX('bulb' + t, (p) => T.fxBulb(p, t), [bx, 2.38, S.id === 'except' ? -0.95 : -1.45], 0.46));
  }
  if (S.id === 'macro') {
    for (let i = 0; i < 3; i++) {
      const sp = q((f * 0.06 + i * 0.33) % 1, 2);
      out.push(FX('sp' + i + sp, (p) => T.fxSpark(p, sp), [39.55 + i * 0.42, 2.05 + (i % 2) * 0.18, -0.35], 0.32));
    }
  }
  if (S.id === 'shutdown' && f >= 300 && f < 326) {
    const d = q((f - 300) / 26, 2);
    out.push(FX('puff' + d, (p) => T.fxDust(p, d, '#e8dcc4'), [80.0, 1.55, -3.55], 0.5));
  }
  if (S.id === 'signup') {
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
  if (S.id === 'twist') {
    const sp = q((f * 0.05) % 1, 2);
    out.push(FX('spT' + sp, (p) => T.fxSpark(p, sp), [120.9, 3.1, -1.6], 0.4));
  }
  return out;
};
