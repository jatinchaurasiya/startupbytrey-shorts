// Canvas-drawn diegetic screens for the Blockbuster vs Netflix dark-toons short.
import React, { useMemo } from "react";
import { canvasTex } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";

type Draw = (g: CanvasRenderingContext2D, w: number, h: number) => void;

const drawNFEnvelope: Draw = (g, W, H) => {
  g.fillStyle = "#18141a"; g.fillRect(0, 0, W, H);
  // red mailer envelope graphic
  g.fillStyle = "#e50914"; g.fillRect(W * 0.14, H * 0.24, W * 0.72, H * 0.5);
  g.strokeStyle = "#ffffff"; g.lineWidth = 6; g.strokeRect(W * 0.14, H * 0.24, W * 0.72, H * 0.5);
  g.beginPath(); g.moveTo(W * 0.14, H * 0.24); g.lineTo(W * 0.5, H * 0.52); g.lineTo(W * 0.86, H * 0.24); g.stroke();
  g.fillStyle = "#ffffff"; g.font = `900 ${W * 0.088}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("NETFLIX", W / 2, H * 0.66);
  g.fillStyle = "#ffe047"; g.font = `800 ${W * 0.044}px Arial, sans-serif`;
  g.fillText("DVD BY MAIL · 2000", W / 2, H * 0.16);
  g.fillStyle = "#ff6b72"; g.font = `900 ${W * 0.046}px Arial Black, Arial, sans-serif`;
  g.fillText("LOSING CASH FAST!", W / 2, H * 0.9);
};

const drawDealClean: Draw = (g, W, H) => {
  g.fillStyle = "#f7f3ea"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#103a8c"; g.lineWidth = 10; g.strokeRect(8, 8, W - 16, H - 16);
  g.fillStyle = "#103a8c"; g.font = `900 ${W * 0.064}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("DALLAS PITCH · 2000", W / 2, H * 0.22);
  g.fillStyle = "#e50914"; g.font = `900 ${W * 0.115}px Arial Black, Arial, sans-serif`;
  g.fillText("$50 MILLION", W / 2, H * 0.52);
  g.fillStyle = "#263042"; g.font = `800 ${W * 0.048}px Arial, sans-serif`;
  g.fillText("BUY NETFLIX + RUN ONLINE", W / 2, H * 0.72);
  g.fillStyle = "#556075"; g.font = `700 ${W * 0.036}px Arial, sans-serif`;
  g.fillText("OFFER TO BLOCKBUSTER", W / 2, H * 0.86);
};

const drawDealRejected: Draw = (g, W, H) => {
  drawDealClean(g, W, H);
  g.save(); g.translate(W / 2, H * 0.54); g.rotate(-0.16);
  g.fillStyle = "rgba(255,240,240,0.92)"; g.fillRect(-W * 0.35, -H * 0.16, W * 0.7, H * 0.32);
  g.strokeStyle = "#d41e2a"; g.lineWidth = 14; g.strokeRect(-W * 0.35, -H * 0.16, W * 0.7, H * 0.32);
  g.fillStyle = "#d41e2a"; g.font = `900 ${W * 0.115}px Arial Black, Arial, sans-serif`; g.fillText("REJECTED", 0, H * 0.068);
  g.restore();
};

const drawBBStats: Draw = (g, W, H) => {
  g.fillStyle = "#0b245c"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#ffd100"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#ffd100"; g.font = `900 ${W * 0.062}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("BLOCKBUSTER · 2000", W / 2, H * 0.22);
  g.fillStyle = "#ffffff"; g.font = `900 ${W * 0.12}px Arial Black, Arial, sans-serif`;
  g.fillText("~9,000", W / 2, H * 0.49);
  g.fillStyle = "#ffd100"; g.font = `800 ${W * 0.056}px Arial, sans-serif`;
  g.fillText("STORES WORLDWIDE", W / 2, H * 0.62);
  g.fillStyle = "#8ef5b0"; g.font = `900 ${W * 0.072}px Arial Black, Arial, sans-serif`;
  g.fillText("~$6 BILLION REV", W / 2, H * 0.84);
};

const drawBBBankrupt: Draw = (g, W, H) => {
  g.fillStyle = "#141c30"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#ff3b4a"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#ffd100"; g.font = `800 ${W * 0.058}px Arial, sans-serif`; g.textAlign = "center";
  g.fillText("SEPTEMBER 2010", W / 2, H * 0.26);
  g.save(); g.translate(W / 2, H * 0.56); g.rotate(-0.12);
  g.strokeStyle = "#ff3b4a"; g.lineWidth = 14; g.strokeRect(-W * 0.36, -H * 0.16, W * 0.72, H * 0.32);
  g.fillStyle = "#ff4b5c"; g.font = `900 ${W * 0.105}px Arial Black, Arial, sans-serif`; g.fillText("BANKRUPT", 0, H * 0.068);
  g.restore();
  g.fillStyle = "#cfd6e8"; g.font = `700 ${W * 0.04}px Arial, sans-serif`;
  g.fillText("CHAPTER 11 FILING", W / 2, H * 0.88);
};

const drawNFGrowth: Draw = (g, W, H) => {
  g.fillStyle = "#14080a"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#e50914"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#e50914"; g.font = `900 ${W * 0.09}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("NETFLIX WINS", W / 2, H * 0.28);
  g.fillStyle = "#ffffff"; g.font = `800 ${W * 0.048}px Arial, sans-serif`;
  g.fillText("✓ NO LATE FEES", W / 2, H * 0.48);
  g.fillText("✓ SUBSCRIPTIONS", W / 2, H * 0.64);
  g.fillStyle = "#ffe047"; g.font = `900 ${W * 0.058}px Arial Black, Arial, sans-serif`;
  g.fillText("✓ STREAMING ERA", W / 2, H * 0.82);
};

const NF_SCREENS = {
  nf_envelope: { w: 640, h: 400, draw: drawNFEnvelope },
  deal_clean: { w: 640, h: 400, draw: drawDealClean },
  deal_rejected: { w: 640, h: 400, draw: drawDealRejected },
  bb_stats: { w: 640, h: 400, draw: drawBBStats },
  bb_bankrupt: { w: 640, h: 400, draw: drawBBBankrupt },
  nf_growth: { w: 640, h: 400, draw: drawNFGrowth },
} as const;
export type NFScreenKind = keyof typeof NF_SCREENS;

export const NFScreen: React.FC<{ kind: NFScreenKind; p: V3; w: number; h: number; r?: V3 }> = ({ kind, p, w, h, r }) => {
  const spec = NF_SCREENS[kind];
  const tex = useMemo(() => canvasTex(`nfscreen-${kind}`, spec.w, spec.h, spec.draw), [kind, spec]);
  return (
    <mesh position={p} rotation={r}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} fog={false} />
    </mesh>
  );
};
