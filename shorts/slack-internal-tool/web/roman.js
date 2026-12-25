FACE.snore = { eye: ["dash", "dash"], brow: [0, -1], mouth: "o" };
FACE.stubborn = { eye: ["lid", "lid"], brow: [4, -3], mouth: "frown" };
FACE.squint = { eye: ["slit", "slit"], brow: [3, -2], mouth: "dash" };
FACE.tired = { eye: ["lid", "lid"], brow: [-3, 3], mouth: "wavy" };
FACE.smug = { eye: ["lid", "lid"], brow: [-2, 3], mouth: "grin" };

// ---------------- Modern Startup / Founder Cast (appended to toonbase.js) ----------------
export const OUTFITS = {
  founderA: { tunic: "#2e5e8c", pants: "#2f3848", skin: "#f5c9a0", hair: "#3b2820", hoodie: true, glasses: false },
  founderB: { tunic: "#c44b3b", pants: "#2e3340", skin: "#ecd0b6", hair: "#2a201c", hoodie: false, glasses: true },
  founderC: { tunic: "#3d7a5a", pants: "#33394a", skin: "#c99067", hair: "#1d1714", hoodie: false, beard: "#1d1714" },
  vc: { tunic: "#273043", pants: "#1c2230", skin: "#f6d4b6", hair: "#6b6e78", suit: true, tie: "#c73131", stout: true },
};

export const romanFront = (p, key, opts = {}) => {
  const O = typeof key === "string" ? OUTFITS[key] : key;
  const {
    expr = "neutral", blink = 0, look = 0, facing = 0, seed = 3,
    L = "hang", R = "hang", tilt = 0, headTilt = 0, bob = 0,
    light = rad(-120), step = 0,
  } = opts;
  const lid = lidOf(blink), skin = O.skin ?? SKIN;
  const H = headBlob(seed, 118, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
  const torsoL = O.stout ? 1.14 : 1.08, legsL = 1.38, sole = 975;
  const torsoBot = sole - legsL * HH - bob * HH, chin = torsoBot - torsoL * HH, hc = chin - H.b, hipY = torsoBot - 0.12 * HH;
  const thick = thickAngle(light), ow = 5 * u, cx = 300;
  const legCol = O.pants || "#2f3848", armCol = mix(O.tunic, INK, 0.45);
  p.rot = null;

  // legs
  for (const side of [-1, 1]) {
    const up = Math.max(0, Math.sin(Math.PI * 2 * (step + (side > 0 ? 0.5 : 0)))) * 30 * (step ? 1 : 0);
    const hx = cx + side * 16 * u, fx = cx + side * 22 * u, fy = sole - 4 * u - up;
    p.stroke(curve([hx, hipY], [(hx + fx) / 2 + side * 2 * u, (hipY + fy) / 2], [fx, fy]), 5.8 * u, legCol);
    const shoe = O.suit ? "#1a171c" : "#f0ede6";
    p.stroke([[fx - side * 3 * u, fy], [fx + side * 14 * u, fy + 0.5 * u]], 8 * u + 3, INK);
    p.stroke([[fx - side * 3 * u, fy], [fx + side * 14 * u, fy + 0.5 * u]], 7.5 * u, shoe);
  }

  // upper body
  p.rot = tilt ? [rad(tilt), cx, hipY] : null;
  const T = { a: (0.4 * W) / 1.06 * (O.stout ? 1.12 : 1), b: 0.5 * (torsoBot - (chin - 0.25 * HH)), nTop: 2.2, nBot: 2.6, egg: O.stout ? 0.17 : 0.11, asym: 0.04 * facing, rot: 0, noise: 0.006, seed: seed + 7 };
  const tcx = cx + 3 * u * facing, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const S = (side) => [tcx + side * 0.85 * T.a, chin + 0.12 * HH];
  const arm = (side, pose) => {
    const s = S(side), X = (k) => tcx + side * (T.a * 1.1 + k * u);
    switch (pose) {
      case "point": return { pts: [s, [X(28), s[1] - 0.02 * HH], [X(62), s[1] - 0.1 * HH]], front: false, finger: true };
      case "up": return { pts: [s, [X(14), s[1] - 0.34 * HH], [X(24), s[1] - 0.82 * HH]], front: false };
      case "wave": return { pts: [s, [X(18), s[1] - 0.25 * HH], [X(30 + 10 * Math.sin(opts.wv || 0)), s[1] - 0.68 * HH]], front: false };
      case "hip": return { pts: [s, [X(22), s[1] + 0.3 * HH], [tcx + side * T.a * 0.95, torsoBot - 0.3 * HH]], front: false };
      case "belly": return { pts: [s, [X(8), s[1] + 0.45 * HH], [tcx + side * 0.25 * T.a, torsoBot - 0.35 * HH]], front: true };
      case "cheek": return { pts: [s, [X(16), s[1] + 0.05 * HH], [cx + side * (H.a + 2 * u), hc + 0.22 * H.b]], front: false };
      case "cross": return { pts: [s, [X(2), s[1] + 0.38 * HH], [tcx - side * 0.45 * T.a, s[1] + 0.32 * HH]], front: true };
      case "hold": return { pts: [s, [X(18), s[1] + 0.28 * HH], [X(42), s[1] - 0.04 * HH]], front: true, box: true };
      default: return { pts: [s, [X(4), s[1] + 0.48 * HH], [X(3), chin + 1.04 * HH]], front: false };
    }
  };
  const arms = [arm(-1, L), arm(1, R)];
  const drawArm = (a) => {
    p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 5.2 * u, armCol);
    const [hx, hy] = a.pts[2];
    p.dot(hx, hy, 5.5 * u);
    if (a.finger) {
      const dx = a.pts[2][0] - a.pts[1][0], dy = a.pts[2][1] - a.pts[1][1], l = Math.hypot(dx, dy);
      p.stroke([[hx, hy], [hx + dx / l * 15 * u, hy + dy / l * 15 * u]], 2.6 * u);
    }
    if (a.box) {
      const bw = 26 * u, bh = 36 * u;
      p.poly(rrect(hx - bw / 2, hy - bh + 8 * u, hx + bw / 2, hy + 8 * u, 4 * u), "#1e66b8", 2.8 * u);
      p.ell(hx, hy - bh * 0.48 + 8 * u, 8 * u, 8 * u, "#ffd147", 1.8 * u);
    }
  };

  for (const a of arms) if (!a.front) drawArm(a);
  p.gradFill(tp, O.tunic, mul(O.tunic, SH_CLOTH), light);
  p.clip(tp, () => {
    if (O.suit) {
      p.poly([[tcx - 0.25 * T.a, chin - 0.1 * HH], [tcx + 0.25 * T.a, chin - 0.1 * HH], [tcx, chin + 0.42 * HH]], "#f8f8fc", 1.6 * u);
      p.poly([[tcx - 0.08 * T.a, chin + 0.04 * HH], [tcx + 0.08 * T.a, chin + 0.04 * HH], [tcx + 0.1 * T.a, chin + 0.56 * HH], [tcx, chin + 0.72 * HH], [tcx - 0.1 * T.a, chin + 0.56 * HH]], O.tie || "#c73131", 1.6 * u);
    } else if (O.hoodie) {
      p.poly(rrect(tcx - 0.5 * T.a, torsoBot - 0.42 * HH, tcx + 0.5 * T.a, torsoBot - 0.14 * HH, 12 * u), mul(O.tunic, [0.85, 0.85, 0.9]), 1.8 * u);
      for (const s of [-1, 1]) p.stroke([[tcx + s * 10 * u, chin + 0.02 * HH], [tcx + s * 12 * u, chin + 0.34 * HH]], 2.2 * u, "#f1f2f6");
    } else {
      p.stroke([[tcx - 0.24 * T.a, chin + 0.02 * HH], [tcx, chin + 0.14 * HH], [tcx + 0.24 * T.a, chin + 0.02 * HH]], 2.2 * u);
    }
  });
  p.inkRing(tp, ow, thick);
  for (const a of arms) if (a.front) drawArm(a);

  // head
  const [cpx, cpy] = rotAbout([cx, chin], rad(tilt), [cx, hipY]);
  const Ah = tilt + headTilt;
  p.rot = Ah ? [rad(Ah), cx, chin, cpx - cx, cpy - chin] : null;
  const hp = blobPts(cx, hc, H);
  if (O.hair) { const hb = blobPts(cx, hc - 0.04 * HH, { ...H, a: H.a * 1.04, b: H.b * 1.05 }); p.poly(hb, O.hair, 0); }
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
  p.inkRing(hp, ow, thick);
  if (O.hair) hatOn(p, { hat: "hair", hair: O.hair, jacket: O.tunic }, hp, H, cx, hc, light, seed, facing, false);
  if (O.beard) {
    const bd = blobPts(cx + 5 * u * facing, hc + 0.62 * H.b, { a: 0.56 * H.a, b: 0.48 * H.b, nTop: 2.2, nBot: 1.8, egg: -0.25, asym: 0, rot: 0, noise: 0.015, seed: seed + 4 });
    p.shadedFill(bd, O.beard, mul(O.beard, [0.85, 0.85, 0.92]), light, 0.5 * H.a, 0.3);
    p.inkRing(bd, ow * 0.7, thick);
  }
  faceFront(p, cx, hc, W, expr, facing, look, lid, false, skin, O.beard ? O.beard : null, !!O.stout);
  if (O.glasses) {
    const gx = cx + 7 * u * facing, gy = hc - 4 * u;
    for (const s of [-1, 1]) p.ell(gx + s * 16 * u, gy, 13 * u, 11 * u, null, 2.8 * u);
    p.stroke([[gx - 3 * u, gy], [gx + 3 * u, gy]], 2.6 * u);
  }
  p.rot = null;
};

export const fxBulb = (p, t = 0) => {
  const g = p.g; g.save(); g.translate(300, 480);
  const s = 0.9 + 0.12 * Math.sin(t * Math.PI * 2); g.scale(s, s);
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2 + t * 0.8;
    p.stroke([[Math.cos(a) * 140, Math.sin(a) * 140], [Math.cos(a) * 205, Math.sin(a) * 205]], 18, "#ffe259");
    p.stroke([[Math.cos(a) * 140, Math.sin(a) * 140], [Math.cos(a) * 205, Math.sin(a) * 205]], 8, "#241726");
  }
  p.ell(0, -10, 95, 105, "#ffe46b", 16);
  p.poly(rrect(-46, 80, 46, 140, 14), "#9aa4b2", 14);
  g.restore();
};

export const fxSweat = (p) => {
  p.poly([[300, 360], [360, 520], [300, 590], [240, 520]], "#7fd4ff", 14);
  p.ell(286, 510, 14, 24, "#ffffff", 0);
};

export const fxStampSold = (p, k = 1) => {
  const g = p.g; g.save(); g.translate(300, 500); g.rotate(-0.18);
  const s = 1 + (1 - Math.min(1, k)) * 1.4; g.scale(s, s);
  p.poly(rrect(-230, -90, 230, 90, 18), "rgba(255,255,255,0.92)", 18);
  g.strokeStyle = "#d9272e"; g.lineWidth = 18; g.strokeRect(-210, -72, 420, 144);
  g.fillStyle = "#d9272e"; g.font = "900 84px Arial Black, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("SOLD OUT", 0, 4);
  g.restore();
};

export const fxBill = (p) => {
  p.poly(rrect(160, 430, 440, 570, 14), "#5fbf6a", 14);
  p.ell(300, 500, 42, 42, "#9be39f", 8);
  const g = p.g; g.fillStyle = "#1c4a24"; g.font = "900 62px Arial Black, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("$", 300, 504);
};

export const fxSpark = (p, t = 0) => {
  const r = 130 + 50 * Math.sin(t * 6.28);
  p.poly([[300, 500 - r], [335, 465], [300 + r, 500], [335, 535], [300, 500 + r], [265, 535], [300 - r, 500], [265, 465]], "#ffe76b", 12);
};

export const fxDust = (p, k, col = "#e8dcc4") => {
  const g = p.g; g.save(); g.globalAlpha = Math.max(0, 1 - k * k);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, r = 90 + 150 * k; p.ell(300 + Math.cos(a) * r, 520 + Math.sin(a) * r * 0.6, 120 + 60 * k, 100 + 50 * k, col, 12); }
  p.ell(300, 520, 170 + 110 * k, 140 + 80 * k, col, 0);
  g.restore();
};
