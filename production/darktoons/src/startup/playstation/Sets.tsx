// Sony PlayStation / Ken Kutaragi 3D toon sets (inkbeat primitives + real Tokyo photo plates + official logos).
import React from "react";
import { boxG, coneG, coreMat, cylG, Label, M, sphG } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";
import { LogoPlane, PhotoPlane } from "../assets";
import { PSScreen } from "./screens";
import type { PSScreenKind } from "./screens";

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

const RetroTV: React.FC<{ p: V3; ry?: number; s?: number; screen: PSScreenKind }> = ({ p, ry = 0, s = 1, screen }) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    <M g={boxG(1.16, 0.78, 0.62)} c="#4a4038" tex="wood" p={[0, 0.39, 0]} />
    <M g={boxG(1.02, 0.64, 0.06)} c="#2b2626" tex="metal" p={[0, 0.4, 0.3]} />
    <PSScreen kind={screen} p={[0, 0.4, 0.335]} w={0.92} h={0.56} />
  </group>
);

const LabMon: React.FC<{ p: V3; ry?: number; s?: number; screen: PSScreenKind }> = ({ p, ry = 0, s = 1, screen }) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    <M g={boxG(0.62, 0.06, 0.4)} c="#222a38" tex="metal" p={[0, 0.03, 0]} />
    <M g={boxG(0.1, 0.28, 0.08)} c="#222a38" tex="metal" p={[0, 0.17, -0.04]} />
    <M g={boxG(1.02, 0.68, 0.1)} c="#1c2432" tex="metal" p={[0, 0.56, 0]} />
    <PSScreen kind={screen} p={[0, 0.56, 0.055]} w={0.92} h={0.57} />
  </group>
);

// ---------- Set A: bright day Tokyo living room (daughter playing Nintendo) ----------
export const TokyoHomeSet: React.FC = () => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#c9a874" tex="planks" ts={2} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#efe5d2" tex="plaster" p={[0, 3.5, -3.5]} cast={false} />
    <M g={boxG(3.6, 0.04, 2.4)} c="#426b8c" tex="fabric" p={[0, 0.02, -0.9]} cast={false} />
    {/* Soft window onto modern office/city */}
    <group position={[1.25, 2.85, -3.32]}>
      <PhotoPlane src="backgrounds/loft-office.jpg" p={[0, 0, 0]} w={4.4} h={2.5} tint="#fff3dc" crop={{ sy: 0.78, oy: 0.12 }} />
      <Trim w={4.4} h={2.5} c="#6b4b32" />
    </group>
    {/* Proper Nintendo logo plaque */}
    <group position={[-1.95, 2.75, -3.28]}>
      <M g={boxG(2.05, 0.78, 0.08)} c="#ffffff" tex="plaster" p={[0, 0, 0]} />
      <LogoPlane src="logos/nintendo.svg" p={[0, 0, 0.05]} w={1.65} h={0.44} />
    </group>
    {/* Cozy console table + retro TV + tiny game console box */}
    <M g={boxG(2.8, 0.12, 1.1)} c="#8a5e38" tex="wood" p={[0.35, 0.72, -1.0]} />
    <M g={boxG(2.5, 0.68, 0.9)} c="#754c2c" tex="wood" p={[0.35, 0.34, -1.0]} />
    <RetroTV p={[0.45, 0.78, -1.02]} ry={-0.18} s={1.1} screen="famicom_tv" />
    <M g={boxG(0.48, 0.14, 0.34)} c="#f7f4ec" tex="plaster" p={[-0.45, 0.85, -0.82]} />
    <M g={boxG(0.48, 0.04, 0.12)} c="#d62828" p={[-0.45, 0.94, -0.72]} />
    {/* Plant */}
    <group position={[2.6, 0, -2.0]}>
      <M g={cylG(0.28, 0.22, 0.48, 14)} c="#b35c3d" tex="brick" p={[0, 0.24, 0]} />
      <M g={sphG(0.4, 14)} c="#4f9952" tex="fabric" p={[0, 0.7, 0]} />
    </group>
  </group>
);

// ---------- Set B: dark night secret engineering lab (SPC700 sound chip) ----------
export const SecretLabSet: React.FC = () => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#2b3042" tex="stone" ts={2} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#222a42" tex="plaster" p={[0, 3.5, -3.5]} cast={false} />
    {/* Real Tokyo Shinjuku night skyline window */}
    <group position={[0, 2.95, -3.32]}>
      <PhotoPlane src="backgrounds/tokyo-night.jpg" p={[0, 0, 0]} w={7.8} h={2.9} tint="#a8c9ff" crop={{ sy: 0.75, oy: 0.12 }} />
      <Trim w={7.8} h={2.9} c="#181f30" />
    </group>
    {/* Workbench + hero SPC700 schematic monitor */}
    <M g={boxG(3.6, 0.12, 1.3)} c="#424e66" tex="metal" p={[0, 0.86, -0.9]} />
    {[-1.55, 1.55].map((x) => [-1.35, -0.45].map((z) => <M key={`${x}${z}`} g={boxG(0.12, 0.8, 0.12)} c="#1c2230" tex="metal" p={[x, 0.4, z]} />))}
    <LabMon p={[0.35, 0.92, -0.95]} ry={-0.18} s={1.2} screen="spc700_spec" />
    <M g={boxG(0.55, 0.06, 0.42)} c="#1c6e4b" tex="metal" p={[-0.85, 0.95, -0.78]} r={[0, 0.25, 0]} />
    {/* Warm golden desk lamp */}
    <group position={[1.45, 0.92, -1.05]}>
      <M g={cylG(0.15, 0.19, 0.06, 14)} c="#1c2230" tex="metal" p={[0, 0.03, 0]} />
      <M g={cylG(0.03, 0.03, 0.6, 10)} c="#1c2230" tex="metal" p={[0, 0.35, 0]} />
      <M g={coneG(0.24, 0.28, 16)} c="#f2b84b" tex="metal" p={[-0.08, 0.7, 0.05]} r={[0, 0, 0.35]} />
      <mesh geometry={sphG(0.09, 12)} material={coreMat("#ffe59c", 1.5)} position={[-0.13, 0.6, 0.05]} />
      <pointLight position={[-0.1, 0.66, 0.3]} color="#ffb060" intensity={5.5} distance={7.5} decay={2} />
    </group>
  </group>
);

// ---------- Set C: cold Sony executive boardroom (angry execs, CES 1991, Ohga green light) ----------
export const SonyBoardroomSet: React.FC<{ screen?: PSScreenKind }> = ({ screen = "fired_clean" }) => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#9aa4ae" tex="stone" ts={1.5} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#d4dce3" tex="plaster" p={[0, 3.5, -3.6]} cast={false} />
    <group position={[4.25, 2.95, -3.42]}>
      <PhotoPlane src="backgrounds/boardroom.jpg" p={[0, 0, 0]} w={5.6} h={2.45} tint="#e9f2fa" crop={{ sy: 0.55, oy: 0.45 }} />
      <Trim w={5.6} h={2.45} c="#3c4450" />
    </group>
    {/* Proper Sony logo sign above board */}
    <group position={[-0.65, 3.92, -3.38]}>
      <M g={boxG(2.2, 0.56, 0.06)} c="#f7f4ec" tex="plaster" p={[0, 0, 0]} />
      <LogoPlane src="logos/sony.svg" p={[0, 0, 0.04]} w={1.7} h={0.34} />
    </group>
    {/* One hero board */}
    <group position={[-0.65, 2.48, -3.42]}>
      <M g={boxG(3.3, 2.15, 0.08)} c="#2c3340" tex="metal" p={[0, 0, -0.02]} />
      <PSScreen kind={screen} p={[0, 0, 0.03]} w={3.1} h={1.94} />
    </group>
    {/* Sleek conference table */}
    <M g={boxG(4.6, 0.14, 1.5)} c="#4a4f5e" tex="wood" p={[0, 0.78, 0.3]} />
    {[-1.95, 1.95].map((x) => <M key={x} g={boxG(0.24, 0.72, 1.2)} c="#2b303c" tex="metal" p={[x, 0.36, 0.3]} />)}
    <LabMon p={[1.0, 0.85, 0.3]} ry={-0.25} s={0.7} screen="spc700_spec" />
  </group>
);

// ---------- Set D: dramatic PlayStation launch stage (Tokyo neon night, 100M+ units billboard) ----------
export const PlayStationStageSet: React.FC<{ barProg?: number; logoSign?: number; salesSign?: number }> = ({ barProg = 0, logoSign = 0, salesSign = 0 }) => {
  const bars = [
    { x: -1.65, maxH: 1.0, delay: 0, c: "#2b6cff" },
    { x: 0, maxH: 1.8, delay: 0.14, c: "#00c2ff" },
    { x: 1.65, maxH: 2.5, delay: 0.28, c: "#ffe047" },
  ];
  return (
    <group>
      <M g={boxG(22, 0.14, 18)} c="#1e2438" tex="stone" ts={2} p={[0, -0.07, 0]} cast={false} />
      <M g={boxG(18, 7, 0.3)} c="#121a33" tex="plaster" p={[0, 3.5, -5.2]} cast={false} />
      {/* Real Tokyo Shinjuku neon skyline */}
      <group position={[0, 3.15, -4.98]}>
        <PhotoPlane src="backgrounds/tokyo-neon.jpg" p={[0, 0, 0]} w={12.0} h={3.7} tint="#9ec5ff" crop={{ sy: 0.78, oy: 0.12 }} />
        <Trim w={12.0} h={3.7} c="#0d1429" />
      </group>
      {bars.map((b) => {
        const t = Math.min(1, Math.max(0, (barProg - b.delay) / 0.55));
        const e = 1 - Math.pow(1 - t, 3);
        const h = b.maxH * 0.72 * e;
        if (h < 0.1) return null;
        return <M key={b.x} g={boxG(0.85, h, 0.85)} c={b.c} p={[b.x, h / 2, -2.7]} />;
      })}
      {/* Official PlayStation + Sony white logo lockup */}
      <group position={[0, 2.72, -3.5]} scale={Math.max(0.001, logoSign)}>
        <M g={boxG(4.2, 1.12, 0.12)} c="#0b3a82" tex="metal" p={[0, 0, -0.04]} />
        <LogoPlane src="logos/playstation_white.svg" p={[-1.25, 0, 0.04]} w={0.92} h={0.72} />
        <Label text="PlayStation" p={[0.55, 0, 0.04]} w={2.55} h={0.68} fg="#ffffff" bg="none" font={0.55} />
      </group>
      {/* 100M+ billboard */}
      <group position={[0, 4.18, -3.5]} scale={Math.max(0.001, salesSign)}>
        <M g={boxG(3.85, 1.75, 0.14)} c="#0a1633" tex="metal" p={[0, 0, -0.05]} />
        <PSScreen kind="ps_sales" p={[0, 0, 0.04]} w={3.6} h={1.56} />
      </group>
      {/* Stage podium + glowing white Sony badge */}
      <M g={boxG(3.4, 0.65, 1.1)} c="#202a46" tex="metal" p={[0, 0.325, -0.9]} />
      <LogoPlane src="logos/sony_white.svg" p={[0, 0.35, -0.32]} w={1.4} h={0.28} />
      {/* Cool blue rim light + warm key */}
      <pointLight position={[0, 3.0, 1.2]} color="#7ec8ff" intensity={4.0} distance={9} decay={2} />
    </group>
  );
};
