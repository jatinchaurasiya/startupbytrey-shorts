// Blockbuster vs Netflix 3D toon sets (inkbeat kit + real Dallas skyline plate + official logos).
import React from "react";
import { boxG, coneG, coreMat, cylG, Label, M, sphG } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";
import { LogoPlane, PhotoPlane } from "../assets";
import { NFScreen } from "./screens";
import type { NFScreenKind } from "./screens";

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

const Mon: React.FC<{ p: V3; ry?: number; s?: number; screen: NFScreenKind }> = ({ p, ry = 0, s = 1, screen }) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    <M g={boxG(0.62, 0.06, 0.4)} c="#242834" tex="metal" p={[0, 0.03, 0]} />
    <M g={boxG(0.1, 0.28, 0.08)} c="#242834" tex="metal" p={[0, 0.17, -0.04]} />
    <M g={boxG(1.02, 0.68, 0.1)} c="#1e222e" tex="metal" p={[0, 0.56, 0]} />
    <NFScreen kind={screen} p={[0, 0.56, 0.055]} w={0.92} h={0.57} />
  </group>
);

// ---------- Set A: bright day Netflix startup office (2000 DVD mailers) ----------
export const NetflixLoftSet: React.FC = () => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#a87c52" tex="planks" ts={2} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#ebe3d5" tex="plaster" p={[0, 3.5, -3.5]} cast={false} />
    <group position={[1.1, 2.85, -3.32]}>
      <PhotoPlane src="backgrounds/loft-office.jpg" p={[0, 0, 0]} w={4.8} h={2.5} tint="#fff3dc" crop={{ sy: 0.78, oy: 0.12 }} />
      <Trim w={4.8} h={2.5} c="#4a3a2f" />
    </group>
    {/* Official Netflix N glyph plaque */}
    <group position={[-1.55, 2.75, -3.28]}>
      <M g={boxG(1.35, 1.45, 0.08)} c="#141016" tex="metal" p={[0, 0, 0]} />
      <LogoPlane src="logos/netflix.svg" p={[0, 0.14, 0.05]} w={0.78} h={0.78} />
      <Label text="NETFLIX" p={[0, -0.45, 0.05]} w={1.18} h={0.32} fg="#e50914" bg="none" font={0.58} />
    </group>
    <M g={boxG(3.4, 0.12, 1.3)} c="#8a5e38" tex="wood" p={[0, 0.86, -0.9]} />
    {[-1.5, 1.5].map((x) => [-1.35, -0.45].map((z) => <M key={`${x}${z}`} g={boxG(0.12, 0.8, 0.12)} c="#2b303c" tex="metal" p={[x, 0.4, z]} />))}
    <Mon p={[0.35, 0.92, -0.9]} ry={-0.18} s={1.18} screen="nf_envelope" />
    {/* Stack of red Netflix DVD envelopes on desk */}
    {[0, 0.04, 0.08, 0.12].map((y, i) => (
      <M key={y} g={boxG(0.46, 0.035, 0.34)} c="#e50914" p={[-0.95 + i * 0.02, 0.94 + y, -0.75]} r={[0, 0.15 * (i - 1.5), 0]} />
    ))}
  </group>
);

// ---------- Set B: cold Blockbuster Dallas boardroom (2000 pitch & rejection) ----------
export const BlockbusterBoardroomSet: React.FC<{ screen?: NFScreenKind }> = ({ screen = "deal_clean" }) => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#9aa4ae" tex="stone" ts={1.5} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#d4dce3" tex="plaster" p={[0, 3.5, -3.6]} cast={false} />
    <group position={[4.25, 2.95, -3.42]}>
      <PhotoPlane src="backgrounds/boardroom.jpg" p={[0, 0, 0]} w={5.6} h={2.45} tint="#e9f2fa" crop={{ sy: 0.55, oy: 0.45 }} />
      <Trim w={5.6} h={2.45} c="#3c4450" />
    </group>
    {/* Official Blockbuster ticket logo sign above board */}
    <group position={[-0.65, 3.92, -3.38]}>
      <M g={boxG(2.0, 0.96, 0.06)} c="#f7f4ec" tex="plaster" p={[0, 0, -0.02]} />
      <LogoPlane src="logos/blockbuster.svg" p={[0, 0, 0.04]} w={1.45} h={0.87} />
    </group>
    <group position={[-0.65, 2.38, -3.42]}>
      <M g={boxG(3.3, 2.15, 0.08)} c="#103a8c" tex="metal" p={[0, 0, -0.02]} />
      <NFScreen kind={screen} p={[0, 0, 0.03]} w={3.1} h={1.94} />
    </group>
    <M g={boxG(4.6, 0.14, 1.5)} c="#4a4f5e" tex="wood" p={[0, 0.78, 0.3]} />
    {[-1.95, 1.95].map((x) => <M key={x} g={boxG(0.24, 0.72, 1.2)} c="#2b303c" tex="metal" p={[x, 0.36, 0.3]} />)}
    <Mon p={[1.05, 0.85, 0.3]} ry={-0.25} s={0.7} screen="bb_stats" />
  </group>
);

// ---------- Set C: moody night Dallas pitch room (real Dallas skyline) ----------
export const DallasNightSet: React.FC = () => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#2b3042" tex="stone" ts={2} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#1f2740" tex="plaster" p={[0, 3.5, -3.5]} cast={false} />
    <group position={[0, 2.95, -3.32]}>
      <PhotoPlane src="backgrounds/dallas-night.jpg" p={[0, 0, 0]} w={7.8} h={2.9} tint="#b0c8ff" crop={{ sy: 0.72, oy: 0.14 }} />
      <Trim w={7.8} h={2.9} c="#141a2b" />
    </group>
    <M g={boxG(3.6, 0.12, 1.3)} c="#424e66" tex="metal" p={[0, 0.86, -0.9]} />
    {[-1.55, 1.55].map((x) => [-1.35, -0.45].map((z) => <M key={`${x}${z}`} g={boxG(0.12, 0.8, 0.12)} c="#1c2230" tex="metal" p={[x, 0.4, z]} />))}
    <Mon p={[0.35, 0.92, -0.92]} ry={-0.18} s={1.18} screen="deal_clean" />
    <group position={[1.42, 0.92, -1.05]}>
      <M g={cylG(0.15, 0.19, 0.06, 14)} c="#1c2230" tex="metal" p={[0, 0.03, 0]} />
      <M g={cylG(0.03, 0.03, 0.6, 10)} c="#1c2230" tex="metal" p={[0, 0.35, 0]} />
      <M g={coneG(0.24, 0.28, 16)} c="#f2b84b" tex="metal" p={[-0.08, 0.7, 0.05]} r={[0, 0, 0.35]} />
      <mesh geometry={sphG(0.09, 12)} material={coreMat("#ffe59c", 1.5)} position={[-0.13, 0.6, 0.05]} />
      <pointLight position={[-0.1, 0.66, 0.3]} color="#ffb060" intensity={5.5} distance={7.5} decay={2} />
    </group>
  </group>
);

// ---------- Set D: dramatic red/night Netflix streaming stage ----------
export const NetflixStageSet: React.FC<{ barProg?: number; logoSign?: number; growSign?: number }> = ({ barProg = 0, logoSign = 0, growSign = 0 }) => {
  const bars = [
    { x: -1.65, maxH: 1.0, delay: 0, c: "#b81d24" },
    { x: 0, maxH: 1.8, delay: 0.14, c: "#e50914" },
    { x: 1.65, maxH: 2.55, delay: 0.28, c: "#ffe047" },
  ];
  return (
    <group>
      <M g={boxG(22, 0.14, 18)} c="#1f1218" tex="stone" ts={2} p={[0, -0.07, 0]} cast={false} />
      <M g={boxG(18, 7, 0.3)} c="#1a0b12" tex="plaster" p={[0, 3.5, -5.2]} cast={false} />
      <group position={[0, 3.15, -4.98]}>
        <PhotoPlane src="backgrounds/dallas-night.jpg" p={[0, 0, 0]} w={12.0} h={3.7} tint="#ffa8b5" crop={{ sy: 0.76, oy: 0.14 }} />
        <Trim w={12.0} h={3.7} c="#14080c" />
      </group>
      {bars.map((b) => {
        const t = Math.min(1, Math.max(0, (barProg - b.delay) / 0.55));
        const e = 1 - Math.pow(1 - t, 3);
        const h = b.maxH * 0.72 * e;
        if (h < 0.1) return null;
        return <M key={b.x} g={boxG(0.85, h, 0.85)} c={b.c} p={[b.x, h / 2, -2.7]} />;
      })}
      <group position={[0, 2.72, -3.5]} scale={Math.max(0.001, logoSign)}>
        <M g={boxG(4.2, 1.12, 0.12)} c="#11090d" tex="metal" p={[0, 0, -0.04]} />
        <LogoPlane src="logos/netflix.svg" p={[-1.32, 0, 0.04]} w={0.76} h={0.76} />
        <Label text="NETFLIX" p={[0.45, 0, 0.04]} w={2.6} h={0.68} fg="#ffffff" bg="none" font={0.6} />
      </group>
      <group position={[0, 4.18, -3.5]} scale={Math.max(0.001, growSign)}>
        <M g={boxG(3.85, 1.75, 0.14)} c="#14080b" tex="metal" p={[0, 0, -0.05]} />
        <NFScreen kind="nf_growth" p={[0, 0, 0.04]} w={3.6} h={1.56} />
      </group>
      <M g={boxG(3.4, 0.65, 1.1)} c="#2b121a" tex="metal" p={[0, 0.325, -0.9]} />
      <pointLight position={[0, 3.0, 1.2]} color="#ff6070" intensity={4.0} distance={9} decay={2} />
    </group>
  );
};
