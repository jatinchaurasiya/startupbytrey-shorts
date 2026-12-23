// Canvas2D painted textures for startup cartoon shorts. Deterministic, flat with dark seams.
import * as THREE from './lib/three.module.js';

export const rng = (seed) => { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
export const tex = (c, rx = 1, ry = 1, clamp = false) => {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
const hsl = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;

export function woodFloor(seed = 1, hue = 28, sat = 38, lig = 48) {
  const [c, g] = cv(512, 512), r = rng(seed), n = 8, w = 512 / n;
  for (let i = 0; i < n; i++) {
    const L = lig - 6 + r() * 12;
    g.fillStyle = hsl(hue + r() * 4 - 2, sat, L); g.fillRect(i * w, 0, w, 512);
    for (let k = 0; k < 12; k++) {
      g.strokeStyle = hsl(hue - 3, sat, L - 10, 0.35); g.lineWidth = 1.5;
      const x = i * w + 4 + r() * (w - 8);
      g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 4, 170, x - 4, 340, x + 2, 512); g.stroke();
    }
    g.fillStyle = 'rgba(28,18,12,.85)'; g.fillRect(i * w, 0, 2.5, 512);
    const cut = 60 + r() * 380; g.fillRect(i * w, cut, w, 2.5);
  }
  return c;
}

export function plaster(seed = 2, hue = 36, sat = 28, lig = 84) {
  const [c, g] = cv(256, 256), r = rng(seed);
  g.fillStyle = hsl(hue, sat, lig); g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 35; i++) {
    g.fillStyle = hsl(hue, sat - 6, lig - 6 + r() * 5, 0.45);
    g.beginPath(); g.ellipse(r() * 256, r() * 256, 12 + r() * 30, 8 + r() * 16, 0, 0, 7); g.fill();
  }
  g.fillStyle = hsl(hue, sat - 8, lig - 18, 0.6); g.fillRect(0, 232, 256, 24);
  return c;
}

export function brickWall(seed = 3, base = [16, 48, 52]) {
  const [c, g] = cv(512, 512), r = rng(seed), bw = 128, bh = 52;
  g.fillStyle = '#3d332c'; g.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 10; row++) for (let col = -1; col < 5; col++) {
    const x = col * bw + (row % 2) * (bw / 2), y = row * bh;
    g.fillStyle = hsl(base[0] + r() * 10 - 5, base[1], base[2] - 8 + r() * 14);
    g.beginPath(); g.roundRect(x + 4, y + 4, bw - 8, bh - 8, 5); g.fill();
    g.fillStyle = 'rgba(255,235,210,.15)'; g.fillRect(x + 8, y + 7, bw - 20, 5);
  }
  return c;
}

export function officeTile(seed = 4) {
  const [c, g] = cv(256, 256);
  g.fillStyle = '#cfdce6'; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = '#97abbc'; g.lineWidth = 4;
  for (let i = 0; i <= 256; i += 64) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke();
    g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke();
  }
  return c;
}

export function cityWindow(seed = 5, night = true) {
  const [c, g] = cv(512, 512), r = rng(seed);
  const gr = g.createLinearGradient(0, 0, 0, 512);
  if (night) { gr.addColorStop(0, '#0f1c3f'); gr.addColorStop(0.65, '#1e3568'); gr.addColorStop(1, '#2b4d82'); }
  else { gr.addColorStop(0, '#4c94e0'); gr.addColorStop(1, '#c6e2f8'); }
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  if (night) {
    g.fillStyle = '#f2f5ff'; g.beginPath(); g.arc(380, 95, 36, 0, 7); g.fill();
    for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(r() * 512, r() * 220, 3, 3); }
  }
  for (let i = 0; i < 9; i++) {
    const x = i * 58 - 10, h = 150 + r() * 220, w = 50 + r() * 24;
    g.fillStyle = night ? '#0e172c' : '#6f8ea8';
    g.fillRect(x, 512 - h, w, h);
    for (let wy = 512 - h + 18; wy < 495; wy += 26) for (let wx = x + 8; wx < x + w - 12; wx += 16) {
      if (r() < (night ? 0.48 : 0.6)) {
        g.fillStyle = night ? (r() < 0.7 ? '#ffd66b' : '#9ad8ff') : '#dbeeff';
        g.fillRect(wx, wy, 9, 14);
      }
    }
  }
  // crisp window mullions
  g.strokeStyle = night ? '#1b202d' : '#f4f6f8'; g.lineWidth = 18;
  g.strokeRect(0, 0, 512, 512);
  g.beginPath(); g.moveTo(256, 0); g.lineTo(256, 512); g.moveTo(0, 260); g.lineTo(512, 260); g.stroke();
  return c;
}

export function screenDebt() {
  const [c, g] = cv(512, 320);
  g.fillStyle = '#181c28'; g.fillRect(0, 0, 512, 320);
  g.fillStyle = '#262d42'; g.fillRect(20, 20, 472, 48);
  g.fillStyle = '#9aa8cc'; g.font = 'bold 26px Arial, sans-serif'; g.textAlign = 'left'; g.fillText('BANK BALANCE', 38, 53);
  g.fillStyle = '#ff4b5c'; g.beginPath(); g.arc(462, 44, 11, 0, 7); g.fill();
  g.fillStyle = '#ff5464'; g.font = '900 84px Arial Black, Arial, sans-serif'; g.textAlign = 'center';
  g.fillText('-$40,000', 256, 175);
  // plunging red chart
  g.strokeStyle = '#ff4b5c'; g.lineWidth = 8; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(56, 206); g.lineTo(156, 214); g.lineTo(240, 232); g.lineTo(335, 250); g.lineTo(448, 266); g.stroke();
  g.fillStyle = '#ffd166'; g.font = 'bold 22px Arial, sans-serif'; g.fillText('RENT DUE: TOMORROW', 256, 300);
  return c;
}

export function cerealBox(variant = 'blue') {
  const [c, g] = cv(512, 720);
  const bg = variant === 'blue' ? '#1e66b8' : '#b8322c';
  const acc = variant === 'blue' ? '#ffd147' : '#ffffff';
  const title = variant === 'blue' ? "HOPE O's" : "CAP'N VOTE";
  const sub = variant === 'blue' ? 'LIMITED EDITION' : '2008 SPECIAL';
  g.fillStyle = bg; g.fillRect(0, 0, 512, 720);
  // sunburst stripes
  g.save(); g.translate(256, 360);
  for (let i = 0; i < 12; i++) {
    g.fillStyle = 'rgba(255,255,255,.10)';
    g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 520, i * Math.PI / 6, i * Math.PI / 6 + 0.22); g.closePath(); g.fill();
  }
  g.restore();
  // border
  g.strokeStyle = acc; g.lineWidth = 18; g.strokeRect(18, 18, 476, 684);
  // top badge
  g.fillStyle = '#ffe05c'; g.beginPath(); g.roundRect(70, 48, 372, 68, 34); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 6; g.stroke();
  g.fillStyle = '#241726'; g.font = '900 30px Arial Black, Arial, sans-serif'; g.textAlign = 'center'; g.fillText(sub, 256, 93);
  // title
  g.lineWidth = 14; g.strokeStyle = '#241726'; g.font = '900 76px Arial Black, Arial, sans-serif';
  g.strokeText(title, 256, 212); g.fillStyle = '#ffffff'; g.fillText(title, 256, 212);
  // cartoon cereal bowl
  g.fillStyle = '#ffffff'; g.strokeStyle = '#241726'; g.lineWidth = 10;
  g.beginPath(); g.arc(256, 395, 130, 0, Math.PI); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#f3d79e'; g.beginPath(); g.ellipse(256, 395, 126, 34, 0, 0, 7); g.fill(); g.stroke();
  for (let i = -3; i <= 3; i++) {
    g.fillStyle = i % 2 ? '#e9a949' : '#d6882c';
    g.beginPath(); g.arc(256 + i * 28, 390 + Math.abs(i) * 3, 18, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#f3d79e'; g.beginPath(); g.arc(256 + i * 28, 390 + Math.abs(i) * 3, 6, 0, 7); g.fill();
  }
  // HUGE price tag
  g.fillStyle = '#ffdf4d'; g.strokeStyle = '#241726'; g.lineWidth = 10;
  g.beginPath(); g.roundRect(110, 560, 292, 108, 22); g.fill(); g.stroke();
  g.fillStyle = '#c4242b'; g.font = '900 78px Arial Black, Arial, sans-serif'; g.fillText('$40', 256, 642);
  return c;
}

export function revenueSign() {
  const [c, g] = cv(640, 220);
  g.fillStyle = '#183a2c'; g.fillRect(0, 0, 640, 220);
  g.strokeStyle = '#ffd15c'; g.lineWidth = 14; g.strokeRect(10, 10, 620, 200);
  g.fillStyle = '#8ef5b0'; g.font = '900 96px Arial Black, Arial, sans-serif'; g.textAlign = 'center';
  g.fillText('$30,000', 320, 122);
  g.fillStyle = '#ffffff'; g.font = 'bold 34px Arial, sans-serif'; g.fillText('SURVIVAL RUNWAY RAISED!', 320, 182);
  return c;
}

export function deniedBoard() {
  const [c, g] = cv(512, 320);
  g.fillStyle = '#f5f2ea'; g.fillRect(0, 0, 512, 320);
  g.strokeStyle = '#241726'; g.lineWidth = 10; g.strokeRect(8, 8, 496, 304);
  g.fillStyle = '#2d3b56'; g.font = '900 44px Arial Black, Arial, sans-serif'; g.textAlign = 'center';
  g.fillText('PITCH DECK', 256, 84);
  g.fillStyle = '#4c5b75'; g.font = 'bold 30px Arial, sans-serif'; g.fillText('AIRBED & BREAKFAST', 256, 134);
  // red tilted stamp
  g.save(); g.translate(256, 225); g.rotate(-0.14);
  g.strokeStyle = '#d42c2c'; g.lineWidth = 12; g.strokeRect(-145, -44, 290, 88);
  g.fillStyle = '#d42c2c'; g.font = '900 58px Arial Black, Arial, sans-serif'; g.fillText('PASS!', 0, 20);
  g.restore();
  return c;
}

export function radial(col = '0,0,0', a = 0.55) {
  const [c, g] = cv(128, 128), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(0.55, `rgba(${col},${a * 0.6})`); gr.addColorStop(1, `rgba(${col},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c;
}
