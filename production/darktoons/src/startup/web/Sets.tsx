// Tim Berners-Lee / CERN / World Wide Web 3D toon sets (inkbeat kit + real CERN & NASA Earth plates).
import React from "react";
import { boxG, coneG, coreMat, cylG, Label, M, sphG } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";
import { PhotoPlane } from "../assets";
import { WebScreen } from "./screens";
import type { WebScreenKind } from "./screens";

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

const NeXTBox: React.FC<{ p: V3; ry?: number; s?: number; screen: WebScreenKind }> = ({ p, ry = 0, s = 1, screen }) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    {/* Iconic black magnesium NeXTcube tower beside CRT */}
    <M g={boxG(0.36, 0.36, 0.36)} c="#1c1e26" tex="metal" p={[-0.78, 0.18, -0.05]} />
    <M g={boxG(0.62, 0.06, 0.4)} c="#1c1e26" tex="metal" p={[0, 0.03, 0]} />
    <M g={boxG(1.02, 0.7, 0.42)} c="#202430" tex="metal" p={[0, 0.44, -0.08]} />
    <WebScreen kind={screen} p={[0, 0.46, 0.135]} w={0.88} h={0.55} />
  </group>
);

// ---------- Set A: bright day CERN office (1989 proposal + first website) ----------
export const CERNLabSet: React.FC<{ screen?: WebScreenKind }> = ({ screen = "first_web" }) => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#a89e8e" tex="stone" ts={2} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#ebe6dc" tex="plaster" p={[0, 3.5, -3.5]} cast={false} />
    <group position={[1.15, 2.85, -3.32]}>
      <PhotoPlane src="backgrounds/loft-office.jpg" p={[0, 0, 0]} w={4.8} h={2.5} tint="#eaf4ff" crop={{ sy: 0.78, oy: 0.12 }} />
      <Trim w={4.8} h={2.5} c="#2b3d52" />
    </group>
    <group position={[-1.55, 2.75, -3.28]}>
      <M g={boxG(1.9, 0.9, 0.08)} c="#0053a1" tex="metal" p={[0, 0, 0]} />
      <Label text="CERN" p={[0, 0.12, 0.05]} w={1.55} h={0.44} fg="#ffffff" bg="none" font={0.68} />
      <Label text="GENEVA · 1989" p={[0, -0.26, 0.05]} w={1.6} h={0.22} fg="#cfe4ff" bg="none" font={0.55} />
    </group>
    <M g={boxG(3.5, 0.12, 1.3)} c="#7d644c" tex="wood" p={[0, 0.86, -0.9]} />
    {[-1.55, 1.55].map((x) => [-1.35, -0.45].map((z) => <M key={`${x}${z}`} g={boxG(0.12, 0.8, 0.12)} c="#2b303c" tex="metal" p={[x, 0.4, z]} />))}
    <NeXTBox p={[0.42, 0.92, -0.9]} ry={-0.16} s={1.15} screen={screen} />
  </group>
);

// ---------- Set B: cold decision boardroom (patent trap vs public domain FREE!) ----------
export const CERNBoardroomSet: React.FC<{ screen?: WebScreenKind }> = ({ screen = "public_domain" }) => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#9aa4ae" tex="stone" ts={1.5} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#d4dce3" tex="plaster" p={[0, 3.5, -3.6]} cast={false} />
    <group position={[4.25, 2.95, -3.42]}>
      <PhotoPlane src="backgrounds/boardroom.jpg" p={[0, 0, 0]} w={5.6} h={2.45} tint="#e9f2fa" crop={{ sy: 0.55, oy: 0.45 }} />
      <Trim w={5.6} h={2.45} c="#3c4450" />
    </group>
    <group position={[-0.65, 2.48, -3.42]}>
      <M g={boxG(3.3, 2.15, 0.08)} c="#0053a1" tex="metal" p={[0, 0, -0.02]} />
      <WebScreen kind={screen} p={[0, 0, 0.03]} w={3.1} h={1.94} />
    </group>
    <M g={boxG(4.6, 0.14, 1.5)} c="#4a4f5e" tex="wood" p={[0, 0.78, 0.3]} />
    {[-1.95, 1.95].map((x) => <M key={x} g={boxG(0.24, 0.72, 1.2)} c="#2b303c" tex="metal" p={[x, 0.36, 0.3]} />)}
    <NeXTBox p={[1.08, 0.85, 0.3]} ry={-0.25} s={0.68} screen="first_web" />
  </group>
);

// ---------- Set C: night global-web cosmic stage (NASA Earth at night + WWW lockup) ----------
export const WebGlobeStageSet: React.FC<{ barProg?: number; logoSign?: number; valSign?: number }> = ({ barProg = 0, logoSign = 0, valSign = 0 }) => {
  const bars = [
    { x: -1.65, maxH: 0.95, delay: 0, c: "#0053a1" },
    { x: 0, maxH: 1.75, delay: 0.14, c: "#00c2ff" },
    { x: 1.65, maxH: 2.55, delay: 0.28, c: "#75f5a0" },
  ];
  return (
    <group>
      <M g={boxG(22, 0.14, 18)} c="#10182b" tex="stone" ts={2} p={[0, -0.07, 0]} cast={false} />
      <M g={boxG(18, 7, 0.3)} c="#091224" tex="plaster" p={[0, 3.5, -5.2]} cast={false} />
      <group position={[0, 3.15, -4.98]}>
        <PhotoPlane src="backgrounds/earth-night.jpg" p={[0, 0, 0]} w={12.0} h={3.8} tint="#c4e4ff" crop={{ sy: 0.78, oy: 0.1 }} />
        <Trim w={12.0} h={3.8} c="#0a1224" />
      </group>
      {bars.map((b) => {
        const t = Math.min(1, Math.max(0, (barProg - b.delay) / 0.55));
        const e = 1 - Math.pow(1 - t, 3);
        const h = b.maxH * 0.72 * e;
        if (h < 0.1) return null;
        return <M key={b.x} g={boxG(0.85, h, 0.85)} c={b.c} p={[b.x, h / 2, -2.7]} />;
      })}
      <group position={[0, 2.72, -3.5]} scale={Math.max(0.001, logoSign)}>
        <M g={boxG(4.2, 1.08, 0.12)} c="#0053a1" tex="metal" p={[0, 0, -0.04]} />
        <Label text="WWW · $0" p={[0, 0, 0.04]} w={3.5} h={0.7} fg="#ffffff" bg="none" font={0.62} />
      </group>
      <group position={[0, 4.18, -3.5]} scale={Math.max(0.001, valSign)}>
        <M g={boxG(3.85, 1.75, 0.14)} c="#091426" tex="metal" p={[0, 0, -0.05]} />
        <WebScreen kind="trillions" p={[0, 0, 0.04]} w={3.6} h={1.56} />
      </group>
      <M g={boxG(3.4, 0.65, 1.1)} c="#13223e" tex="metal" p={[0, 0.325, -0.9]} />
      <group position={[1.45, 0.65, -0.95]}>
        <M g={cylG(0.14, 0.18, 0.06, 14)} c="#1c2230" tex="metal" p={[0, 0.03, 0]} />
        <M g={cylG(0.03, 0.03, 0.56, 10)} c="#1c2230" tex="metal" p={[0, 0.32, 0]} />
        <M g={coneG(0.24, 0.28, 16)} c="#3ba4ff" tex="metal" p={[-0.08, 0.64, 0.05]} r={[0, 0, 0.35]} />
        <mesh geometry={sphG(0.09, 12)} material={coreMat("#b8e6ff", 1.5)} position={[-0.13, 0.54, 0.05]} />
      </group>
      <pointLight position={[0, 3.0, 1.2]} color="#7ec8ff" intensity={4.0} distance={9} decay={2} />
    </group>
  );
};
