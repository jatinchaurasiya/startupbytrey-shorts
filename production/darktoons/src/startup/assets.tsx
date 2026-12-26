// Diegetic asset planes for startup films: proper company LOGOS (public/logos/, via tools/fetch_logo.mjs),
// REAL photo backgrounds (public/backgrounds/, via tools/fetch_backgrounds.mjs), and canvas-drawn app/board
// screens (game UI, chat UI, bank screen, shutdown whiteboard, city map) via the kit's canvasTex.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { continueRender, delayRender, staticFile } from "remotion";
import { canvasTex } from "../inkbeat/core/kit";
import type { V3 } from "../inkbeat/types";

// Textures are preloaded BEFORE the canvas mounts (the upstream MapFilm `useSheets` pattern):
// delayRender inside the Canvas races Remotion's frame capture and the photo never lands in stills.
const texStore = new Map<string, THREE.Texture>();
export const usePreloadTextures = (files: string[]): boolean => {
  const [ok, setOk] = useState(() => files.every((f) => texStore.has(f)));
  useEffect(() => {
    if (files.every((f) => texStore.has(f))) return setOk(true);
    const h = delayRender("asset textures");
    Promise.all(
      files
        .filter((f) => !texStore.has(f))
        .map(
          (f) =>
            new Promise<void>((res) =>
              new THREE.TextureLoader().load(
                staticFile(f),
                (t) => {
                  t.colorSpace = THREE.SRGBColorSpace;
                  t.anisotropy = 8;
                  texStore.set(f, t);
                  res();
                },
                undefined,
                () => res(),
              ),
            ),
        ),
    ).then(() => {
      setOk(true);
      continueRender(h);
    });
  }, []);
  return ok;
};

type Crop = { sx?: number; ox?: number; sy?: number; oy?: number };

/** A real photograph plate (backdrop / window view), optionally cropped and tinted into the mood. */
export const PhotoPlane: React.FC<{ src: string; p: V3; w: number; h: number; r?: V3; tint?: string; crop?: Crop }> = ({ src, p, w, h, r, tint = "#ffffff", crop }) => {
  const tex = texStore.get(src);
  if (tex) {
    // each plate file is used by exactly one plane, so setting the crop here is stable
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(crop?.sx ?? 1, crop?.sy ?? 1);
    tex.offset.set(crop?.ox ?? 0, crop?.oy ?? 0);
    tex.needsUpdate = true;
  }
  if (!tex) return null;
  return (
    <mesh position={p} rotation={r}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} color={tint} fog={false} />
    </mesh>
  );
};

/** A proper company logo on a transparent ground (official glyph from tools/fetch_logo.mjs). */
export const LogoPlane: React.FC<{ src: string; p: V3; w: number; h: number; r?: V3 }> = ({ src, p, w, h, r }) => {
  const tex = texStore.get(src);
  if (!tex) return null;
  return (
    <mesh position={p} rotation={r}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} transparent alphaTest={0.03} toneMapped={false} fog={false} />
    </mesh>
  );
};

// ---------- canvas-drawn diegetic screens ----------
type Draw = (g: CanvasRenderingContext2D, w: number, h: number) => void;

const drawGame: Draw = (g, W, H) => {
  g.fillStyle = "#241536"; g.fillRect(0, 0, W, H);
  const cols = ["#7b4dff", "#2fd6a3", "#ff5c8a", "#ffd166"];
  let s = 21;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 26; i++) { g.fillStyle = cols[i % 4]; g.fillRect(24 + rnd() * (W - 50), 92 + rnd() * 80, 22, 22); }
  g.fillStyle = "#ffffff"; g.font = `900 ${W * 0.125}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("GLITCH", W / 2, H * 0.21);
  g.strokeStyle = "#ff4b5c"; g.lineWidth = 9; g.lineJoin = "round";
  g.beginPath(); g.moveTo(44, H * 0.61); g.lineTo(W * 0.29, H * 0.64); g.lineTo(W * 0.49, H * 0.71); g.lineTo(W * 0.68, H * 0.8); g.lineTo(W - 44, H * 0.87); g.stroke();
  g.fillStyle = "#ff8a94"; g.font = `900 ${W * 0.066}px Arial Black, Arial, sans-serif`; g.fillText("PLAYERS LEAVING!", W / 2, H * 0.97);
};

const drawSlackChat: Draw = (g, W, H) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#4a154b"; g.fillRect(0, 0, W * 0.255, H);
  g.fillStyle = "#ffffff"; g.font = `bold ${W * 0.041}px Arial, sans-serif`; g.textAlign = "left";
  g.fillText("# general", 16, H * 0.16); g.fillText("# team-chat", 16, H * 0.29); g.fillText("# random", 16, H * 0.41);
  g.fillStyle = "#c9a7d8"; g.font = `bold ${W * 0.033}px Arial, sans-serif`; g.fillText("@ava", 16, H * 0.61); g.fillText("@ben", 16, H * 0.73);
  g.fillStyle = "#f3eff5"; g.fillRect(W * 0.255, 0, W * 0.745, H * 0.15);
  g.strokeStyle = "#b9a8c4"; g.lineWidth = 3; g.strokeRect(W * 0.29, H * 0.03, W * 0.59, H * 0.09);
  g.fillStyle = "#7a6a86"; g.font = `bold ${W * 0.037}px Arial, sans-serif`; g.fillText("search everything...", W * 0.315, H * 0.103);
  const bubble = (y: number, col: string, txt: string) => {
    g.fillStyle = col; g.beginPath(); g.roundRect(W * 0.3, y, W * 0.59, H * 0.119, 10); g.fill();
    g.fillStyle = "#26303c"; g.font = `bold ${W * 0.041}px Arial, sans-serif`; g.fillText(txt, W * 0.333, y + H * 0.084);
  };
  bubble(H * 0.206, "#e8f6ec", "chat without email!");
  bubble(H * 0.369, "#eef3ff", "every message saved");
  bubble(H * 0.531, "#fff3e0", "files shared instantly");
  bubble(H * 0.694, "#e8f6ec", "this is the real product");
  g.fillStyle = "#4a154b"; g.beginPath(); g.roundRect(W * 0.3, H * 0.85, W * 0.65, H * 0.106, 9); g.fill();
  g.fillStyle = "#ffffff"; g.font = `bold ${W * 0.037}px Arial, sans-serif`; g.fillText("message #team-chat", W * 0.333, H * 0.925);
};

const drawBank: Draw = (g, W, H) => {
  g.fillStyle = "#181c28"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#262d42"; g.fillRect(20, 20, W - 40, H * 0.15);
  g.fillStyle = "#9aa8cc"; g.font = `bold ${W * 0.051}px Arial, sans-serif`; g.textAlign = "left"; g.fillText("COMPANY BANK", 38, H * 0.122);
  g.fillStyle = "#69e58c"; g.font = `900 ${W * 0.14}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("$5,000,000", W / 2, H * 0.5);
  g.fillStyle = "#ffffff"; g.font = `bold ${W * 0.059}px Arial, sans-serif`; g.fillText("LEFT IN THE BANK", W / 2, H * 0.63);
  g.fillStyle = "#ff5464"; g.font = `900 ${W * 0.086}px Arial Black, Arial, sans-serif`; g.fillText("NO PRODUCT!", W / 2, H * 0.87);
};

const drawShutdown: Draw = (g, W, H) => {
  g.fillStyle = "#f5f2ea"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#241726"; g.lineWidth = 10; g.strokeRect(8, 8, W - 16, H - 16);
  g.fillStyle = "#2d3b56"; g.font = `900 ${W * 0.102}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("GLITCH", W / 2, H * 0.29);
  g.font = `bold ${W * 0.066}px Arial, sans-serif`; g.fillText("SHUT DOWN - 2012", W / 2, H * 0.44);
  g.save(); g.translate(W / 2, H * 0.71); g.rotate(-0.13);
  g.strokeStyle = "#d42c2c"; g.lineWidth = 12; g.strokeRect(-W * 0.31, -H * 0.14, W * 0.62, H * 0.29);
  g.fillStyle = "#d42c2c"; g.font = `900 ${W * 0.121}px Arial Black, Arial, sans-serif`; g.fillText("CLOSED", 0, H * 0.07);
  g.restore();
};

const drawCityMap: Draw = (g, W, H) => {
  g.fillStyle = "#f7ecd2"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#241726"; g.lineWidth = 10; g.strokeRect(8, 8, W - 16, H - 16);
  g.fillStyle = "#2d3b56"; g.font = `900 ${W * 0.059}px Arial Black, Arial, sans-serif`; g.textAlign = "center";
  g.fillText("ONE TEAM, THREE CITIES", W / 2, H * 0.16);
  const pts: [number, number, string][] = [[W * 0.22, H * 0.38, "VANCOUVER"], [W * 0.5, H * 0.66, "SAN FRANCISCO"], [W * 0.8, H * 0.4, "NEW YORK"]];
  g.strokeStyle = "#c44b3b"; g.lineWidth = 6; g.setLineDash([12, 8]);
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); g.lineTo(pts[1][0], pts[1][1]); g.lineTo(pts[2][0], pts[2][1]); g.stroke(); g.setLineDash([]);
  for (const [x, y, label] of pts) {
    g.fillStyle = "#2fd6a3"; g.beginPath(); g.arc(x, y, 15, 0, 7); g.fill();
    g.strokeStyle = "#241726"; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 15, 0, 7); g.stroke();
    g.fillStyle = "#241726"; g.font = `900 ${W * 0.037}px Arial Black, Arial, sans-serif`; g.fillText(label, x, y - 28);
  }
};

const SCREENS = {
  game: { w: 512, h: 320, draw: drawGame },
  slackchat: { w: 512, h: 320, draw: drawSlackChat },
  bank: { w: 512, h: 320, draw: drawBank },
  shutdown: { w: 512, h: 320, draw: drawShutdown },
  citymap: { w: 640, h: 340, draw: drawCityMap },
} as const;
export type ScreenKind = keyof typeof SCREENS;

/** A canvas-drawn app screen / board, unlit so its colours stay true in any mood. */
export const Screen: React.FC<{ kind: ScreenKind; p: V3; w: number; h: number; r?: V3 }> = ({ kind, p, w, h, r }) => {
  const spec = SCREENS[kind];
  const tex = useMemo(() => canvasTex(`screen-${kind}`, spec.w, spec.h, spec.draw), [kind, spec]);
  return (
    <mesh position={p} rotation={r}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} fog={false} />
    </mesh>
  );
};
