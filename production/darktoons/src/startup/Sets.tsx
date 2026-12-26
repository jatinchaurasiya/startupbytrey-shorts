// Startup sets in the inkbeat kit style (toon materials, painted textures, set dressing in 3 depth layers),
// with REAL photo plates (public/backgrounds/) as window/backdrop views and canvas app screens.
// Every set sits at the origin; the film renders only the active set per shot.
// Light AND dark moods both stay saturated-colour: night sets get warm practicals, day sets get bright key light.
import React from "react";
import { boxG, coneG, coreMat, cylG, Label, M, sphG } from "../inkbeat/core/kit";
import type { V3 } from "../inkbeat/types";
import { LogoPlane, PhotoPlane, Screen } from "./assets";
import type { ScreenKind } from "./assets";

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

/** A desktop monitor with a diegetic screen facing the camera (+z). */
export const Monitor: React.FC<{ p: V3; ry?: number; s?: number; screen: ScreenKind }> = ({ p, ry = 0, s = 1, screen }) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    <M g={boxG(0.62, 0.05, 0.34)} c="#2b303c" tex="metal" p={[0, 0.025, 0]} />
    <M g={boxG(0.1, 0.3, 0.08)} c="#2b303c" tex="metal" p={[0, 0.18, -0.05]} />
    <M g={boxG(0.98, 0.64, 0.06)} c="#23262e" tex="metal" p={[0, 0.56, 0]} />
    <Screen kind={screen} p={[0, 0.56, 0.035]} w={0.88} h={0.54} />
  </group>
);

// ---------- Set A: late-night game-studio desk (dark mood, warm lamp, real night-city window) ----------
export const NightDeskSet: React.FC<{ laptopSlack?: boolean }> = ({ laptopSlack = false }) => (
  <group>
    <M g={boxG(16, 0.1, 12)} c="#5a4030" tex="planks" ts={2} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(14, 6.4, 0.3)} c="#554a63" tex="plaster" p={[0, 3.2, -3.4]} cast={false} />
    <M g={boxG(0.3, 6.4, 10)} c="#453c52" tex="plaster" p={[-4.6, 3.2, 0]} cast={false} />
    <M g={boxG(3.6, 0.04, 2.6)} c="#6e3a4a" tex="fabric" p={[-0.4, 0.02, -1.1]} cast={false} />
    {/* window onto a real night-city photo */}
    <group position={[-1.9, 2.75, -3.22]}>
      <PhotoPlane src="backgrounds/night-city.jpg" p={[0, 0, 0]} w={4.6} h={2.5} tint="#aebfe8" crop={{ sy: 0.72, oy: 0.1 }} />
      <Trim w={4.6} h={2.5} c="#2a2438" />
    </group>
    {/* GLITCH poster */}
    <group position={[2.6, 2.95, -3.22]}>
      <M g={boxG(2.0, 1.25, 0.06)} c="#1d1030" p={[0, 0, 0]} />
      <Label text="GLITCH" p={[0, 0.17, 0.05]} w={1.8} h={0.55} fg="#b79aff" bg="none" font={0.68} />
      <Label text="ONLINE GAME · 2011" p={[0, -0.34, 0.05]} w={1.7} h={0.3} fg="#8f86ad" bg="none" font={0.55} />
    </group>
    {/* desk + dressing */}
    <M g={boxG(3.2, 0.12, 1.3)} c="#7a5233" tex="wood" p={[0, 0.92, -0.95]} />
    {[-1.4, 1.4].map((x) => [-1.45, -0.5].map((z) => <M key={`${x}${z}`} g={boxG(0.12, 0.86, 0.12)} c="#2b303c" tex="metal" p={[x, 0.43, z]} />))}
    <Monitor p={[-1.15, 0.98, -1.05]} ry={0.3} s={0.5} screen="game" />
    <Monitor p={[0.34, 0.98, -0.85]} ry={-0.22} s={0.55} screen={laptopSlack ? "slackchat" : "game"} />
    <M g={cylG(0.07, 0.055, 0.15, 14)} c="#c83a3a" p={[-0.35, 1.06, -0.62]} />
    <M g={boxG(0.45, 0.07, 0.34)} c="#f7f4ec" tex="fabric" p={[-0.85, 1.02, -0.7]} r={[0, 0.4, 0]} />
    {/* warm desk lamp at the desk edge */}
    <group position={[1.32, 0.98, -1.15]}>
      <M g={cylG(0.16, 0.2, 0.06, 14)} c="#2b303c" tex="metal" p={[0, 0.03, 0]} />
      <M g={cylG(0.03, 0.03, 0.62, 10)} c="#2b303c" tex="metal" p={[0, 0.36, 0]} />
      <M g={coneG(0.24, 0.28, 16)} c="#f2b84b" tex="metal" p={[-0.08, 0.72, 0.05]} r={[0, 0, 0.35]} />
      <mesh geometry={sphG(0.09, 12)} material={coreMat("#ffe59c", 1.6)} position={[-0.13, 0.62, 0.05]} />
      <pointLight position={[-0.1, 0.66, 0.25]} color="#ffb060" intensity={5} distance={7} decay={2} />
    </group>
    <M g={boxG(0.7, 0.7, 0.7)} c="#c8945a" tex="planks" p={[2.7, 0.35, -2.4]} r={[0, 0.4, 0]} />
    <M g={boxG(0.55, 0.55, 0.55)} c="#b57f45" tex="planks" p={[2.65, 0.98, -2.35]} r={[0, -0.2, 0]} />
  </group>
);

// ---------- Set B: bright loft office (day mood; real office photo wall; hero monitor swaps game -> Slack) ----------
export const LoftSet: React.FC<{ heroSlack?: boolean; showMap?: boolean }> = ({ heroSlack = false, showMap = false }) => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#9a7452" tex="planks" ts={2} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#a05a42" tex="brick" p={[0, 3.5, -3.6]} cast={false} />
    {/* glass wall onto a real modern-office photograph */}
    <group position={[0, 3.15, -3.42]}>
      <PhotoPlane src="backgrounds/loft-office.jpg" p={[0, 0, 0]} w={8.5} h={2.5} tint="#fff2df" crop={{ sy: 0.8, oy: 0.12 }} />
      <Trim w={8.5} h={2.5} c="#3a2c22" />
    </group>
    {showMap ? (
      <group position={[0, 1.62, -3.4]}>
        <M g={boxG(3.6, 1.95, 0.08)} c="#2b303c" tex="metal" p={[0, 0, -0.02]} />
        <Screen kind="citymap" p={[0, 0, 0.03]} w={3.4} h={1.8} />
      </group>
    ) : null}
    {/* table */}
    <M g={boxG(4.2, 0.12, 1.5)} c="#a87c50" tex="wood" p={[0, 0.8, 0]} />
    {[-1.9, 1.9].map((x) => [-0.55, 0.55].map((z) => <M key={`${x}${z}`} g={boxG(0.13, 0.74, 0.13)} c="#2b303c" tex="metal" p={[x, 0.37, z]} />))}
    <Monitor p={[-1.55, 0.86, -0.15]} ry={0.35} s={0.48} screen="game" />
    <Monitor p={[-1.08, 0.86, -0.32]} ry={0.12} s={0.48} screen="slackchat" />
    <Monitor p={[1.12, 0.86, -0.32]} ry={-0.12} s={0.48} screen="game" />
    <Monitor p={[1.55, 0.86, -0.15]} ry={-0.35} s={0.48} screen="slackchat" />
    <Monitor p={[0, 0.86, 0.45]} s={0.58} screen={heroSlack ? "slackchat" : "game"} />
    {/* pendant lamps */}
    {[-1.5, 1.5].map((x) => (
      <group key={x} position={[x, 0, -0.7]}>
        <M g={cylG(0.03, 0.03, 1.7, 10)} c="#2b303c" tex="metal" p={[0, 4.35, 0]} />
        <M g={coneG(0.36, 0.32, 18)} c="#2f6f5e" tex="metal" p={[0, 3.45, 0]} />
        <mesh geometry={sphG(0.09, 12)} material={coreMat("#ffd890", 1.2)} position={[0, 3.32, 0]} />
      </group>
    ))}
    {/* planter */}
    <group position={[-3.1, 0, -2.2]}>
      <M g={boxG(1.1, 0.5, 0.5)} c="#a85a3a" tex="brick" p={[0, 0.25, 0]} />
      {[-0.32, 0, 0.32].map((x, i) => <M key={x} g={sphG(0.26 + (i % 2) * 0.05, 14)} c={i % 2 ? "#4a8a4a" : "#5aa04a"} tex="fabric" p={[x, 0.68, 0]} />)}
    </group>
  </group>
);

// ---------- Set C: boardroom (cold sterile mood; real boardroom photo; ONE board slot, content by shot) ----------
export const BoardroomSet: React.FC<{ board?: "shutdown" | "bank" }> = ({ board = "shutdown" }) => (
  <group>
    <M g={boxG(18, 0.1, 14)} c="#9aa4ae" tex="stone" ts={1.5} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(16, 7, 0.3)} c="#cfd6dd" tex="plaster" p={[0, 3.5, -3.6]} cast={false} />
    {/* window wall: real minimalist boardroom photograph (upper part: windows and wall), right side only */}
    <group position={[3.3, 2.95, -3.42]}>
      <PhotoPlane src="backgrounds/boardroom.jpg" p={[0, 0, 0]} w={6.2} h={2.5} tint="#ffffff" crop={{ sy: 0.55, oy: 0.45 }} />
      <Trim w={6.2} h={2.5} c="#3c4450" />
    </group>
    {/* the one board: shutdown whiteboard for wide shots, bank screen for the money close-up */}
    <group position={[-1.9, 2.55, -3.44]}>
      {board === "bank" ? (
        <>
          <M g={boxG(3.1, 2.0, 0.08)} c="#23262e" tex="metal" p={[0, 0, -0.02]} />
          <Screen kind="bank" p={[0, 0, 0.03]} w={2.9} h={1.81} />
        </>
      ) : (
        <>
          <M g={boxG(3.1, 2.0, 0.08)} c="#3c4450" tex="metal" p={[0, 0, -0.02]} />
          <Screen kind="shutdown" p={[0, 0, 0.03]} w={2.9} h={1.81} />
        </>
      )}
    </group>
    {/* conference table + chairs + monitors */}
    <M g={boxG(4.8, 0.14, 1.6)} c="#4a4f5e" tex="wood" p={[0, 0.78, 0.3]} />
    {[-2.0, 2.0].map((x) => <M key={x} g={boxG(0.24, 0.72, 1.2)} c="#2b303c" tex="metal" p={[x, 0.36, 0.3]} />)}
    <Monitor p={[-0.95, 0.85, 0.4]} ry={0.2} s={0.55} screen="game" />
    <Monitor p={[0.95, 0.85, 0.4]} ry={-0.2} s={0.55} screen="slackchat" />
    {[-1.6, 0, 1.6].map((x) => (
      <group key={x} position={[x, 0, -0.85]}>
        <M g={boxG(0.58, 0.08, 0.52)} c="#33394a" tex="fabric" p={[0, 0.48, 0]} />
        <M g={boxG(0.58, 0.62, 0.07)} c="#33394a" tex="fabric" p={[0, 0.86, -0.28]} r={[-0.14, 0, 0]} />
        <M g={cylG(0.04, 0.04, 0.48, 10)} c="#2b303c" tex="metal" p={[0, 0.24, 0]} />
      </group>
    ))}
  </group>
);

// ---------- Set D: rooftop at golden hour (real skyline photo, proper Slack logo sign, rising bars) ----------
export const RooftopSet: React.FC<{ barProg?: number; slackSign?: number; millionSign?: number }> = ({ barProg = 0, slackSign = 0, millionSign = 0 }) => {
  const bars = [
    { x: -1.7, maxH: 1.5, delay: 0, c: "#39b56a" },
    { x: 0, maxH: 2.5, delay: 0.14, c: "#39b56a" },
    { x: 1.7, maxH: 3.3, delay: 0.28, c: "#dd9420" },
  ];
  return (
    <group>
      <M g={boxG(34, 0.2, 28)} c="#8d8fa0" tex="stone" ts={2} p={[0, -0.1, 0]} cast={false} />
      <PhotoPlane src="backgrounds/skyline-dusk.jpg" p={[0, 3.2, -13]} w={30} h={8.5} tint="#ffe9c4" crop={{ sx: 0.72, ox: 0.14 }} />
      <M g={boxG(18, 0.9, 0.5)} c="#b8b0a4" tex="stone" p={[0, 0.45, -4.4]} />
      <M g={boxG(18, 0.18, 0.7)} c="#cfc8bc" tex="stone" p={[0, 0.98, -4.4]} />
      {bars.map((b) => {
        const t = Math.min(1, Math.max(0, (barProg - b.delay) / 0.55));
        const e = 1 - Math.pow(1 - t, 3);
        const h = b.maxH * e;
        if (h < 0.12) return null;
        return <M key={b.x} g={boxG(1.05, h, 1.05)} c={b.c} p={[b.x, h / 2, -2.9]} />;
      })}
      {/* proper Slack logo lockup: official glyph (public/logos/slack.svg) + wordmark */}
      <group position={[0, 3.05, -3.15]} scale={Math.max(0.001, slackSign)}>
        <M g={boxG(3.6, 1.15, 0.14)} c="#f5efe2" tex="metal" p={[0, 0, -0.04]} />
        <LogoPlane src="logos/slack.svg" p={[-1.15, 0, 0.05]} w={0.95} h={0.95} />
        <Label text="SLACK" p={[0.45, 0, 0.05]} w={2.0} h={0.8} fg="#2b1230" bg="none" font={0.72} />
      </group>
      <group position={[0, 4.45, -3.15]} scale={Math.max(0.001, millionSign)}>
        <M g={boxG(3.6, 1.15, 0.14)} c="#173b2a" tex="metal" p={[0, 0, -0.04]} />
        <Label text="$1,000,000" p={[0, 0.18, 0.05]} w={3.2} h={0.65} fg="#8ef5b0" bg="none" font={0.7} />
        <Label text="IN JUST 3 DAYS!" p={[0, -0.34, 0.05]} w={2.6} h={0.4} fg="#ffffff" bg="none" font={0.6} />
      </group>
      <M g={boxG(0.7, 0.7, 0.7)} c="#c8945a" tex="planks" p={[-3.4, 0.35, -2.2]} r={[0, 0.4, 0]} />
      <M g={sphG(0.42, 16)} c="#4a8a4a" tex="fabric" p={[3.4, 0.55, -2.0]} />
      <M g={cylG(0.3, 0.24, 0.5, 14)} c="#a85a3a" tex="brick" p={[3.4, 0.25, -2.0]} />
    </group>
  );
};
