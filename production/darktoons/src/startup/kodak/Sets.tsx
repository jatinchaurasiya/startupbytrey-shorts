// Dressed, living 3D sets for Kodak (#3) — built for crisp 2D hand-drawn Cutout characters!
//   Set A: KodakLabSet       — warm 1975 golden-hour R&D lab (toaster-sized digital prototype, cassette deck, bookshelf, Kodak Tower window, blinking sensor)
//   Set B: KodakBoardroomSet — sleek red/gold Kodak executive boardroom (towering yellow 35mm film rolls, 70% margin chart, film-stack fortress)
//   Set C: KodakStageSet     — dramatic dark red/navy bankruptcy collapse stage (falling stock chart, crashing film towers, Kodak logo, sparks/smoke)
import React from "react";
import { boxG, coreMat, cylG, Label, M, Smoke, sphG } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";
import { LogoPlane, PhotoPlane } from "../assets";
import {
  Bookshelf,
  DeskClutter,
  FlyingPapers3D,
  LiveCanvasScreen,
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

/** Iconic toaster-sized 1975 digital camera prototype (Super 8 lens + metal frame + cassette tape deck + blinking REC LED). */
export const ToasterCamera3D: React.FC<{ p: V3; ry?: number; s?: number; t?: number }> = ({ p, ry = 0, s = 1, t = 0 }) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    {/* Lower electronics chassis */}
    <M g={boxG(0.72, 0.44, 0.56)} c="#7c8796" tex="metal" p={[0, 0.22, 0]} />
    {/* Circuit board bands showing inside front */}
    <M g={boxG(0.64, 0.08, 0.04)} c="#1e6e48" p={[0, 0.15, 0.285]} />
    <M g={boxG(0.64, 0.08, 0.04)} c="#1e6e48" p={[0, 0.29, 0.285]} />
    {/* Upper camera box */}
    <M g={boxG(0.68, 0.34, 0.54)} c="#c8d0da" tex="metal" p={[0, 0.61, 0]} />
    {/* Top viewfinder hood */}
    <M g={boxG(0.32, 0.14, 0.42)} c="#343b48" tex="metal" p={[0, 0.85, 0.02]} />
    {/* Super 8 movie lens barrel */}
    <M g={cylG(0.14, 0.16, 0.22, 20)} c="#1e2430" tex="metal" p={[0, 0.61, 0.34]} r={[Math.PI / 2, 0, 0]} />
    <M g={cylG(0.1, 0.1, 0.04, 20)} c="#5ca8ff" tex="metal" p={[0, 0.61, 0.45]} r={[Math.PI / 2, 0, 0]} />
    {/* Side cassette tape bay */}
    <M g={boxG(0.06, 0.2, 0.3)} c="#2b313e" p={[0.35, 0.61, 0.02]} />
    <M g={boxG(0.08, 0.14, 0.22)} c="#ffe047" p={[0.36, 0.61, 0.02]} />
    {/* Blinking capture LED */}
    <mesh
      geometry={sphG(0.045, 10)}
      material={coreMat(Math.floor(t * 6) % 2 === 0 ? "#ff3b5c" : "#6b1524", 1.5)}
      position={[0.24, 0.72, 0.29]}
    />
  </group>
);

/** Classic yellow-and-black 35mm film canister prop (stacked into Kodak's "cash machine" fortress). */
const FilmCanister: React.FC<{ p: V3; s?: number; ry?: number }> = ({ p, s = 1, ry = 0 }) => (
  <group position={p} scale={s} rotation={[0, ry, 0]}>
    <M g={cylG(0.24, 0.24, 0.56, 20)} c="#ffb700" tex="metal" p={[0, 0.28, 0]} />
    <M g={cylG(0.255, 0.255, 0.08, 20)} c="#181a24" tex="metal" p={[0, 0.54, 0]} />
    <M g={cylG(0.255, 0.255, 0.08, 20)} c="#181a24" tex="metal" p={[0, 0.04, 0]} />
    <M g={cylG(0.09, 0.09, 0.1, 14)} c="#181a24" tex="metal" p={[0, 0.61, 0]} />
    {/* Red Kodak stripe */}
    <M g={cylG(0.245, 0.245, 0.14, 20)} c="#e31837" p={[0, 0.34, 0]} />
  </group>
);

const LiveKodakCode: React.FC<{ mode: LiveScreenMode; progress: number; t: number; title?: string; sub?: string }> = ({ mode, progress, t, title, sub }) => (
  <LiveCanvasScreen
    mode={mode}
    progress={progress}
    t={t}
    p={[0, 0.39, 0.23]}
    w={0.98}
    h={0.6}
    title={title}
    subtitle={sub}
    lines={[
      "sensor = CCD(100, 100)  # 0.01 MP",
      "adc = motorola_convert(8_bit)",
      "save_to_cassette(delay=23s)",
      "weight = 8.0_lbs  # toaster",
      "status: BW_PHOTO_SAVED ✓",
    ]}
  />
);

// ---------- Set A: 1975 Kodak R&D Lab (warm golden/amber lighting + real Kodak Tower window!) ----------
export const KodakLabSet: React.FC<{
  mode?: LiveScreenMode;
  progress?: number;
  t?: number;
  screenTitle?: string;
  screenSub?: string;
}> = ({ mode = "coding_live", progress = 0.5, t = 0, screenTitle = "0.01 MP · 100×100", screenSub = "SAVING TO CASSETTE..." }) => (
  <group>
    <RoomShell floorColor="#9c7b56" wallColor="#f0e6d2" trimColor="#423224" beamColor="#543e2c" width={11.5} depth={11.5} height={6.2} backZ={-3.5} />
    {/* Window looking out onto the real Kodak Tower in Rochester! */}
    <group position={[1.55, 2.95, -3.32]}>
      <PhotoPlane src="backgrounds/kodak-tower.jpg" p={[0, 0, 0]} w={3.6} h={2.75} tint="#fff3dd" crop={{ sy: 0.72, oy: 0.2 }} />
      <Trim w={3.6} h={2.75} c="#3e2d20" />
    </group>
    {/* Uncropped official Kodak yellow & red wall plaque */}
    <group position={[-1.55, 2.85, -3.28]}>
      <M g={boxG(1.65, 1.55, 0.08)} c="#ffb700" tex="metal" p={[0, 0, 0]} />
      <LogoPlane src="logos/kodak_red.svg" p={[0, 0.14, 0.05]} w={0.9} h={0.86} />
      <Label text="KODAK · 1975" p={[0, -0.48, 0.05]} w={1.48} h={0.28} fg="#1a1210" bg="none" font={0.5} />
    </group>
    {/* Lab dressing */}
    <Bookshelf p={[-3.45, 0, -3.05]} ry={0.18} />
    <PottedPlant p={[3.45, 0, -2.8]} s={1.1} t={t} />
    <PendantLamp p={[0.1, 4.35, -0.9]} t={t} shadeColor="#e31837" bulbColor="#ffe8b0" intensity={3.2} />
    {/* Engineering workbench */}
    <M g={boxG(3.9, 0.14, 1.4)} c="#7d5634" tex="wood" p={[0, 0.85, -0.88]} />
    {[-1.72, 1.72].map((x) => [-1.38, -0.38].map((z) => <M key={`${x}${z}`} g={boxG(0.14, 0.78, 0.14)} c="#2b303c" tex="metal" p={[x, 0.39, z]} />))}
    {/* The 1975 Toaster-Sized Digital Camera Prototype! */}
    <ToasterCamera3D p={[-0.08, 0.92, -0.78]} ry={-0.38} s={1.08} t={t} />
    {/* Live retro oscilloscope / playback TV monitor */}
    <group position={[1.15, 0.92, -0.96]} rotation={[0, -0.25, 0]}>
      <M g={boxG(1.16, 0.76, 0.44)} c="#3a2f28" tex="wood" p={[0, 0.38, 0]} />
      <LiveKodakCode mode={mode} progress={progress} t={t} title={screenTitle} sub={screenSub} />
    </group>
    <DeskClutter p={[-1.08, 0.92, -0.82]} ry={0.18} />
    <FilmCanister p={[-1.55, 0.92, -0.72]} s={0.58} />
  </group>
);

// ---------- Set B: Kodak Executive Boardroom (giant yellow film roll stacks + 70% margins!) ----------
export const KodakBoardroomSet: React.FC<{ progress?: number; t?: number; flyingPapers?: boolean }> = ({
  progress = 0.85,
  t = 0,
  flyingPapers = false,
}) => (
  <group>
    <RoomShell floorColor="#6e5440" wallColor="#241c2c" trimColor="#ffb700" beamColor="#1a1420" width={12} depth={12} height={6.2} backZ={-3.6} />
    {/* Big illuminated boardroom chart: 70% film profit margins! */}
    <group position={[0.05, 2.75, -3.38]}>
      <M g={boxG(3.65, 2.1, 0.1)} c="#14101c" tex="metal" p={[0, 0, -0.02]} />
      <LiveCanvasScreen
        mode="chart_rocket"
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.42}
        h={1.88}
        title="FILM PROFIT MARGINS: ~70%"
        subtitle="CASH MACHINE"
      />
    </group>
    {/* Towering golden Kodak film canister fortress framing the boardroom! */}
    <FilmCanister p={[-2.65, 0, -2.55]} s={1.55} />
    <FilmCanister p={[-2.65, 0.92, -2.55]} s={1.45} />
    <FilmCanister p={[-2.65, 1.8, -2.55]} s={1.32} />
    <FilmCanister p={[2.65, 0, -2.55]} s={1.55} />
    <FilmCanister p={[2.65, 0.92, -2.55]} s={1.45} />
    <FilmCanister p={[2.65, 1.8, -2.55]} s={1.32} />
    <FilmCanister p={[3.35, 0, -2.1]} s={1.25} />
    <PendantLamp p={[0, 4.45, -1.0]} t={t} shadeColor="#ffb700" bulbColor="#ffe8a8" intensity={3.8} />
    {/* Mahogany executive table */}
    <M g={boxG(4.4, 0.16, 1.4)} c="#4a2e22" tex="wood" p={[0, 0.82, 0.15]} />
    {[-1.85, 1.85].map((x) => <M key={x} g={boxG(0.24, 0.76, 1.1)} c="#2a1a14" tex="wood" p={[x, 0.38, 0.15]} />)}
    {/* Rejected prototype sitting ignored on corner of exec table */}
    <ToasterCamera3D p={[0.92, 0.9, 0.12]} ry={-0.6} s={0.72} t={t} />
    <FilmCanister p={[-1.08, 0.9, 0.22]} s={0.7} />
    <FilmCanister p={[-0.65, 0.9, 0.28]} s={0.58} />
    {flyingPapers ? <FlyingPapers3D p={[-2.1, 1.4, -2.0]} t={t} n={6} color="#ffe047" accent="#e31837" spread={1.4} /> : null}
    <pointLight position={[0, 3.0, 1.4]} color="#ffd89a" intensity={3.2} distance={9} decay={2} />
  </group>
);

// ---------- Set C: Dramatic Dark Collapse / Bankruptcy Stage (red & yellow Kodak glow + crashing chart + sparks!) ----------
export const KodakStageSet: React.FC<{
  mode?: LiveScreenMode;
  progress?: number;
  t?: number;
  crashing?: boolean;
  bannerText?: string;
  screenTitle?: string;
  screenSub?: string;
  fromNum?: number;
  toNum?: number;
}> = ({
  mode = "chart_tank",
  progress = 1,
  t = 0,
  crashing = true,
  bannerText = "KODAK · 1975 → 2012",
  screenTitle = "FILM COLLAPSE",
  screenSub = "CHAPTER 11 · JAN 2012",
  fromNum = 1975,
  toNum = 2012,
}) => (
  <group>
    <RoomShell floorColor="#181224" floorTex="stone" wallColor="#110b1c" trimColor="#e31837" beamColor="#201532" width={14} depth={14} height={6.8} backZ={-5.2} />
    {/* Real Kodak Tower night-tinted backdrop */}
    <group position={[0, 3.2, -4.98]}>
      <PhotoPlane src="backgrounds/kodak-tower.jpg" p={[0, 0, 0]} w={11.8} h={3.9} tint="#ff8a9e" crop={{ sy: 0.65, oy: 0.24 }} />
      <Trim w={11.8} h={3.9} c="#140a1a" />
    </group>
    {/* Giant Kodak official yellow & red logo banner */}
    <group position={[0, 2.75, -3.5]}>
      <M g={boxG(4.35, 1.14, 0.14)} c="#ffb700" tex="metal" p={[0, 0, -0.04]} />
      <LogoPlane src="logos/kodak_red.svg" p={[-1.4, 0, 0.05]} w={0.86} h={0.8} />
      <Label text={bannerText} p={[0.45, 0, 0.05]} w={2.75} h={0.58} fg="#140b18" bg="none" font={0.48} />
    </group>
    {/* Giant animated screen (chart_tank OR counter_jump 1975 -> 2012) */}
    <group position={[0, 4.25, -3.5]}>
      <M g={boxG(4.0, 1.82, 0.14)} c="#140816" tex="metal" p={[0, 0, -0.05]} />
      <LiveCanvasScreen
        mode={mode}
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.76}
        h={1.62}
        title={screenTitle}
        subtitle={screenSub}
        fromNum={fromNum}
        toNum={toNum}
      />
      {crashing ? <SparkBurst3D p={[1.1, -0.4, 0.35]} t={t} active color="#ffb700" n={14} /> : null}
      {crashing ? <Smoke p={[-2.45, -0.1, -0.3]} s={0.22} t={t} n={4} color="#584c66" /> : null}
    </group>
    {/* Toppled / tipped yellow film rolls around stage */}
    <FilmCanister p={[-2.65, 0, -2.5]} s={1.45} />
    <group position={[2.65, 0.32, -2.35]} rotation={[0, 0.4, 1.2]}>
      <FilmCanister p={[0, 0, 0]} s={1.35} />
    </group>
    <M g={boxG(3.8, 0.62, 1.15)} c="#241432" tex="metal" p={[0, 0.31, -0.95]} />
    <ToasterCamera3D p={[0, 0.62, -0.95]} ry={-0.35} s={0.85} t={t} />
    <PottedPlant p={[-3.2, 0, -1.9]} s={1.05} t={t} />
    <PendantLamp p={[0, 5.2, -1.3]} t={t} shadeColor="#e31837" bulbColor="#ffd89a" intensity={3.5} />
    <pointLight position={[0, 3.0, 1.4]} color="#ffb8a0" intensity={3.4} distance={9} decay={2} />
  </group>
);
