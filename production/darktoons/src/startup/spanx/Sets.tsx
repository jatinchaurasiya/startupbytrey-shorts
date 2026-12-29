// Sara Blakely / Spanx 3D toon sets (inkbeat kit + real Atlanta & Neiman Marcus photo plates).
import React from "react";
import { boxG, coneG, coreMat, cylG, Label, M, sphG } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";
import { PhotoPlane } from "../assets";
import { SXScreen } from "./screens";
import type { SXScreenKind } from "./screens";

const Trim: React.FC<{ w: number; h: number; c: string }> = ({ w, h, c }) => (
  <>
    <M g={boxG(w + 0.18, 0.13, 0.07)} c={c} p={[0, h / 2 + 0.04, 0.03]} />
    <M g={boxG(w + 0.18, 0.13, 0.07)} c={c} p={[0, -h / 2 - 0.04, 0.03]} />
    <M g={boxG(0.13, h, 0.07)} c={c} p={[-w / 2 - 0.03, 0, 0.03]} />
    <M g={boxG(0.13, h, 0.07)} c={c} p={[w / 2 + 0.03, 0, 0.03]} />
    <M g={boxG(0.07, h, 0.05)} c={c} p={[0, 0, 0.035]} />
    <M g={boxG(w, 0.07, 0.05)} c={c} p={[0, 0, 0.035]} />
  </>
);

const Mon: React.FC<{ p: V3; ry?: number; s?: number; screen: SXScreenKind }> = ({ p, ry = 0, s = 1, screen }) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    <M g={boxG(0.62, 0.06, 0.4)} c="#2b2630" tex="metal" p={[0, 0.03, 0]} />
    <M g={boxG(0.1, 0.28, 0.08)} c="#2b2630" tex="metal" p={[0, 0.17, -0.04]} />
    <M g={boxG(1.02, 0.68, 0.1)} c="#1e1a24" tex="metal" p={[0, 0.56, 0]} />
    <SXScreen kind={screen} p={[0, 0.56, 0.055]} w={0.92} h={0.57} />
  </group>
);

// ---------- Set A: bright day Atlanta apartment (DIY prototype + patent + $5,000) ----------
export const AtlantaAptSet: React.FC<{ screen?: SXScreenKind }> = ({ screen = "patent" }) => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#b88c60" tex="planks" ts={2} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#f4ece2" tex="plaster" p={[0, 3.5, -3.5]} cast={false} />
    <M g={boxG(3.6, 0.04, 2.4)} c="#d95566" tex="fabric" p={[0, 0.02, -0.9]} cast={false} />
    <group position={[1.1, 2.85, -3.32]}>
      <PhotoPlane src="backgrounds/atlanta-skyline.jpg" p={[0, 0, 0]} w={5.2} h={2.6} tint="#fff5e6" crop={{ sy: 0.72, oy: 0.14 }} />
      <Trim w={5.2} h={2.6} c="#593c33" />
    </group>
    {/* Clean typographic SPANX red badge */}
    <group position={[-1.55, 2.75, -3.28]}>
      <M g={boxG(1.9, 0.85, 0.08)} c="#d91e2e" tex="metal" p={[0, 0, 0]} />
      <Label text="SPANX" p={[0, 0, 0.05]} w={1.65} h={0.52} fg="#ffffff" bg="none" font={0.68} />
    </group>
    <M g={boxG(3.4, 0.12, 1.3)} c="#8a5e38" tex="wood" p={[0, 0.86, -0.9]} />
    {[-1.5, 1.5].map((x) => [-1.35, -0.45].map((z) => <M key={`${x}${z}`} g={boxG(0.12, 0.8, 0.12)} c="#3a2c24" tex="wood" p={[x, 0.4, z]} />))}
    <Mon p={[0.35, 0.92, -0.9]} ry={-0.18} s={1.18} screen={screen} />
    {/* Red prototype boxes */}
    {[0, 0.18].map((y, i) => (
      <M key={y} g={boxG(0.45, 0.16, 0.34)} c="#d91e2e" p={[-0.95 + i * 0.03, 1.0 + y, -0.75]} r={[0, 0.18 * (i - 0.5), 0]} />
    ))}
  </group>
);

// ---------- Set B: golden door-to-door fax sales grind ----------
export const FaxSalesSet: React.FC = () => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#966a48" tex="planks" ts={2} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#c8a882" tex="brick" p={[0, 3.5, -3.5]} cast={false} />
    <group position={[0, 3.05, -3.32]}>
      <PhotoPlane src="backgrounds/loft-office.jpg" p={[0, 0, 0]} w={8.0} h={2.35} tint="#ffdf9e" crop={{ sy: 0.78, oy: 0.12 }} />
      <Trim w={8.0} h={2.35} c="#4a2e22" />
    </group>
    <group position={[-0.55, 2.38, -3.28]}>
      <M g={boxG(3.3, 2.15, 0.08)} c="#2b221e" tex="metal" p={[0, 0, -0.02]} />
      <SXScreen kind="fax" p={[0, 0, 0.03]} w={3.1} h={1.94} />
    </group>
    <M g={boxG(3.8, 0.12, 1.3)} c="#7a5233" tex="wood" p={[0, 0.84, -0.2]} />
    {[-1.7, 1.7].map((x) => <M key={x} g={boxG(0.14, 0.78, 1.0)} c="#2b303c" tex="metal" p={[x, 0.39, -0.2]} />)}
    {/* Stacked cardboard shipping boxes */}
    <M g={boxG(0.75, 0.65, 0.75)} c="#b58652" tex="planks" p={[-2.5, 0.325, -1.6]} r={[0, 0.25, 0]} />
    <M g={boxG(0.65, 0.55, 0.65)} c="#c99660" tex="planks" p={[2.4, 0.275, -1.7]} r={[0, -0.3, 0]} />
    <group position={[1.45, 0.9, -0.25]}>
      <M g={cylG(0.14, 0.18, 0.06, 14)} c="#2b303c" tex="metal" p={[0, 0.03, 0]} />
      <M g={cylG(0.03, 0.03, 0.58, 10)} c="#2b303c" tex="metal" p={[0, 0.33, 0]} />
      <M g={coneG(0.24, 0.28, 16)} c="#f2b84b" tex="metal" p={[-0.08, 0.66, 0.05]} r={[0, 0, 0.35]} />
      <mesh geometry={sphG(0.09, 12)} material={coreMat("#ffe59c", 1.4)} position={[-0.13, 0.56, 0.05]} />
    </group>
  </group>
);

// ---------- Set C: cold luxury Neiman Marcus showroom ----------
export const NeimanSet: React.FC = () => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#d6d2cc" tex="stone" ts={1.5} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#eae6e0" tex="plaster" p={[0, 3.5, -3.6]} cast={false} />
    <group position={[3.95, 2.95, -3.42]}>
      <PhotoPlane src="backgrounds/neiman-interior.jpg" p={[0, 0, 0]} w={5.2} h={2.5} tint="#fffaf2" crop={{ sy: 0.72, oy: 0.14 }} />
      <Trim w={5.2} h={2.5} c="#3a322e" />
    </group>
    <group position={[-0.65, 2.45, -3.42]}>
      <M g={boxG(3.3, 2.15, 0.08)} c="#221d24" tex="metal" p={[0, 0, -0.02]} />
      <SXScreen kind="neiman_demo" p={[0, 0, 0.03]} w={3.1} h={1.94} />
    </group>
    <M g={boxG(4.4, 0.14, 1.4)} c="#3a3238" tex="wood" p={[0, 0.78, 0.3]} />
    {[-1.85, 1.85].map((x) => <M key={x} g={boxG(0.24, 0.72, 1.1)} c="#221d24" tex="metal" p={[x, 0.36, 0.3]} />)}
    {[0, 0.2, 0.4].map((y, i) => (
      <M key={y} g={boxG(0.48, 0.18, 0.36)} c="#d91e2e" p={[0.95 + i * 0.02, 0.94 + y, 0.32]} r={[0, -0.1 * i, 0]} />
    ))}
  </group>
);

// ---------- Set D: dramatic crimson/night $1.2B Blackstone stage ----------
export const SpanxStageSet: React.FC<{ barProg?: number; logoSign?: number; valSign?: number }> = ({ barProg = 0, logoSign = 0, valSign = 0 }) => {
  const bars = [
    { x: -1.65, maxH: 0.9, delay: 0, c: "#b51828" },
    { x: 0, maxH: 1.7, delay: 0.14, c: "#d91e2e" },
    { x: 1.65, maxH: 2.55, delay: 0.28, c: "#ffd166" },
  ];
  return (
    <group>
      <M g={boxG(22, 0.14, 18)} c="#241222" tex="stone" ts={2} p={[0, -0.07, 0]} cast={false} />
      <M g={boxG(18, 7, 0.3)} c="#1c0d1c" tex="plaster" p={[0, 3.5, -5.2]} cast={false} />
      <group position={[0, 3.15, -4.98]}>
        <PhotoPlane src="backgrounds/atlanta-skyline.jpg" p={[0, 0, 0]} w={12.0} h={3.7} tint="#ffa0ba" crop={{ sy: 0.72, oy: 0.16 }} />
        <Trim w={12.0} h={3.7} c="#140814" />
      </group>
      {bars.map((b) => {
        const t = Math.min(1, Math.max(0, (barProg - b.delay) / 0.55));
        const e = 1 - Math.pow(1 - t, 3);
        const h = b.maxH * 0.72 * e;
        if (h < 0.1) return null;
        return <M key={b.x} g={boxG(0.85, h, 0.85)} c={b.c} p={[b.x, h / 2, -2.7]} />;
      })}
      <group position={[0, 2.72, -3.5]} scale={Math.max(0.001, logoSign)}>
        <M g={boxG(3.8, 1.08, 0.12)} c="#d91e2e" tex="metal" p={[0, 0, -0.04]} />
        <Label text="SPANX" p={[0, 0, 0.04]} w={3.1} h={0.72} fg="#ffffff" bg="none" font={0.7} />
      </group>
      <group position={[0, 4.18, -3.5]} scale={Math.max(0.001, valSign)}>
        <M g={boxG(3.85, 1.75, 0.14)} c="#140812" tex="metal" p={[0, 0, -0.05]} />
        <SXScreen kind="valuation" p={[0, 0, 0.04]} w={3.6} h={1.56} />
      </group>
      <M g={boxG(3.4, 0.65, 1.1)} c="#2b1222" tex="metal" p={[0, 0.325, -0.9]} />
      <pointLight position={[0, 3.0, 1.2]} color="#ff6c86" intensity={4.0} distance={9} decay={2} />
    </group>
  );
};
