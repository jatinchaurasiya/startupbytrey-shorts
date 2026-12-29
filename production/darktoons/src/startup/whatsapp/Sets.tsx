// Jan Koum / WhatsApp 3D toon sets (inkbeat kit + real Menlo Park/SF plates + official WhatsApp & Facebook logos).
import React from "react";
import { boxG, coneG, coreMat, cylG, Label, M, sphG } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";
import { LogoPlane, PhotoPlane } from "../assets";
import { WAScreen } from "./screens";
import type { WAScreenKind } from "./screens";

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

const Mon: React.FC<{ p: V3; ry?: number; s?: number; screen: WAScreenKind }> = ({ p, ry = 0, s = 1, screen }) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    <M g={boxG(0.62, 0.06, 0.4)} c="#202a26" tex="metal" p={[0, 0.03, 0]} />
    <M g={boxG(0.1, 0.28, 0.08)} c="#202a26" tex="metal" p={[0, 0.17, -0.04]} />
    <M g={boxG(1.02, 0.68, 0.1)} c="#18211e" tex="metal" p={[0, 0.56, 0]} />
    <WAScreen kind={screen} p={[0, 0.56, 0.055]} w={0.92} h={0.57} />
  </group>
);

// ---------- Set A: old benefits-office exterior / door (full-circle motif!) ----------
export const BenefitsDoorSet: React.FC<{ signed?: boolean }> = ({ signed = false }) => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#969188" tex="stone" ts={1.5} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#c8bfb2" tex="brick" p={[0, 3.5, -3.4]} cast={false} />
    {/* Symbolic closed door */}
    <group position={[-0.95, 1.55, -3.2]}>
      <M g={boxG(1.55, 3.1, 0.16)} c="#3b332d" tex="wood" p={[0, 0, -0.04]} />
      <M g={boxG(1.32, 2.85, 0.08)} c="#5a493c" tex="wood" p={[0, 0, 0.04]} />
      <M g={sphG(0.08, 12)} c="#d4af37" p={[0.45, -0.1, 0.1]} />
    </group>
    <group position={[0.72, 2.45, -3.18]}>
      <M g={boxG(2.35, 1.56, 0.08)} c="#202630" tex="metal" p={[0, 0, -0.02]} />
      <WAScreen kind={signed ? "signed" : "food_stamps"} p={[0, 0, 0.03]} w={2.18} h={1.38} />
    </group>
    <M g={boxG(3.6, 0.1, 1.1)} c="#5c4f44" tex="wood" p={[0, 0.78, -0.8]} />
    {[-1.55, 1.55].map((x) => <M key={x} g={boxG(0.14, 0.74, 0.9)} c="#2b303c" tex="metal" p={[x, 0.37, -0.8]} />)}
  </group>
);

// ---------- Set B: bright day WhatsApp startup loft (2009 No Ads!) ----------
export const WhatsAppLoftSet: React.FC = () => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#a88058" tex="planks" ts={2} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#ecf3ee" tex="plaster" p={[0, 3.5, -3.5]} cast={false} />
    <group position={[1.15, 2.85, -3.32]}>
      <PhotoPlane src="backgrounds/loft-office.jpg" p={[0, 0, 0]} w={4.8} h={2.5} tint="#e8fff0" crop={{ sy: 0.78, oy: 0.12 }} />
      <Trim w={4.8} h={2.5} c="#1b4d32" />
    </group>
    <group position={[-1.55, 2.75, -3.28]}>
      <M g={boxG(1.55, 1.5, 0.08)} c="#0c2b1d" tex="metal" p={[0, 0, 0]} />
      <LogoPlane src="logos/whatsapp.svg" p={[0, 0.16, 0.05]} w={0.82} h={0.82} />
      <Label text="WhatsApp" p={[0, -0.44, 0.05]} w={1.38} h={0.3} fg="#25d366" bg="none" font={0.54} />
    </group>
    <M g={boxG(3.4, 0.12, 1.3)} c="#8a5e38" tex="wood" p={[0, 0.86, -0.9]} />
    {[-1.5, 1.5].map((x) => [-1.35, -0.45].map((z) => <M key={`${x}${z}`} g={boxG(0.12, 0.8, 0.12)} c="#2b303c" tex="metal" p={[x, 0.4, z]} />))}
    <Mon p={[0.35, 0.92, -0.9]} ry={-0.18} s={1.2} screen="no_ads" />
  </group>
);

// ---------- Set C: night $19B Facebook acquisition stage ----------
export const WhatsAppStageSet: React.FC<{ barProg?: number; logoSign?: number; valSign?: number }> = ({ barProg = 0, logoSign = 0, valSign = 0 }) => {
  const bars = [
    { x: -1.65, maxH: 0.95, delay: 0, c: "#1877f2" },
    { x: 0, maxH: 1.75, delay: 0.14, c: "#25d366" },
    { x: 1.65, maxH: 2.55, delay: 0.28, c: "#ffe047" },
  ];
  return (
    <group>
      <M g={boxG(22, 0.14, 18)} c="#10241c" tex="stone" ts={2} p={[0, -0.07, 0]} cast={false} />
      <M g={boxG(18, 7, 0.3)} c="#0b1c18" tex="plaster" p={[0, 3.5, -5.2]} cast={false} />
      <group position={[0, 3.15, -4.98]}>
        <PhotoPlane src="backgrounds/sf-night.jpg" p={[0, 0, 0]} w={12.0} h={3.7} tint="#a8ffcf" crop={{ sx: 0.85, ox: 0.08 }} />
        <Trim w={12.0} h={3.7} c="#081410" />
      </group>
      {bars.map((b) => {
        const t = Math.min(1, Math.max(0, (barProg - b.delay) / 0.55));
        const e = 1 - Math.pow(1 - t, 3);
        const h = b.maxH * 0.72 * e;
        if (h < 0.1) return null;
        return <M key={b.x} g={boxG(0.85, h, 0.85)} c={b.c} p={[b.x, h / 2, -2.7]} />;
      })}
      <group position={[0, 2.72, -3.5]} scale={Math.max(0.001, logoSign)}>
        <M g={boxG(4.2, 1.12, 0.12)} c="#0a2e1c" tex="metal" p={[0, 0, -0.04]} />
        <LogoPlane src="logos/whatsapp_white.svg" p={[-1.4, 0, 0.04]} w={0.76} h={0.76} />
        <Label text="WhatsApp" p={[0.35, 0, 0.04]} w={2.65} h={0.62} fg="#ffffff" bg="none" font={0.54} />
      </group>
      <group position={[0, 4.18, -3.5]} scale={Math.max(0.001, valSign)}>
        <M g={boxG(3.85, 1.75, 0.14)} c="#091826" tex="metal" p={[0, 0, -0.05]} />
        <WAScreen kind="deal_19b" p={[0, 0, 0.04]} w={3.6} h={1.56} />
      </group>
      <M g={boxG(3.4, 0.65, 1.1)} c="#102b20" tex="metal" p={[0, 0.325, -0.9]} />
      <group position={[1.45, 0.65, -0.95]}>
        <M g={cylG(0.14, 0.18, 0.06, 14)} c="#1c2230" tex="metal" p={[0, 0.03, 0]} />
        <M g={cylG(0.03, 0.03, 0.56, 10)} c="#1c2230" tex="metal" p={[0, 0.32, 0]} />
        <M g={coneG(0.24, 0.28, 16)} c="#25d366" tex="metal" p={[-0.08, 0.64, 0.05]} r={[0, 0, 0.35]} />
        <mesh geometry={sphG(0.09, 12)} material={coreMat("#b8ffd8", 1.5)} position={[-0.13, 0.54, 0.05]} />
      </group>
      <pointLight position={[0, 3.0, 1.2]} color="#75f5a0" intensity={4.0} distance={9} decay={2} />
    </group>
  );
};
