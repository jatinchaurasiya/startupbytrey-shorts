// Craigslist sets (inkbeat 3D toon kit + REAL San Francisco photo plates + proper Craigslist peace logo).
// Mixes saturated bright acts (day SF apartment, golden dot-com chaos) and dark acts (cold reject room, night SF studio).
import React from "react";
import { boxG, coneG, coreMat, cylG, Label, M, sphG } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";
import { LogoPlane, PhotoPlane } from "../assets";
import { CLScreen } from "./screens";
import type { CLScreenKind } from "./screens";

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

/** Classic chunky 1990s beige CRT monitor for Craigslist origin shots. */
const CRTMonitor: React.FC<{ p: V3; ry?: number; s?: number; screen: CLScreenKind }> = ({ p, ry = 0, s = 1, screen }) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    <M g={boxG(0.68, 0.08, 0.56)} c="#c9c2b2" tex="plaster" p={[0, 0.04, 0]} />
    <M g={boxG(0.98, 0.72, 0.62)} c="#d6cfc0" tex="plaster" p={[0, 0.44, -0.08]} />
    <M g={boxG(0.9, 0.6, 0.05)} c="#b3ab9c" tex="plaster" p={[0, 0.46, 0.23]} />
    <CLScreen kind={screen} p={[0, 0.46, 0.26]} w={0.82} h={0.51} />
  </group>
);

const FlatMonitor: React.FC<{ p: V3; ry?: number; s?: number; screen: CLScreenKind }> = ({ p, ry = 0, s = 1, screen }) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    <M g={boxG(0.62, 0.05, 0.34)} c="#2b303c" tex="metal" p={[0, 0.025, 0]} />
    <M g={boxG(0.1, 0.3, 0.08)} c="#2b303c" tex="metal" p={[0, 0.18, -0.05]} />
    <M g={boxG(0.98, 0.64, 0.06)} c="#23262e" tex="metal" p={[0, 0.56, 0]} />
    <CLScreen kind={screen} p={[0, 0.56, 0.035]} w={0.88} h={0.54} />
  </group>
);

// ---------- Set A: bright day San Francisco apartment (1995-1996 origin) ----------
export const SFApartmentSet: React.FC<{ showStats?: boolean }> = ({ showStats = false }) => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#a87c52" tex="planks" ts={2} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#dfd4c0" tex="plaster" p={[0, 3.5, -3.5]} cast={false} />
    <M g={boxG(0.3, 7, 12)} c="#d1c3ac" tex="plaster" p={[-4.5, 3.5, 0]} cast={false} />
    <M g={boxG(3.6, 0.04, 2.5)} c="#6e4b8a" tex="fabric" p={[0, 0.02, -0.8]} cast={false} />
    {/* window onto REAL San Francisco Alamo Square photo */}
    <group position={[0.1, 2.85, -3.32]}>
      <PhotoPlane src="backgrounds/sf-day.jpg" p={[0, 0, 0]} w={5.8} h={2.8} tint="#fff7e8" crop={{ sy: 0.78, oy: 0.12 }} />
      <Trim w={5.8} h={2.8} c="#4a3a2f" />
    </group>
    {/* Craigslist peace-symbol plaque on visible back wall */}
    <group position={[-1.45, 2.7, -3.26]}>
      <M g={boxG(1.18, 1.38, 0.08)} c="#f7f4ec" tex="plaster" p={[0, 0, 0]} />
      <LogoPlane src="logos/craigslist.svg" p={[0, 0.16, 0.05]} w={0.78} h={0.78} />
      <Label text="craigslist" p={[0, -0.44, 0.05]} w={1.12} h={0.32} fg="#551a8b" bg="none" font={0.56} />
    </group>
    {/* Hero desk + retro 1996 CRT showing plain blue links */}
    <M g={boxG(3.5, 0.12, 1.35)} c="#8a5e38" tex="wood" p={[0, 0.86, -0.85]} />
    {[-1.55, 1.55].map((x) => [-1.35, -0.35].map((z) => <M key={`${x}${z}`} g={boxG(0.12, 0.8, 0.12)} c="#3a2f28" tex="wood" p={[x, 0.4, z]} />))}
    <CRTMonitor p={[0.35, 0.92, -0.88]} ry={-0.18} s={1.08} screen="cl_plain" />
    {showStats ? (
      <group position={[1.3, 2.7, -3.22]}>
        <M g={boxG(2.25, 1.45, 0.08)} c="#262b38" tex="metal" p={[0, 0, -0.02]} />
        <CLScreen kind="lean_stats" p={[0, 0, 0.03]} w={2.1} h={1.31} />
      </group>
    ) : null}
    {/* Desk props: mug, flyers stack, small plant */}
    <M g={cylG(0.075, 0.06, 0.15, 14)} c="#551a8b" p={[-0.95, 0.995, -0.58]} />
    <M g={boxG(0.45, 0.11, 0.34)} c="#f7f4ec" tex="fabric" p={[-1.25, 0.975, -0.85]} r={[0, 0.32, 0]} />
    <group position={[2.4, 0, -2.0]}>
      <M g={cylG(0.28, 0.22, 0.48, 14)} c="#b35c3d" tex="brick" p={[0, 0.24, 0]} />
      <M g={sphG(0.38, 14)} c="#4f9952" tex="fabric" p={[0, 0.68, 0]} />
    </group>
  </group>
);

// ---------- Set B: saturated golden dot-com chaos room (rivals stuffing banner ads & pop-ups) ----------
export const DotComSet: React.FC = () => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#966a48" tex="planks" ts={2} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#8e433c" tex="brick" p={[0, 3.5, -3.6]} cast={false} />
    <group position={[0, 3.15, -3.42]}>
      <PhotoPlane src="backgrounds/loft-office.jpg" p={[0, 0, 0]} w={8.5} h={2.35} tint="#ffdf9e" crop={{ sy: 0.78, oy: 0.12 }} />
      <Trim w={8.5} h={2.35} c="#3b1d2e" />
    </group>
    {/* Giant flashy billboard screen */}
    <group position={[0, 2.68, -3.28]}>
      <M g={boxG(4.1, 2.55, 0.1)} c="#2b1238" tex="metal" p={[0, 0, -0.04]} />
      <CLScreen kind="rival_flashy" p={[0, 0, 0.03]} w={3.85} h={2.35} />
    </group>
    {/* Busy desk with flashy monitors */}
    <M g={boxG(4.2, 0.12, 1.5)} c="#a8703c" tex="wood" p={[0, 0.8, 0.15]} />
    {[-1.9, 1.9].map((x) => [-0.45, 0.65].map((z) => <M key={`${x}${z}`} g={boxG(0.13, 0.74, 0.13)} c="#2b303c" tex="metal" p={[x, 0.37, z]} />))}
    <FlatMonitor p={[-1.4, 0.86, 0.05]} ry={0.32} s={0.78} screen="rival_flashy" />
    <FlatMonitor p={[1.4, 0.86, 0.05]} ry={-0.32} s={0.78} screen="rival_flashy" />
    {/* Loud neon-tinted ad boxes stacked around */}
    <M g={boxG(0.8, 0.8, 0.8)} c="#ff2d75" p={[-2.9, 0.4, -1.9]} r={[0, 0.35, 0]} />
    <M g={boxG(0.65, 0.65, 0.65)} c="#ffbe0b" p={[-2.7, 1.12, -1.8]} r={[0, -0.22, 0]} />
    <M g={boxG(0.85, 0.85, 0.85)} c="#00b4d8" p={[2.8, 0.425, -1.85]} r={[0, -0.4, 0]} />
    {/* Pendant lamps */}
    {[-1.6, 1.6].map((x) => (
      <group key={x} position={[x, 0, -0.6]}>
        <M g={cylG(0.03, 0.03, 1.7, 10)} c="#2b303c" tex="metal" p={[0, 4.35, 0]} />
        <M g={coneG(0.38, 0.34, 18)} c="#d64161" tex="metal" p={[0, 3.45, 0]} />
        <mesh geometry={sphG(0.09, 12)} material={coreMat("#ffe28a", 1.2)} position={[0, 3.3, 0]} />
      </group>
    ))}
  </group>
);

// ---------- Set C: cold minimalist boardroom (1997 advertisers rejected) ----------
export const MinimalRejectSet: React.FC<{ stamped?: boolean }> = ({ stamped = false }) => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#9aa4ae" tex="stone" ts={1.5} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#d4dce3" tex="plaster" p={[0, 3.5, -3.6]} cast={false} />
    <group position={[4.25, 2.95, -3.42]}>
      <PhotoPlane src="backgrounds/boardroom.jpg" p={[0, 0, 0]} w={5.6} h={2.45} tint="#e9f2fa" crop={{ sy: 0.55, oy: 0.45 }} />
      <Trim w={5.6} h={2.45} c="#3c4450" />
    </group>
    {/* Single hero board: 1997 ad deal offer -> NO. stamp */}
    <group position={[-0.65, 2.55, -3.42]}>
      <M g={boxG(3.3, 2.15, 0.08)} c="#2c3340" tex="metal" p={[0, 0, -0.02]} />
      <CLScreen kind={stamped ? "ad_offer" : "ad_offer_clean"} p={[0, 0, 0.03]} w={3.1} h={1.94} />
    </group>
    {/* Conference table with plain Craigslist screen */}
    <M g={boxG(4.6, 0.14, 1.5)} c="#4a4f5e" tex="wood" p={[0, 0.78, 0.3]} />
    {[-1.95, 1.95].map((x) => <M key={x} g={boxG(0.24, 0.72, 1.2)} c="#2b303c" tex="metal" p={[x, 0.36, 0.3]} />)}
    <CRTMonitor p={[0.95, 0.85, 0.32]} ry={-0.28} s={0.72} screen="cl_plain" />
    <group position={[-1.25, 1.0, 0.32]}>
      <M g={boxG(0.85, 0.04, 0.55)} c="#f7f3ea" tex="fabric" p={[0, 0, 0]} r={[0, 0.15, 0]} />
    </group>
  </group>
);

// ---------- Set D: dramatic night SF studio (twist + $1.03B* estimated revenue payoff) ----------
export const SFNightStudioSet: React.FC<{ barProg?: number; revSign?: number; logoSign?: number }> = ({ barProg = 0, revSign = 0, logoSign = 0 }) => {
  const bars = [
    { x: -1.65, maxH: 1.0, delay: 0, c: "#5b6cf9" },
    { x: 0, maxH: 2.0, delay: 0.15, c: "#6f42c1" },
    { x: 1.65, maxH: 3.1, delay: 0.3, c: "#39b56a" },
  ];
  return (
    <group>
      <M g={boxG(22, 0.14, 18)} c="#3c3450" tex="planks" ts={2} p={[0, -0.07, 0]} cast={false} />
      <M g={boxG(18, 7, 0.3)} c="#2d2642" tex="plaster" p={[0, 3.5, -5.2]} cast={false} />
      {/* Panoramic real San Francisco night skyline window */}
      <group position={[0, 3.15, -4.98]}>
        <PhotoPlane src="backgrounds/sf-night.jpg" p={[0, 0, 0]} w={12.0} h={3.6} tint="#bccbff" crop={{ sx: 0.85, ox: 0.08 }} />
        <Trim w={12.0} h={3.6} c="#1b1629" />
      </group>
      {/* Rising minimalist bars (lower so SF night skyline stays open) */}
      {bars.map((b) => {
        const t = Math.min(1, Math.max(0, (barProg - b.delay) / 0.55));
        const e = 1 - Math.pow(1 - t, 3);
        const h = b.maxH * 0.68 * e;
        if (h < 0.1) return null;
        return <M key={b.x} g={boxG(0.85, h, 0.85)} c={b.c} p={[b.x, h / 2, -2.7]} />;
      })}
      {/* Proper Craigslist logo lockup (widened so final "t" has generous padding) */}
      <group position={[0, 2.75, -3.5]} scale={Math.max(0.001, logoSign)}>
        <M g={boxG(4.15, 1.08, 0.12)} c="#f7f4ec" tex="metal" p={[0, 0, -0.04]} />
        <LogoPlane src="logos/craigslist.svg" p={[-1.45, 0, 0.04]} w={0.82} h={0.82} />
        <Label text="craigslist" p={[0.42, 0, 0.04]} w={2.75} h={0.72} fg="#551a8b" bg="none" font={0.56} />
      </group>
      {/* Estimated $1.03B* billboard */}
      <group position={[0, 4.18, -3.5]} scale={Math.max(0.001, revSign)}>
        <M g={boxG(3.8, 1.75, 0.14)} c="#18122b" tex="metal" p={[0, 0, -0.05]} />
        <CLScreen kind="est_rev" p={[0, 0, 0.04]} w={3.56} h={1.56} />
      </group>
      {/* Minimalist desk with glowing plain CRT + warm practical lamp */}
      <M g={boxG(3.2, 0.12, 1.2)} c="#5a4335" tex="wood" p={[0, 0.84, -0.8]} />
      {[-1.4, 1.4].map((x) => [-1.25, -0.35].map((z) => <M key={`${x}${z}`} g={boxG(0.11, 0.78, 0.11)} c="#201d29" tex="metal" p={[x, 0.39, z]} />))}
      <CRTMonitor p={[0, 0.9, -0.85]} s={0.82} screen="cl_plain" />
      <group position={[1.28, 0.9, -0.95]}>
        <M g={cylG(0.15, 0.19, 0.06, 14)} c="#23202e" tex="metal" p={[0, 0.03, 0]} />
        <M g={cylG(0.03, 0.03, 0.58, 10)} c="#23202e" tex="metal" p={[0, 0.34, 0]} />
        <M g={coneG(0.24, 0.28, 16)} c="#f2b84b" tex="metal" p={[-0.08, 0.68, 0.05]} r={[0, 0, 0.35]} />
        <mesh geometry={sphG(0.09, 12)} material={coreMat("#ffe59c", 1.5)} position={[-0.13, 0.58, 0.05]} />
        <pointLight position={[-0.1, 0.65, 0.3]} color="#ffb060" intensity={5.5} distance={7.5} decay={2} />
      </group>
    </group>
  );
};
