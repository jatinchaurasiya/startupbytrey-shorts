// Upgraded living 3D sets for Dropbox v2:
// - Set A (DropboxAptSet): dressed SF startup apartment with RoomShell, bookshelf, plant, pendant lamp,
//   desk clutter, uncropped Dropbox wall sign, flying file cards, and frame-animated LiveCanvasScreen!
// - Set B (DebugRoomSet): cold debug lab with RoomShell, ceiling beams, server rack, sparking crash monitor,
//   rising smoke, and animated crash_glitch LiveCanvasScreen!
// - Set C (DropboxStageSet): electric Dropbox night stage with RoomShell, glowing skyline window, rising 3D bars,
//   live spinning counter_jump / chart_rocket LiveCanvasScreen, confetti, and swaying lamp!
// - Set D (BusInteriorSet): NEW real moving Boston->NYC evening bus interior with rows of seats, overhead
//   luggage rack, aisle poles, interior lights, and fast-scrolling highway streetlights outside the windows!
import React from "react";
import { boxG, coneG, coreMat, cylG, Label, M, Smoke, sphG } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";
import { LogoPlane, PhotoPlane } from "../assets";
import {
  Bookshelf,
  ConfettiBurst3D,
  DeskClutter,
  FlyingPapers3D,
  LiveCanvasScreen,
  MovingWindowLights,
  PendantLamp,
  PottedPlant,
  RoomShell,
  SparkBurst3D,
} from "../motion";
import type { LiveScreenMode } from "../motion";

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

const LiveMon: React.FC<{
  p: V3;
  ry?: number;
  s?: number;
  mode: LiveScreenMode;
  progress: number;
  t: number;
  title?: string;
  subtitle?: string;
}> = ({ p, ry = 0, s = 1, mode, progress, t, title, subtitle }) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    <M g={boxG(0.62, 0.06, 0.4)} c="#1e283c" tex="metal" p={[0, 0.03, 0]} />
    <M g={boxG(0.1, 0.28, 0.08)} c="#1e283c" tex="metal" p={[0, 0.17, -0.04]} />
    <M g={boxG(1.16, 0.74, 0.1)} c="#141e32" tex="metal" p={[0, 0.58, 0]} />
    <LiveCanvasScreen mode={mode} progress={progress} t={t} p={[0, 0.58, 0.058]} w={1.06} h={0.64} title={title} subtitle={subtitle} />
  </group>
);

// ---------- Set A: Dressed bright SF startup apartment (live coding + live demo recording) ----------
export const DropboxAptSet: React.FC<{
  mode?: LiveScreenMode;
  progress?: number;
  t?: number;
  screenTitle?: string;
  screenSub?: string;
  flyingFiles?: boolean;
}> = ({ mode = "file_sync", progress = 0.5, t = 0, screenTitle, screenSub, flyingFiles = false }) => (
  <group>
    <RoomShell floorColor="#b48a5c" wallColor="#eef3fa" trimColor="#223656" beamColor="#543c2a" width={11} depth={11} height={6} backZ={-3.5} />
    {/* Sunny SF office skyline window */}
    <group position={[1.55, 2.85, -3.32]}>
      <PhotoPlane src="backgrounds/sf-office.jpg" p={[0, 0, 0]} w={3.9} h={2.5} tint="#eef6ff" crop={{ sy: 0.78, oy: 0.12 }} />
      <Trim w={3.9} h={2.5} c="#1a3a6b" />
    </group>
    {/* Uncropped official Dropbox sign */}
    <group position={[-1.18, 2.78, -3.28]}>
      <M g={boxG(1.42, 1.48, 0.08)} c="#f7f9ff" tex="metal" p={[0, 0, 0]} />
      <LogoPlane src="logos/dropbox.svg" p={[0, 0.16, 0.05]} w={0.78} h={0.68} />
      <Label text="Dropbox" p={[0, -0.44, 0.05]} w={1.28} h={0.3} fg="#0061ff" bg="none" font={0.5} />
    </group>
    {/* Dressed room background & midground props (real depth!) */}
    <Bookshelf p={[-3.3, 0, -3.1]} ry={0.18} />
    <PottedPlant p={[3.35, 0, -2.85]} s={1.15} t={t} />
    <PottedPlant p={[-2.6, 0, 0.9]} s={0.95} t={t} />
    <PendantLamp p={[0.1, 4.15, -0.9]} t={t} shadeColor="#0061ff" bulbColor="#fff0c8" intensity={2.6} />
    {/* Founder work desk + clutter + keyboard + LIVE animated screen */}
    <M g={boxG(3.6, 0.12, 1.35)} c="#8c5f38" tex="wood" p={[0, 0.86, -0.9]} />
    {[-1.6, 1.6].map((x) => [-1.38, -0.42].map((z) => <M key={`${x}${z}`} g={boxG(0.12, 0.8, 0.12)} c="#2b303c" tex="metal" p={[x, 0.4, z]} />))}
    {/* Keyboard */}
    <M g={boxG(0.58, 0.03, 0.22)} c="#273142" tex="metal" p={[0.08, 0.935, -0.58]} r={[0.08, -0.1, 0]} />
    <DeskClutter p={[-0.78, 0.92, -0.82]} ry={0.15} />
    <LiveMon p={[0.12, 0.92, -1.0]} ry={-0.12} s={1.12} mode={mode} progress={progress} t={t} title={screenTitle} subtitle={screenSub} />
    {flyingFiles ? <FlyingPapers3D p={[0.1, 1.2, -1.6]} t={t} n={8} color="#ffffff" accent="#0061ff" spread={2.8} /> : null}
  </group>
);

// ---------- Set B: Cold debug lab (buggy prototype crashes + electric sparks + smoke!) ----------
export const DebugRoomSet: React.FC<{ progress?: number; t?: number; sparking?: boolean }> = ({
  progress = 0.7,
  t = 0,
  sparking = true,
}) => (
  <group>
    <RoomShell floorColor="#7c8a9c" floorTex="stone" wallColor="#cdd7e4" trimColor="#2a3545" beamColor="#2e3848" width={11} depth={11} height={6} backZ={-3.6} />
    {/* Cold window */}
    <group position={[3.8, 2.9, -3.42]}>
      <PhotoPlane src="backgrounds/boardroom.jpg" p={[0, 0, 0]} w={4.4} h={2.4} tint="#dceeff" crop={{ sy: 0.55, oy: 0.45 }} />
      <Trim w={4.4} h={2.4} c="#364152" />
    </group>
    {/* Server tower + bookshelf dressing */}
    <group position={[-3.35, 0, -2.9]}>
      <M g={boxG(1.1, 2.6, 0.9)} c="#1e2636" tex="metal" p={[0, 1.3, 0]} />
      {[0.6, 1.0, 1.4, 1.8, 2.2].map((y, idx) => (
        <mesh
          key={y}
          geometry={boxG(0.14, 0.05, 0.02)}
          material={coreMat(Math.floor(t * 7 + idx) % 2 === 0 ? "#ff3b5c" : "#00e5ff", 1.3)}
          position={[-0.28 + (idx % 2) * 0.25, y, 0.46]}
        />
      ))}
    </group>
    <PottedPlant p={[2.8, 0, -2.8]} s={0.95} t={t} />
    <PendantLamp p={[-0.3, 4.2, -1.2]} t={t} shadeColor="#2d394b" bulbColor="#d4f1ff" intensity={2.8} />
    {/* Giant wall debug display (LIVE glitching crash_glitch!) */}
    <group position={[-0.45, 2.52, -3.4]}>
      <M g={boxG(3.45, 2.2, 0.1)} c="#1b2230" tex="metal" p={[0, 0, -0.02]} />
      <LiveCanvasScreen
        mode="crash_glitch"
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.25}
        h={2.0}
        title="CRASHED!"
        subtitle="FATAL ERR_SYNC_FAIL · CANNOT SHIP"
      />
      {/* Sparks & rising smoke pouring out of the crashing monitor! */}
      <SparkBurst3D p={[0.9, -0.35, 0.35]} t={t} active={sparking} n={14} />
      {sparking ? <Smoke p={[-0.8, 0.4, 0.25]} s={0.28} t={t} n={4} color="#6d7686" /> : null}
    </group>
    {/* Debug bench + clutter */}
    <M g={boxG(4.4, 0.14, 1.45)} c="#474f5e" tex="wood" p={[0, 0.78, 0.35]} />
    {[-1.9, 1.9].map((x) => <M key={x} g={boxG(0.22, 0.72, 1.15)} c="#2b303c" tex="metal" p={[x, 0.36, 0.35]} />)}
    <DeskClutter p={[-1.05, 0.85, 0.32]} ry={-0.15} />
    <LiveMon p={[1.1, 0.85, 0.35]} ry={-0.28} s={0.78} mode="crash_glitch" progress={progress} t={t} title="ERR 500" subtitle="RETRYING..." />
  </group>
);

// ---------- Set C: Electric Dropbox blue night stage (live counter + rocket chart + confetti!) ----------
export const DropboxStageSet: React.FC<{
  barProg?: number;
  logoSign?: number;
  valSign?: number;
  mode?: LiveScreenMode;
  progress?: number;
  t?: number;
  confettiT?: number;
  flyingCards?: boolean;
}> = ({ barProg = 1, logoSign = 1, valSign = 1, mode = "counter_jump", progress = 1, t = 0, confettiT = -1, flyingCards = false }) => {
  const bars = [
    { x: -1.75, maxH: 0.45, delay: 0, c: "#3ba4ff" },
    { x: 0, maxH: 1.15, delay: 0.1, c: "#0061ff" },
    { x: 1.75, maxH: 2.85, delay: 0.2, c: "#75f5a0" },
  ];
  return (
    <group>
      <RoomShell floorColor="#0b1a36" floorTex="stone" wallColor="#08132b" trimColor="#163268" beamColor="#0d2044" width={14} depth={14} height={6.8} backZ={-5.2} />
      <group position={[0, 3.15, -4.98]}>
        <PhotoPlane src="backgrounds/sf-night.jpg" p={[0, 0, 0]} w={11.8} h={3.7} tint="#9ecbff" crop={{ sx: 0.85, ox: 0.08 }} />
        <Trim w={11.8} h={3.7} c="#061024" />
      </group>
      {/* Rising glowing 3D metric bars */}
      {bars.map((b) => {
        const u = Math.min(1, Math.max(0, (barProg - b.delay) / 0.55));
        const e = 1 - Math.pow(1 - u, 3);
        const h = b.maxH * 0.72 * e;
        if (h < 0.08) return null;
        return <M key={b.x} g={boxG(0.85, h, 0.85)} c={b.c} p={[b.x, h / 2, -2.75]} />;
      })}
      {/* Official Dropbox banner */}
      <group position={[0, 2.72, -3.5]} scale={Math.max(0.001, logoSign)}>
        <M g={boxG(4.2, 1.12, 0.12)} c="#0061ff" tex="metal" p={[0, 0, -0.04]} />
        <LogoPlane src="logos/dropbox_white.svg" p={[-1.35, 0, 0.04]} w={0.82} h={0.72} />
        <Label text="Dropbox" p={[0.42, 0, 0.04]} w={2.55} h={0.62} fg="#ffffff" bg="none" font={0.56} />
      </group>
      {/* LIVE animated monitor (counter_jump 5,000 -> 75,000 OR chart_rocket) */}
      <group position={[0, 4.2, -3.5]} scale={Math.max(0.001, valSign)}>
        <M g={boxG(3.95, 1.82, 0.14)} c="#061530" tex="metal" p={[0, 0, -0.05]} />
        <LiveCanvasScreen
          mode={mode}
          progress={progress}
          t={t}
          p={[0, 0, 0.04]}
          w={3.72}
          h={1.62}
          title={mode === "chart_rocket" ? "WAITLIST EXPLODED" : "OVERNIGHT JUMP · DIGG"}
          subtitle={mode === "chart_rocket" ? "DIGG FRONT PAGE" : "5,000 → 75,000 (15×!)"}
          fromNum={5000}
          toNum={75000}
        />
      </group>
      {/* Podium + swaying lamp + plants */}
      <M g={boxG(3.6, 0.65, 1.15)} c="#0f234a" tex="metal" p={[0, 0.325, -0.9]} />
      <PottedPlant p={[-2.9, 0, -2.1]} s={1.1} t={t} />
      <PottedPlant p={[2.9, 0, -2.1]} s={1.1} t={t} />
      <PendantLamp p={[0, 5.2, -1.3]} t={t} shadeColor="#0061ff" bulbColor="#b8f5ff" intensity={3.2} />
      <group position={[1.55, 0.65, -0.95]}>
        <M g={cylG(0.14, 0.18, 0.06, 14)} c="#1c2230" tex="metal" p={[0, 0.03, 0]} />
        <M g={cylG(0.03, 0.03, 0.56, 10)} c="#1c2230" tex="metal" p={[0, 0.32, 0]} />
        <M g={coneG(0.24, 0.28, 16)} c="#00e5ff" tex="metal" p={[-0.08, 0.64, 0.05]} r={[0, 0, 0.35]} />
        <mesh geometry={sphG(0.09, 12)} material={coreMat("#b8f5ff", 1.4)} position={[-0.13, 0.54, 0.05]} />
      </group>
      {confettiT >= 0 ? <ConfettiBurst3D p={[0, 2.55, -3.95]} localT={confettiT} n={24} /> : null}
      {flyingCards ? <FlyingPapers3D p={[0, 1.3, -2.1]} t={t} n={10} color="#75f5a0" accent="#00e5ff" spread={3.8} /> : null}
      <pointLight position={[0, 3.0, 1.2]} color="#7ec8ff" intensity={3.8} distance={9} decay={2} />
    </group>
  );
};

// ---------- Set D: NEW Moving Boston -> NYC Intercity Bus Interior (script-matched!) ----------
export const BusInteriorSet: React.FC<{ t: number }> = ({ t }) => {
  // Subtle road bounce on bus chassis!
  const roadBounce = Math.sin(t * 19) * 0.014 + Math.cos(t * 11) * 0.008;
  return (
    <group position={[0, roadBounce, 0]}>
      {/* Bus floor, walls, and curved dark ceiling */}
      <M g={boxG(4.4, 0.14, 12)} c="#28303e" tex="stone" ts={2} p={[0, -0.07, -1.2]} cast={false} />
      {/* Aisle yellow runner strip */}
      <M g={boxG(0.85, 0.02, 11.5)} c="#3c485e" p={[0, 0.01, -1.2]} cast={false} />
      <M g={boxG(0.06, 0.025, 11.5)} c="#f0b429" p={[-0.44, 0.015, -1.2]} cast={false} />
      <M g={boxG(0.06, 0.025, 11.5)} c="#f0b429" p={[0.44, 0.015, -1.2]} cast={false} />
      {/* Left & right bus walls + ceiling */}
      <M g={boxG(0.2, 3.8, 12)} c="#233048" tex="metal" p={[-2.15, 1.9, -1.2]} cast={false} />
      <M g={boxG(0.2, 3.8, 12)} c="#233048" tex="metal" p={[2.15, 1.9, -1.2]} cast={false} />
      <M g={boxG(4.5, 0.25, 12)} c="#1a2438" tex="metal" p={[0, 3.85, -1.2]} cast={false} />
      {/* Back bulkhead wall with route sign */}
      <M g={boxG(4.4, 3.8, 0.25)} c="#1c273d" tex="metal" p={[0, 1.9, -4.4]} cast={false} />
      <group position={[0, 3.15, -4.24]}>
        <M g={boxG(2.65, 0.44, 0.08)} c="#0c1220" tex="metal" p={[0, 0, -0.02]} />
        <Label text="BOSTON → NYC EXPRESS" p={[0, 0, 0.04]} w={2.5} h={0.34} fg="#ffe047" bg="none" font={0.58} />
      </group>
      {/* HUGE moving night highway windows behind Drew (fast passing city lights & streetlights!) */}
      <group position={[0, 2.05, -4.18]}>
        <MovingWindowLights p={[0, 0, 0]} w={3.8} h={1.55} t={t} speed={3.4} />
        <Trim w={3.8} h={1.55} c="#141c2c" />
      </group>
      {/* Rows of blue bus seats on left & right + overhead luggage racks + vertical grab poles */}
      {[-3.0, -1.6, -0.2].map((z) => (
        <group key={z}>
          {/* Left seat */}
          <M g={boxG(1.15, 0.48, 0.65)} c="#1e4b8f" tex="plaster" p={[-1.28, 0.48, z]} />
          <M g={boxG(1.15, 0.92, 0.22)} c="#1b427d" tex="plaster" p={[-1.28, 1.05, z - 0.24]} />
          {/* Right seat */}
          <M g={boxG(1.15, 0.48, 0.65)} c="#1e4b8f" tex="plaster" p={[1.28, 0.48, z]} />
          <M g={boxG(1.15, 0.92, 0.22)} c="#1b427d" tex="plaster" p={[1.28, 1.05, z - 0.24]} />
          {/* Chrome grab poles beside outer seats so route sign stays 100% unobstructed */}
          <M g={cylG(0.028, 0.028, 3.6, 10)} c="#b8c4d4" tex="metal" p={[-1.12, 1.8, z + 0.22]} />
          <M g={cylG(0.028, 0.028, 3.6, 10)} c="#b8c4d4" tex="metal" p={[1.12, 1.8, z + 0.22]} />
        </group>
      ))}
      {/* Warm interior ceiling strip lights */}
      {[-2.8, -0.8].map((z) => (
        <group key={`cl${z}`} position={[0, 3.68, z]}>
          <mesh geometry={boxG(0.45, 0.05, 1.1)} material={coreMat("#ffe8b0", 1.35)} />
          <pointLight position={[0, -0.25, 0]} color="#ffdca0" intensity={3.2} distance={6} decay={2} />
        </group>
      ))}
      {/* Open laptop sitting on Drew's seat-back tray / bus side table with blinking "NO USB!" alert */}
      <group position={[0.78, 0.95, -0.92]} rotation={[0, -0.45, 0]}>
        <M g={boxG(0.55, 0.04, 0.38)} c="#2b3344" tex="metal" p={[0, 0, 0]} />
        <M g={boxG(0.55, 0.36, 0.03)} c="#1c2434" tex="metal" p={[0, 0.19, -0.18]} r={[-0.18, 0, 0]} />
        <Label text="NO USB!" p={[0, 0.2, -0.16]} r={[-0.18, 0, 0]} w={0.48} h={0.26} fg="#ff4b5c" bg="#140914" font={0.55} />
      </group>
    </group>
  );
};
