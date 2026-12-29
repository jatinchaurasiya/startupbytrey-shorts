// Canvas-drawn diegetic screens for the Sara Blakely / Spanx dark-toons short.
import React, { useMemo } from "react";
import { canvasTex } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";

type Draw = (g: CanvasRenderingContext2D, w: number, h: number) => void;

const drawSavings: Draw = (g, W, H) => {
  g.fillStyle = "#1a1020"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#d91e2e"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#ffd166"; g.font = `800 ${W * 0.052}px Arial, sans-serif`; g.textAlign = "center";
  g.fillText("STARTING SAVINGS", W / 2, H * 0.24);
  g.fillStyle = "#75f5a0"; g.font = `900 ${W * 0.16}px Arial Black, Arial, sans-serif`;
  g.fillText("$5,000", W / 2, H * 0.57);
  g.fillStyle = "#ffffff"; g.font = `800 ${W * 0.048}px Arial, sans-serif`;
  g.fillText("ZERO OUTSIDE INVESTORS", W / 2, H * 0.78);
};

const drawFax: Draw = (g, W, H) => {
  g.fillStyle = "#f7f0e2"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#3a2d24"; g.lineWidth = 10; g.strokeRect(8, 8, W - 16, H - 16);
  g.fillStyle = "#3a2d24"; g.font = `900 ${W * 0.072}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("7 YEARS", W / 2, H * 0.3);
  g.fillStyle = "#c43828"; g.font = `800 ${W * 0.056}px Arial, sans-serif`;
  g.fillText("FAX MACHINES", W / 2, H * 0.48);
  g.fillStyle = "#5a4d44"; g.font = `700 ${W * 0.046}px Arial, sans-serif`;
  g.fillText("DOOR-TO-DOOR SALES", W / 2, H * 0.65);
  g.save(); g.translate(W / 2, H * 0.78); g.rotate(-0.08);
  g.fillStyle = "#d91e2e"; g.fillRect(-W * 0.25, -H * 0.08, W * 0.5, H * 0.16);
  g.fillStyle = "#ffffff"; g.font = `900 ${W * 0.048}px Arial Black, Arial, sans-serif`;
  g.fillText("NO! × 1,000", 0, H * 0.025);
  g.restore();
};

const drawPatent: Draw = (g, W, H) => {
  g.fillStyle = "#fcfaf2"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#2b3242"; g.lineWidth = 10; g.strokeRect(8, 8, W - 16, H - 16);
  g.fillStyle = "#1e2738"; g.font = `900 ${W * 0.068}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("DIY PATENT · 2000", W / 2, H * 0.22);
  g.strokeStyle = "#d91e2e"; g.lineWidth = 6;
  g.beginPath(); g.moveTo(W * 0.38, H * 0.34); g.lineTo(W * 0.34, H * 0.7); g.lineTo(W * 0.45, H * 0.7); g.lineTo(W * 0.5, H * 0.48); g.lineTo(W * 0.55, H * 0.7); g.lineTo(W * 0.66, H * 0.7); g.lineTo(W * 0.62, H * 0.34); g.closePath(); g.stroke();
  g.fillStyle = "#d91e2e"; g.font = `900 ${W * 0.044}px Arial Black, Arial, sans-serif`;
  g.fillText("✂ FOOTLESS PROTOTYPE", W / 2, H * 0.88);
};

const drawNeimanDemo: Draw = (g, W, H) => {
  g.fillStyle = "#141824"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#e8b34a"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#ffd166"; g.font = `800 ${W * 0.052}px Arial, sans-serif`; g.textAlign = "center";
  g.fillText("NEIMAN MARCUS", W / 2, H * 0.24);
  g.fillStyle = "#ffffff"; g.font = `800 ${W * 0.058}px Arial, sans-serif`;
  g.fillText("LIVE RESTROOM DEMO", W / 2, H * 0.46);
  g.save(); g.translate(W / 2, H * 0.72); g.rotate(-0.12);
  g.fillStyle = "rgba(255,255,255,0.92)"; g.fillRect(-W * 0.28, -H * 0.14, W * 0.56, H * 0.28);
  g.strokeStyle = "#1f9d55"; g.lineWidth = 12; g.strokeRect(-W * 0.28, -H * 0.14, W * 0.56, H * 0.28);
  g.fillStyle = "#1f9d55"; g.font = `900 ${W * 0.108}px Arial Black, Arial, sans-serif`; g.fillText("YES!!", 0, H * 0.055);
  g.restore();
};

const drawValuation: Draw = (g, W, H) => {
  g.fillStyle = "#1a0a16"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#d91e2e"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#ffd166"; g.font = `800 ${W * 0.048}px Arial, sans-serif`; g.textAlign = "center";
  g.fillText("BLACKSTONE DEAL · 2021", W / 2, H * 0.24);
  g.fillStyle = "#75f5a0"; g.font = `900 ${W * 0.145}px Arial Black, Arial, sans-serif`;
  g.fillText("$1.2B", W / 2, H * 0.56);
  g.fillStyle = "#ffffff"; g.font = `800 ${W * 0.052}px Arial, sans-serif`;
  g.fillText("VALUATION · 21 YRS LATER", W / 2, H * 0.76);
  g.fillStyle = "#ffb8c2"; g.font = `700 ${W * 0.036}px Arial, sans-serif`;
  g.fillText("STARTED WITH $5,000 SAVINGS", W / 2, H * 0.89);
};

const SX_SCREENS = {
  savings: { w: 640, h: 400, draw: drawSavings },
  fax: { w: 640, h: 400, draw: drawFax },
  patent: { w: 640, h: 400, draw: drawPatent },
  neiman_demo: { w: 640, h: 400, draw: drawNeimanDemo },
  valuation: { w: 640, h: 400, draw: drawValuation },
} as const;
export type SXScreenKind = keyof typeof SX_SCREENS;

export const SXScreen: React.FC<{ kind: SXScreenKind; p: V3; w: number; h: number; r?: V3 }> = ({ kind, p, w, h, r }) => {
  const spec = SX_SCREENS[kind];
  const tex = useMemo(() => canvasTex(`sxscreen-${kind}`, spec.w, spec.h, spec.draw), [kind, spec]);
  return (
    <mesh position={p} rotation={r}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} fog={false} />
    </mesh>
  );
};
