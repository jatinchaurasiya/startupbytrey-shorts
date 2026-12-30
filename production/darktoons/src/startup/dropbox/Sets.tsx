// Drew Houston / Dropbox 3D toon sets (inkbeat kit + real SF/MIT plates + official Dropbox glyph).
import React from "react";
import { boxG, coneG, coreMat, cylG, Label, M, sphG } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";
import { LogoPlane, PhotoPlane } from "../assets";
import { DBScreen } from "./screens";
import type { DBScreenKind } from "./screens";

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

const Mon: React.FC<{ p: V3; ry?: number; s?: number; screen: DBScreenKind }> = ({ p, ry = 0, s = 1, screen }) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    <M g={boxG(0.62, 0.06, 0.4)} c="#1e283c" tex="metal" p={[0, 0.03, 0]} />
    <M g={boxG(0.1, 0.28, 0.08)} c="#1e283c" tex="metal" p={[0, 0.17, -0.04]} />
    <M g={boxG(1.02, 0.68, 0.1)} c="#141e32" tex="metal" p={[0, 0.56, 0]} />
    <DBScreen kind={screen} p={[0, 0.56, 0.055]} w={0.92} h={0.57} />
  </group>
);

// ---------- Set A: bright day SF startup apartment (screen-recording setup) ----------
export const DropboxAptSet: React.FC<{ screen?: DBScreenKind }> = ({ screen = "demo_rec" }) => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#b08b62" tex="planks" ts={2} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#ecf2fa" tex="plaster" p={[0, 3.5, -3.5]} cast={false} />
    <group position={[1.55, 2.85, -3.32]}>
      <PhotoPlane src="backgrounds/sf-office.jpg" p={[0, 0, 0]} w={3.9} h={2.5} tint="#eef6ff" crop={{ sy: 0.78, oy: 0.12 }} />
      <Trim w={3.9} h={2.5} c="#1a3a6b" />
    </group>
    <group position={[-1.18, 2.78, -3.28]}>
      <M g={boxG(1.42, 1.48, 0.08)} c="#f7f9ff" tex="metal" p={[0, 0, 0]} />
      <LogoPlane src="logos/dropbox.svg" p={[0, 0.16, 0.05]} w={0.78} h={0.68} />
      <Label text="Dropbox" p={[0, -0.44, 0.05]} w={1.28} h={0.3} fg="#0061ff" bg="none" font={0.5} />
    </group>
    <M g={boxG(3.4, 0.12, 1.3)} c="#8a5e38" tex="wood" p={[0, 0.86, -0.9]} />
    {[-1.5, 1.5].map((x) => [-1.35, -0.45].map((z) => <M key={`${x}${z}`} g={boxG(0.12, 0.8, 0.12)} c="#2b303c" tex="metal" p={[x, 0.4, z]} />))}
    <Mon p={[0.16, 0.92, -0.9]} ry={-0.14} s={1.08} screen={screen} />
  </group>
);

// ---------- Set B: cold debug room (buggy prototype crashes) ----------
export const DebugRoomSet: React.FC<{ screen?: DBScreenKind }> = ({ screen = "buggy" }) => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#8a96a6" tex="stone" ts={1.5} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#cfd7e2" tex="plaster" p={[0, 3.5, -3.6]} cast={false} />
    <group position={[4.25, 2.95, -3.42]}>
      <PhotoPlane src="backgrounds/boardroom.jpg" p={[0, 0, 0]} w={5.6} h={2.45} tint="#e9f2fa" crop={{ sy: 0.55, oy: 0.45 }} />
      <Trim w={5.6} h={2.45} c="#3c4450" />
    </group>
    <group position={[-0.65, 2.48, -3.42]}>
      <M g={boxG(3.3, 2.15, 0.08)} c="#1d2432" tex="metal" p={[0, 0, -0.02]} />
      <DBScreen kind={screen} p={[0, 0, 0.03]} w={3.1} h={1.94} />
    </group>
    <M g={boxG(4.6, 0.14, 1.5)} c="#4a4f5e" tex="wood" p={[0, 0.78, 0.3]} />
    {[-1.95, 1.95].map((x) => <M key={x} g={boxG(0.24, 0.72, 1.2)} c="#2b303c" tex="metal" p={[x, 0.36, 0.3]} />)}
    <Mon p={[1.05, 0.85, 0.3]} ry={-0.25} s={0.7} screen="demo_rec" />
  </group>
);

// ---------- Set C: electric Dropbox blue night stage (5,000 → 75,000 overnight!) ----------
export const DropboxStageSet: React.FC<{ barProg?: number; logoSign?: number; valSign?: number; kind?: DBScreenKind }> = ({ barProg = 0, logoSign = 0, valSign = 0, kind = "waitlist_75k" }) => {
  const bars = [
    { x: -1.65, maxH: 0.35, delay: 0, c: "#3ba4ff" },
    { x: 0, maxH: 1.0, delay: 0.12, c: "#0061ff" },
    { x: 1.65, maxH: 2.65, delay: 0.24, c: "#75f5a0" },
  ];
  return (
    <group>
      <M g={boxG(22, 0.14, 18)} c="#0b1a36" tex="stone" ts={2} p={[0, -0.07, 0]} cast={false} />
      <M g={boxG(18, 7, 0.3)} c="#08132b" tex="plaster" p={[0, 3.5, -5.2]} cast={false} />
      <group position={[0, 3.15, -4.98]}>
        <PhotoPlane src="backgrounds/sf-night.jpg" p={[0, 0, 0]} w={12.0} h={3.7} tint="#9ecbff" crop={{ sx: 0.85, ox: 0.08 }} />
        <Trim w={12.0} h={3.7} c="#061024" />
      </group>
      {bars.map((b) => {
        const t = Math.min(1, Math.max(0, (barProg - b.delay) / 0.55));
        const e = 1 - Math.pow(1 - t, 3);
        const h = b.maxH * 0.72 * e;
        if (h < 0.08) return null;
        return <M key={b.x} g={boxG(0.85, h, 0.85)} c={b.c} p={[b.x, h / 2, -2.7]} />;
      })}
      <group position={[0, 2.72, -3.5]} scale={Math.max(0.001, logoSign)}>
        <M g={boxG(4.2, 1.12, 0.12)} c="#0061ff" tex="metal" p={[0, 0, -0.04]} />
        <LogoPlane src="logos/dropbox_white.svg" p={[-1.35, 0, 0.04]} w={0.82} h={0.72} />
        <Label text="Dropbox" p={[0.42, 0, 0.04]} w={2.55} h={0.62} fg="#ffffff" bg="none" font={0.56} />
      </group>
      <group position={[0, 4.18, -3.5]} scale={Math.max(0.001, valSign)}>
        <M g={boxG(3.85, 1.75, 0.14)} c="#061530" tex="metal" p={[0, 0, -0.05]} />
        <DBScreen kind={kind} p={[0, 0, 0.04]} w={3.6} h={1.56} />
      </group>
      <M g={boxG(3.4, 0.65, 1.1)} c="#0f234a" tex="metal" p={[0, 0.325, -0.9]} />
      <group position={[1.45, 0.65, -0.95]}>
        <M g={cylG(0.14, 0.18, 0.06, 14)} c="#1c2230" tex="metal" p={[0, 0.03, 0]} />
        <M g={cylG(0.03, 0.03, 0.56, 10)} c="#1c2230" tex="metal" p={[0, 0.32, 0]} />
        <M g={coneG(0.24, 0.28, 16)} c="#00e5ff" tex="metal" p={[-0.08, 0.64, 0.05]} r={[0, 0, 0.35]} />
        <mesh geometry={sphG(0.09, 12)} material={coreMat("#b8f5ff", 1.5)} position={[-0.13, 0.54, 0.05]} />
      </group>
      <pointLight position={[0, 3.0, 1.2]} color="#7ec8ff" intensity={4.0} distance={9} decay={2} />
    </group>
  );
};
