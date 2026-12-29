// Canvas-drawn diegetic screens for the Jan Koum / WhatsApp short.
import React, { useMemo } from "react";
import { canvasTex } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";

type Draw = (g: CanvasRenderingContext2D, w: number, h: number) => void;

const drawFoodStamps: Draw = (g, W, H) => {
  g.fillStyle = "#f4efe4"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#3a3228"; g.lineWidth = 10; g.strokeRect(8, 8, W - 16, H - 16);
  g.fillStyle = "#2b3242"; g.font = `900 ${W * 0.068}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("MOUNTAIN VIEW, CA", W / 2, H * 0.24);
  g.fillStyle = "#b81d24"; g.font = `900 ${W * 0.088}px Arial Black, Arial, sans-serif`;
  g.fillText("FOOD STAMPS", W / 2, H * 0.5);
  g.fillStyle = "#485266"; g.font = `700 ${W * 0.044}px Arial, sans-serif`;
  g.fillText("BENEFITS OFFICE LINE · 1992", W / 2, H * 0.68);
  g.fillStyle = "#1f9d55"; g.font = `800 ${W * 0.04}px Arial, sans-serif`;
  g.fillText("SWEEPING FLOORS TO GET BY", W / 2, H * 0.84);
};

const drawNoAds: Draw = (g, W, H) => {
  g.fillStyle = "#0a2b1c"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#25d366"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#25d366"; g.font = `900 ${W * 0.08}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("WHATSAPP · 2009", W / 2, H * 0.24);
  g.fillStyle = "#ffffff"; g.font = `900 ${W * 0.066}px Arial Black, Arial, sans-serif`;
  g.fillText("NO ADS!", W / 2, H * 0.48);
  g.fillText("NO GAMES!", W / 2, H * 0.65);
  g.fillStyle = "#ffe047"; g.font = `900 ${W * 0.058}px Arial Black, Arial, sans-serif`;
  g.fillText("NO GIMMICKS!", W / 2, H * 0.82);
};

const drawDeal19B: Draw = (g, W, H) => {
  g.fillStyle = "#0d1f3c"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#25d366"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#b8dcff"; g.font = `800 ${W * 0.052}px Arial, sans-serif`; g.textAlign = "center";
  g.fillText("FACEBOOK ACQUIRES · FEB 2014", W / 2, H * 0.24);
  g.fillStyle = "#75f5a0"; g.font = `900 ${W * 0.145}px Arial Black, Arial, sans-serif`;
  g.fillText("$19B", W / 2, H * 0.56);
  g.fillStyle = "#ffffff"; g.font = `800 ${W * 0.048}px Arial, sans-serif`;
  g.fillText("CASH + STOCK DEAL", W / 2, H * 0.74);
  g.fillStyle = "#ffe047"; g.font = `700 ${W * 0.036}px Arial, sans-serif`;
  g.fillText("SIGNED AT THE OLD DOOR*", W / 2, H * 0.88);
};

const drawSigned: Draw = (g, W, H) => {
  g.fillStyle = "#f7f3ea"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#1877f2"; g.lineWidth = 10; g.strokeRect(8, 8, W - 16, H - 16);
  g.fillStyle = "#1877f2"; g.font = `900 ${W * 0.064}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("FEB 2014 · CONTRACT", W / 2, H * 0.24);
  g.fillStyle = "#111827"; g.font = `900 ${W * 0.072}px Arial Black, Arial, sans-serif`;
  g.fillText("$19,000,000,000", W / 2, H * 0.48);
  g.save(); g.translate(W / 2, H * 0.72); g.rotate(-0.12);
  g.fillStyle = "rgba(232,255,240,0.92)"; g.fillRect(-W * 0.3, -H * 0.14, W * 0.6, H * 0.28);
  g.strokeStyle = "#1f9d55"; g.lineWidth = 12; g.strokeRect(-W * 0.3, -H * 0.14, W * 0.6, H * 0.28);
  g.fillStyle = "#1f9d55"; g.font = `900 ${W * 0.105}px Arial Black, Arial, sans-serif`; g.fillText("SIGNED!", 0, H * 0.055);
  g.restore();
};

const WA_SCREENS = {
  food_stamps: { w: 640, h: 400, draw: drawFoodStamps },
  no_ads: { w: 640, h: 400, draw: drawNoAds },
  deal_19b: { w: 640, h: 400, draw: drawDeal19B },
  signed: { w: 640, h: 400, draw: drawSigned },
} as const;
export type WAScreenKind = keyof typeof WA_SCREENS;

export const WAScreen: React.FC<{ kind: WAScreenKind; p: V3; w: number; h: number; r?: V3 }> = ({ kind, p, w, h, r }) => {
  const spec = WA_SCREENS[kind];
  const tex = useMemo(() => canvasTex(`wascreen-${kind}`, spec.w, spec.h, spec.draw), [kind, spec]);
  return (
    <mesh position={p} rotation={r}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} fog={false} />
    </mesh>
  );
};
