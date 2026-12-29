// Canvas-drawn diegetic screens for the Sony PlayStation / Ken Kutaragi dark-toons short.
import React, { useMemo } from "react";
import { canvasTex } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";

type Draw = (g: CanvasRenderingContext2D, w: number, h: number) => void;

const drawFamicomTV: Draw = (g, W, H) => {
  g.fillStyle = "#5c94fc"; g.fillRect(0, 0, W, H);
  // simple original retro pixel blocks & ground
  g.fillStyle = "#c84c0c"; g.fillRect(0, H * 0.8, W, H * 0.2);
  g.fillStyle = "#3ca832"; g.fillRect(W * 0.65, H * 0.56, W * 0.14, H * 0.24);
  g.fillStyle = "#f8d878"; g.fillRect(W * 0.2, H * 0.45, 48, 48); g.fillRect(W * 0.3, H * 0.45, 48, 48);
  g.fillStyle = "#e60012"; g.fillRect(W * 0.46, H * 0.64, 44, 62);
  g.fillStyle = "#ffffff"; g.font = `900 ${W * 0.068}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("8-BIT GAME", W / 2, H * 0.18);
  g.fillStyle = "#ffe047"; g.font = `900 ${W * 0.052}px Arial Black, Arial, sans-serif`;
  g.fillText("BEEP... BOOP... ♪", W / 2, H * 0.3);
};

const drawSPC700: Draw = (g, W, H) => {
  g.fillStyle = "#081c24"; g.fillRect(0, 0, W, H);
  // grid lines
  g.strokeStyle = "#124252"; g.lineWidth = 2;
  for (let x = 0; x < W; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  for (let y = 0; y < H; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  // chip block
  g.fillStyle = "#16202a"; g.fillRect(W * 0.24, H * 0.26, W * 0.52, H * 0.36);
  g.strokeStyle = "#36f5c9"; g.lineWidth = 6; g.strokeRect(W * 0.24, H * 0.26, W * 0.52, H * 0.36);
  g.fillStyle = "#c8fff2"; g.font = `900 ${W * 0.095}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("SPC700", W / 2, H * 0.48);
  g.fillStyle = "#ffe047"; g.font = `800 ${W * 0.044}px Arial, sans-serif`;
  g.fillText("SECRET AUDIO CHIP · 1988", W / 2, H * 0.16);
  // synth waveform
  g.strokeStyle = "#36f5c9"; g.lineWidth = 7; g.beginPath();
  for (let x = 40; x < W - 40; x += 6) {
    const y = H * 0.8 + Math.sin(x * 0.065) * 28 * Math.sin((x / W) * Math.PI);
    if (x === 40) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.stroke();
  g.fillStyle = "#ffffff"; g.font = `800 ${W * 0.036}px Arial, sans-serif`;
  g.fillText("FOR SUPER NINTENDO", W / 2, H * 0.94);
};

const drawFiredClean: Draw = (g, W, H) => {
  g.fillStyle = "#f7f2e8"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#222630"; g.lineWidth = 10; g.strokeRect(8, 8, W - 16, H - 16);
  g.fillStyle = "#222630"; g.font = `900 ${W * 0.078}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("SONY HQ · MEMO", W / 2, H * 0.24);
  g.fillStyle = "#b81f24"; g.font = `800 ${W * 0.056}px Arial, sans-serif`;
  g.fillText("SECRET RIVAL PROJECT", W / 2, H * 0.46);
  g.fillStyle = "#485266"; g.font = `700 ${W * 0.044}px Arial, sans-serif`;
  g.fillText("ENGINEER: KEN KUTARAGI", W / 2, H * 0.62);
  g.fillText("STATUS: EXECS FURIOUS!", W / 2, H * 0.78);
};

const drawFiredStamp: Draw = (g, W, H) => {
  drawFiredClean(g, W, H);
  g.save(); g.translate(W / 2, H * 0.52); g.rotate(-0.16);
  g.fillStyle = "rgba(255,240,240,0.92)"; g.fillRect(-W * 0.34, -H * 0.16, W * 0.68, H * 0.32);
  g.strokeStyle = "#d41e2a"; g.lineWidth = 14; g.strokeRect(-W * 0.34, -H * 0.16, W * 0.68, H * 0.32);
  g.fillStyle = "#d41e2a"; g.font = `900 ${W * 0.115}px Arial Black, Arial, sans-serif`; g.fillText("FIRE HIM!", 0, H * 0.068);
  g.restore();
};

const drawCESShock: Draw = (g, W, H) => {
  g.fillStyle = "#2b0d14"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#ff3b4a"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#ffe047"; g.font = `900 ${W * 0.066}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("CES · JUNE 1991", W / 2, H * 0.24);
  g.fillStyle = "#ff4b5c"; g.font = `900 ${W * 0.1}px Arial Black, Arial, sans-serif`;
  g.fillText("CANCELLED!", W / 2, H * 0.52);
  g.fillStyle = "#ffffff"; g.font = `700 ${W * 0.048}px Arial, sans-serif`;
  g.fillText("NINTENDO PICKED PHILIPS", W / 2, H * 0.74);
  g.fillStyle = "#ff9ea6"; g.font = `700 ${W * 0.036}px Arial, sans-serif`;
  g.fillText("SONY CD DEAL DROPPED", W / 2, H * 0.87);
};

const drawGreenLight: Draw = (g, W, H) => {
  g.fillStyle = "#08291d"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#48f09c"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#48f09c"; g.font = `900 ${W * 0.1}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("GREEN LIGHT", W / 2, H * 0.44);
  g.fillStyle = "#ffffff"; g.font = `800 ${W * 0.052}px Arial, sans-serif`;
  g.fillText("BUILD OUR OWN CONSOLE", W / 2, H * 0.65);
  g.fillStyle = "#ffe047"; g.font = `700 ${W * 0.04}px Arial, sans-serif`;
  g.fillText("BACKED BY NORIO OHGA", W / 2, H * 0.82);
};

const drawPSSales: Draw = (g, W, H) => {
  g.fillStyle = "#091b3f"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#3ba4ff"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#b8dcff"; g.font = `800 ${W * 0.048}px Arial, sans-serif`; g.textAlign = "center";
  g.fillText("PLAYSTATION · DEC 1994", W / 2, H * 0.24);
  g.fillStyle = "#ffe047"; g.font = `900 ${W * 0.135}px Arial Black, Arial, sans-serif`;
  g.fillText("100M+", W / 2, H * 0.57);
  g.fillStyle = "#ffffff"; g.font = `800 ${W * 0.052}px Arial, sans-serif`;
  g.fillText("UNITS SOLD WORLDWIDE", W / 2, H * 0.76);
  g.fillStyle = "#75f5a0"; g.font = `700 ${W * 0.034}px Arial, sans-serif`;
  g.fillText("FIRST CONSOLE IN HISTORY", W / 2, H * 0.88);
};

const PS_SCREENS = {
  famicom_tv: { w: 640, h: 400, draw: drawFamicomTV },
  spc700_spec: { w: 640, h: 400, draw: drawSPC700 },
  fired_clean: { w: 640, h: 400, draw: drawFiredClean },
  fired_stamp: { w: 640, h: 400, draw: drawFiredStamp },
  ces_shock: { w: 640, h: 400, draw: drawCESShock },
  green_light: { w: 640, h: 400, draw: drawGreenLight },
  ps_sales: { w: 640, h: 400, draw: drawPSSales },
} as const;
export type PSScreenKind = keyof typeof PS_SCREENS;

export const PSScreen: React.FC<{ kind: PSScreenKind; p: V3; w: number; h: number; r?: V3 }> = ({ kind, p, w, h, r }) => {
  const spec = PS_SCREENS[kind];
  const tex = useMemo(() => canvasTex(`psscreen-${kind}`, spec.w, spec.h, spec.draw), [kind, spec]);
  return (
    <mesh position={p} rotation={r}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} fog={false} />
    </mesh>
  );
};
