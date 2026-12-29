// Canvas-drawn diegetic screens for the Tim Berners-Lee / World Wide Web short.
import React, { useMemo } from "react";
import { canvasTex } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";

type Draw = (g: CanvasRenderingContext2D, w: number, h: number) => void;

const drawFirstWeb: Draw = (g, W, H) => {
  g.fillStyle = "#e6e6e6"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#0053a1"; g.fillRect(0, 0, W, H * 0.14);
  g.fillStyle = "#ffffff"; g.font = `700 ${W * 0.036}px Courier New, monospace`; g.textAlign = "left";
  g.fillText("http://info.cern.ch/", 24, H * 0.095);
  g.fillStyle = "#111111"; g.font = `900 ${W * 0.068}px Georgia, serif`;
  g.fillText("World Wide Web", 28, H * 0.3);
  g.font = `600 ${W * 0.036}px Arial, sans-serif`;
  g.fillText("The first website ever built.", 28, H * 0.42);
  g.fillStyle = "#0000ee";
  ["Hypertext Project", "How It Works", "Source Code (Free)"].forEach((s, i) => {
    const y = H * (0.56 + i * 0.11);
    g.fillText(s, 28, y);
    const w = g.measureText(s).width;
    g.strokeStyle = "#0000ee"; g.lineWidth = 2; g.beginPath(); g.moveTo(28, y + 3); g.lineTo(28 + w, y + 3); g.stroke();
  });
  g.fillStyle = "#b81d24"; g.font = `900 ${W * 0.032}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("⚠ DO NOT POWER IT DOWN!!", W / 2, H * 0.93);
};

const drawProposal: Draw = (g, W, H) => {
  g.fillStyle = "#f9f5eb"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#0053a1"; g.lineWidth = 10; g.strokeRect(8, 8, W - 16, H - 16);
  g.fillStyle = "#0053a1"; g.font = `900 ${W * 0.064}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("CERN · MARCH 1989", W / 2, H * 0.24);
  g.fillStyle = "#222630"; g.font = `800 ${W * 0.056}px Arial, sans-serif`;
  g.fillText("INFORMATION MANAGEMENT", W / 2, H * 0.46);
  g.fillStyle = "#5a6475"; g.font = `700 ${W * 0.044}px Arial, sans-serif`;
  g.fillText("PROPOSAL: CONNECT COMPUTERS", W / 2, H * 0.62);
  g.fillStyle = "#008a52"; g.font = `900 ${W * 0.048}px Arial Black, Arial, sans-serif`;
  g.fillText("“VAGUE, BUT EXCITING...”", W / 2, H * 0.82);
};

const drawPatentTrap: Draw = (g, W, H) => {
  g.fillStyle = "#241016"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#ff4b5c"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#ffe047"; g.font = `900 ${W * 0.068}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("OPTION A: PATENT IT", W / 2, H * 0.26);
  g.fillStyle = "#ffffff"; g.font = `800 ${W * 0.052}px Arial, sans-serif`;
  g.fillText("LOCK IT DOWN · ROYALTIES", W / 2, H * 0.52);
  g.fillStyle = "#ff4b5c"; g.font = `900 ${W * 0.08}px Arial Black, Arial, sans-serif`;
  g.fillText("$$$ PER CLICK", W / 2, H * 0.78);
};

const drawPublicDomain: Draw = (g, W, H) => {
  g.fillStyle = "#f7f4ec"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#1f9d55"; g.lineWidth = 10; g.strokeRect(8, 8, W - 16, H - 16);
  g.fillStyle = "#0053a1"; g.font = `900 ${W * 0.062}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("APRIL 30, 1993 · CERN", W / 2, H * 0.22);
  g.fillStyle = "#222630"; g.font = `800 ${W * 0.048}px Arial, sans-serif`;
  g.fillText("WORLD WIDE WEB SOFTWARE", W / 2, H * 0.4);
  g.save(); g.translate(W / 2, H * 0.62); g.rotate(-0.12);
  g.fillStyle = "rgba(240,255,246,0.94)"; g.fillRect(-W * 0.36, -H * 0.16, W * 0.72, H * 0.32);
  g.strokeStyle = "#1f9d55"; g.lineWidth = 14; g.strokeRect(-W * 0.36, -H * 0.16, W * 0.72, H * 0.32);
  g.fillStyle = "#1f9d55"; g.font = `900 ${W * 0.12}px Arial Black, Arial, sans-serif`; g.fillText("FREE!", 0, H * 0.068);
  g.restore();
  g.fillStyle = "#1f9d55"; g.font = `800 ${W * 0.04}px Arial, sans-serif`;
  g.fillText("NO PATENT · NO ROYALTIES", W / 2, H * 0.9);
};

const drawTrillions: Draw = (g, W, H) => {
  g.fillStyle = "#09182e"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#3ba4ff"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#b8dcff"; g.font = `800 ${W * 0.048}px Arial, sans-serif`; g.textAlign = "center";
  g.fillText("GLOBAL WEB ECONOMY", W / 2, H * 0.24);
  g.fillStyle = "#75f5a0"; g.font = `900 ${W * 0.12}px Arial Black, Arial, sans-serif`;
  g.fillText("TRILLIONS", W / 2, H * 0.56);
  g.fillStyle = "#ffe047"; g.font = `800 ${W * 0.046}px Arial, sans-serif`;
  g.fillText("PRICE CHARGED: $0.00", W / 2, H * 0.78);
};

const WEB_SCREENS = {
  first_web: { w: 640, h: 400, draw: drawFirstWeb },
  proposal: { w: 640, h: 400, draw: drawProposal },
  patent_trap: { w: 640, h: 400, draw: drawPatentTrap },
  public_domain: { w: 640, h: 400, draw: drawPublicDomain },
  trillions: { w: 640, h: 400, draw: drawTrillions },
} as const;
export type WebScreenKind = keyof typeof WEB_SCREENS;

export const WebScreen: React.FC<{ kind: WebScreenKind; p: V3; w: number; h: number; r?: V3 }> = ({ kind, p, w, h, r }) => {
  const spec = WEB_SCREENS[kind];
  const tex = useMemo(() => canvasTex(`webscreen-${kind}`, spec.w, spec.h, spec.draw), [kind, spec]);
  return (
    <mesh position={p} rotation={r}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} fog={false} />
    </mesh>
  );
};
