// Canvas-drawn diegetic screens for the Drew Houston / Dropbox fake-demo short.
import React, { useMemo } from "react";
import { canvasTex } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";

type Draw = (g: CanvasRenderingContext2D, w: number, h: number) => void;

const drawWaitlist5K: Draw = (g, W, H) => {
  g.fillStyle = "#0b1930"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#3ba4ff"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#9ecbff"; g.font = `800 ${W * 0.048}px Arial, sans-serif`; g.textAlign = "center";
  g.fillText("BETA WAITLIST · BEFORE", W / 2, H * 0.25);
  g.fillStyle = "#ffffff"; g.font = `900 ${W * 0.16}px Arial Black, Arial, sans-serif`;
  g.fillText("5,000", W / 2, H * 0.58);
  g.fillStyle = "#ffe047"; g.font = `800 ${W * 0.044}px Arial, sans-serif`;
  g.fillText("SIGNUPS SO FAR", W / 2, H * 0.8);
};

const drawWaitlist75K: Draw = (g, W, H) => {
  g.fillStyle = "#061b3a"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#00e5ff"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#ffe047"; g.font = `900 ${W * 0.052}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("OVERNIGHT JUMP · DIGG", W / 2, H * 0.22);
  g.fillStyle = "#75f5a0"; g.font = `900 ${W * 0.165}px Arial Black, Arial, sans-serif`;
  g.fillText("75,000", W / 2, H * 0.56);
  g.fillStyle = "#ffffff"; g.font = `800 ${W * 0.05}px Arial, sans-serif`;
  g.fillText("5,000 → 75,000 (15×!)", W / 2, H * 0.77);
  g.fillStyle = "#9ee8ff"; g.font = `700 ${W * 0.036}px Arial, sans-serif`;
  g.fillText("FROM ONE 3-MIN VIDEO", W / 2, H * 0.9);
};

const drawBuggy: Draw = (g, W, H) => {
  g.fillStyle = "#260b10"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#ff3b4a"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#ff6b72"; g.font = `900 ${W * 0.054}px Courier New, monospace`; g.textAlign = "center";
  g.fillText("ERR_SYNC_CRASH", W / 2, H * 0.26);
  g.save(); g.translate(W / 2, H * 0.54); g.rotate(-0.14);
  g.fillStyle = "rgba(255,240,240,0.92)"; g.fillRect(-W * 0.34, -H * 0.15, W * 0.68, H * 0.3);
  g.strokeStyle = "#d41e2a"; g.lineWidth = 14; g.strokeRect(-W * 0.34, -H * 0.15, W * 0.68, H * 0.3);
  g.fillStyle = "#d41e2a"; g.font = `900 ${W * 0.12}px Arial Black, Arial, sans-serif`; g.fillText("CRASHED!", 0, H * 0.065);
  g.restore();
  g.fillStyle = "#ffe047"; g.font = `800 ${W * 0.04}px Arial, sans-serif`;
  g.fillText("CANNOT SHIP TO PUBLIC YET", W / 2, H * 0.86);
};

const drawDemoRec: Draw = (g, W, H) => {
  g.fillStyle = "#0e1a2e"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#0061ff"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  // REC dot
  g.fillStyle = "#ff3b4a"; g.beginPath(); g.arc(54, 46, 16, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#ffffff"; g.font = `900 ${W * 0.044}px Arial Black, Arial, sans-serif`; g.textAlign = "left";
  g.fillText("REC · 03:00", 84, 58);
  g.textAlign = "center";
  // fake folder drag-drop graphic
  g.fillStyle = "#0061ff"; g.fillRect(W * 0.15, H * 0.3, W * 0.25, H * 0.25);
  g.fillStyle = "#36f5c9"; g.fillRect(W * 0.6, H * 0.3, W * 0.25, H * 0.25);
  g.strokeStyle = "#ffe047"; g.lineWidth = 8; g.beginPath(); g.moveTo(W * 0.42, H * 0.425); g.lineTo(W * 0.58, H * 0.425); g.stroke();
  g.fillStyle = "#ffffff"; g.font = `900 ${W * 0.048}px Arial Black, Arial, sans-serif`;
  g.fillText("SYNCING IN-JOKES ✓", W / 2, H * 0.72);
  g.fillStyle = "#ffe047"; g.font = `700 ${W * 0.036}px Arial, sans-serif`;
  g.fillText("POSTED ON DIGG · 2008", W / 2, H * 0.87);
};

const DB_SCREENS = {
  waitlist_5k: { w: 640, h: 400, draw: drawWaitlist5K },
  waitlist_75k: { w: 640, h: 400, draw: drawWaitlist75K },
  buggy: { w: 640, h: 400, draw: drawBuggy },
  demo_rec: { w: 640, h: 400, draw: drawDemoRec },
} as const;
export type DBScreenKind = keyof typeof DB_SCREENS;

export const DBScreen: React.FC<{ kind: DBScreenKind; p: V3; w: number; h: number; r?: V3 }> = ({ kind, p, w, h, r }) => {
  const spec = DB_SCREENS[kind];
  const tex = useMemo(() => canvasTex(`dbscreen-${kind}`, spec.w, spec.h, spec.draw), [kind, spec]);
  return (
    <mesh position={p} rotation={r}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} fog={false} />
    </mesh>
  );
};
