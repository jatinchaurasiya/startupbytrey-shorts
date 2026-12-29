// Canvas-drawn diegetic screens for the Craigslist dark-toons film (unlit so colours stay crisp in every mood).
import React, { useMemo } from "react";
import { canvasTex } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";

type Draw = (g: CanvasRenderingContext2D, w: number, h: number) => void;

const drawCLPlain: Draw = (g, W, H) => {
  g.fillStyle = "#fcfcfc"; g.fillRect(0, 0, W, H);
  // top bar
  g.fillStyle = "#dedede"; g.fillRect(0, 0, W, H * 0.16);
  g.strokeStyle = "#8f8f8f"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, H * 0.16); g.lineTo(W, H * 0.16); g.stroke();
  g.fillStyle = "#551a8b"; g.font = `900 ${W * 0.078}px Georgia, serif`; g.textAlign = "center";
  g.fillText("craigslist", W * 0.5, H * 0.118);

  // left column
  const col = (x: number, head: string, links: string[]) => {
    g.fillStyle = "#dcdcdc"; g.fillRect(x, H * 0.21, W * 0.28, H * 0.095);
    g.fillStyle = "#0000cc"; g.font = `800 ${W * 0.042}px Arial, sans-serif`; g.textAlign = "center";
    g.fillText(head, x + W * 0.14, H * 0.275);
    g.font = `700 ${W * 0.041}px Arial, sans-serif`; g.textAlign = "left";
    links.forEach((lk, i) => {
      const y = H * (0.385 + i * 0.1);
      g.fillStyle = "#0000ee"; g.fillText(lk, x + 8, y);
      const tw = g.measureText(lk).width;
      g.strokeStyle = "#0000ee"; g.lineWidth = 3;
      g.beginPath(); g.moveTo(x + 8, y + 4); g.lineTo(x + 8 + tw, y + 4); g.stroke();
    });
  };
  col(W * 0.04, "community", ["events", "volunteers", "local news", "lost+found", "general"]);
  col(W * 0.36, "housing", ["apartments", "shared", "sublets", "office", "parking"]);
  col(W * 0.68, "jobs", ["software", "design", "sales", "marketing", "retail"]);

  g.fillStyle = "#1b5e2e"; g.font = `800 ${W * 0.036}px Arial, sans-serif`; g.textAlign = "center";
  g.fillText("NO BANNER ADS · PLAIN HTML · 1996", W * 0.5, H * 0.93);
};

const drawRivalFlashy: Draw = (g, W, H) => {
  g.fillStyle = "#19082b"; g.fillRect(0, 0, W, H);
  // garish banner top
  g.fillStyle = "#ff2d75"; g.fillRect(10, 10, W - 20, H * 0.18);
  g.fillStyle = "#ffe600"; g.font = `900 ${W * 0.088}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("FREE!! CLICK NOW!!", W / 2, H * 0.135);

  // chaotic pop-ups stacked everywhere
  const pop = (x: number, y: number, w: number, h: number, bg: string, fg: string, txt: string) => {
    g.fillStyle = bg; g.fillRect(x, y, w, h);
    g.strokeStyle = "#ffffff"; g.lineWidth = 5; g.strokeRect(x, y, w, h);
    g.fillStyle = "#ff1f3a"; g.fillRect(x + w - 34, y + 4, 30, 26);
    g.fillStyle = "#ffffff"; g.font = `900 18px Arial, sans-serif`; g.textAlign = "center"; g.fillText("X", x + w - 19, y + 23);
    g.fillStyle = fg; g.font = `900 ${W * 0.048}px Arial Black, Arial, sans-serif`; g.fillText(txt, x + w / 2, y + h * 0.64);
  };
  pop(W * 0.05, H * 0.24, W * 0.44, H * 0.26, "#00f0ff", "#1a0a30", "WIN $$$!");
  pop(W * 0.42, H * 0.30, W * 0.53, H * 0.28, "#ff9900", "#1c0e00", "BANNER AD");
  pop(W * 0.12, H * 0.52, W * 0.56, H * 0.27, "#a6ff00", "#0f2900", "HOT DEALS!");
  pop(W * 0.48, H * 0.62, W * 0.47, H * 0.26, "#ff3df0", "#ffffff", "POP-UP!");
  g.fillStyle = "#ffffff"; g.font = `900 ${W * 0.042}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("LOADING... 98% CLUTTER", W / 2, H * 0.955);
};

const drawAdOffer: Draw = (g, W, H) => {
  g.fillStyle = "#f7f3ea"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#26222c"; g.lineWidth = 10; g.strokeRect(8, 8, W - 16, H - 16);
  g.fillStyle = "#2b3242"; g.font = `900 ${W * 0.072}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("AD DEAL — 1997", W / 2, H * 0.22);
  g.fillStyle = "#485266"; g.font = `700 ${W * 0.048}px Arial, sans-serif`;
  g.fillText("• Flashy Banner Ads", W / 2, H * 0.4);
  g.fillText("• Pop-Up Sponsors", W / 2, H * 0.52);
  g.fillText("• Paid Redesign", W / 2, H * 0.64);
  g.fillStyle = "#1a5c32"; g.font = `900 ${W * 0.062}px Arial Black, Arial, sans-serif`;
  g.fillText("SIGN HERE: $$$$$$", W / 2, H * 0.82);
  // bold NO stamp
  g.save(); g.translate(W / 2, H * 0.54); g.rotate(-0.18);
  g.fillStyle = "rgba(255,245,245,0.88)"; g.fillRect(-W * 0.24, -H * 0.16, W * 0.48, H * 0.32);
  g.strokeStyle = "#d42c2c"; g.lineWidth = 14; g.strokeRect(-W * 0.24, -H * 0.16, W * 0.48, H * 0.32);
  g.fillStyle = "#d42c2c"; g.font = `900 ${W * 0.16}px Arial Black, Arial, sans-serif`; g.fillText("NO.", 0, H * 0.085);
  g.restore();
};

const drawAdOfferClean: Draw = (g, W, H) => {
  g.fillStyle = "#f7f3ea"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#26222c"; g.lineWidth = 10; g.strokeRect(8, 8, W - 16, H - 16);
  g.fillStyle = "#2b3242"; g.font = `900 ${W * 0.072}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("AD DEAL — 1997", W / 2, H * 0.22);
  g.fillStyle = "#485266"; g.font = `700 ${W * 0.048}px Arial, sans-serif`;
  g.fillText("• Flashy Banner Ads", W / 2, H * 0.4);
  g.fillText("• Pop-Up Sponsors", W / 2, H * 0.52);
  g.fillText("• Paid Redesign", W / 2, H * 0.64);
  g.fillStyle = "#1a5c32"; g.font = `900 ${W * 0.062}px Arial Black, Arial, sans-serif`;
  g.fillText("SIGN HERE: $$$$$$", W / 2, H * 0.82);
};

const drawLeanStats: Draw = (g, W, H) => {
  g.fillStyle = "#141826"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#222940"; g.fillRect(16, 16, W - 32, H * 0.16);
  g.fillStyle = "#b5a0df"; g.font = `800 ${W * 0.048}px Arial, sans-serif`; g.textAlign = "left";
  g.fillText("CRAIGSLIST MODEL", 36, H * 0.125);
  g.fillStyle = "#7cf29f"; g.font = `900 ${W * 0.135}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("~50", W / 2, H * 0.47);
  g.fillStyle = "#f2f4ff"; g.font = `800 ${W * 0.056}px Arial, sans-serif`;
  g.fillText("EMPLOYEES ONLY", W / 2, H * 0.6);
  g.fillStyle = "#ffd166"; g.font = `800 ${W * 0.044}px Arial, sans-serif`;
  g.fillText("FEES: SELECT JOBS & RENTALS", W / 2, H * 0.82);
};

const drawEstRev: Draw = (g, W, H) => {
  g.fillStyle = "#121024"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#8a5cf6"; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = "#cbb8ff"; g.font = `800 ${W * 0.05}px Arial, sans-serif`; g.textAlign = "center";
  g.fillText("EST. 2018 REVENUE", W / 2, H * 0.24);
  g.fillStyle = "#75f5a0"; g.font = `900 ${W * 0.145}px Arial Black, Arial, sans-serif`;
  g.fillText("$1.03B*", W / 2, H * 0.57);
  g.fillStyle = "#ffe28a"; g.font = `700 ${W * 0.036}px Arial, sans-serif`;
  g.fillText("*AIM GROUP ESTIMATE", W / 2, H * 0.74);
  g.fillStyle = "#c9c4d8"; g.font = `600 ${W * 0.029}px Arial, sans-serif`;
  g.fillText("PRIVATE CO. · NEWMARK DISPUTES ESTIMATES", W / 2, H * 0.855);
};

const CL_SCREENS = {
  cl_plain: { w: 640, h: 400, draw: drawCLPlain },
  rival_flashy: { w: 640, h: 400, draw: drawRivalFlashy },
  ad_offer: { w: 640, h: 400, draw: drawAdOffer },
  ad_offer_clean: { w: 640, h: 400, draw: drawAdOfferClean },
  lean_stats: { w: 640, h: 400, draw: drawLeanStats },
  est_rev: { w: 640, h: 400, draw: drawEstRev },
} as const;
export type CLScreenKind = keyof typeof CL_SCREENS;

export const CLScreen: React.FC<{ kind: CLScreenKind; p: V3; w: number; h: number; r?: V3 }> = ({ kind, p, w, h, r }) => {
  const spec = CL_SCREENS[kind];
  const tex = useMemo(() => canvasTex(`clscreen-${kind}`, spec.w, spec.h, spec.draw), [kind, spec]);
  return (
    <mesh position={p} rotation={r}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} fog={false} />
    </mesh>
  );
};
