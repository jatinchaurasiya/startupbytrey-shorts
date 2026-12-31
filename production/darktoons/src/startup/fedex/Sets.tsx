// Dressed, living 3D sets for FedEx Las Vegas Blackjack (#13) — built for crisp 2D hand-drawn Cutout characters!
import React from "react";
import { boxG, cylG, M } from "../../inkbeat/core/kit";
import { LogoPlane, PhotoPlane } from "../assets";
import {
  Bookshelf,
  ConfettiBurst3D,
  DeskClutter,
  FlyingPapers3D,
  LiveCanvasScreen,
  PendantLamp,
  PottedPlant,
  RoomShell,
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

const ChipStack: React.FC<{ p: [number, number, number]; color: string; count: number }> = ({ p, color, count }) => (
  <group position={p}>
    {Array.from({ length: count }, (_, i) => (
      <M key={i} g={cylG(0.07, 0.07, 0.025, 14)} c={i % 2 === 0 ? color : "#fff4d8"} p={[0, i * 0.026 + 0.013, 0]} />
    ))}
  </group>
);

// ---------- Set A: Vegas Casino Blackjack Table (night mood — hook, blackjack play, win & loop!) ----------
export const VegasCasinoSet: React.FC<{
  progress?: number;
  t?: number;
  confettiT?: number;
  fromNum?: number;
  toNum?: number;
  screenTitle?: string;
  screenSub?: string;
}> = ({
  progress = 1,
  t = 0,
  confettiT = -1,
  fromNum = 5000,
  toNum = 32000,
  screenTitle = "BLACKJACK · LAS VEGAS",
  screenSub = "FUEL BILL: $24,000 DUE MONDAY",
}) => (
  <group>
    <RoomShell floorColor="#163026" floorTex="stone" wallColor="#1b0d2c" trimColor="#ff6200" beamColor="#2b1240" width={13} depth={13} height={6.6} backZ={-4.8} />
    {/* Iconic clean Vegas Sign backdrop */}
    <group position={[0, 3.05, -4.62]}>
      <PhotoPlane src="backgrounds/vegas-sign.jpg" p={[0, 0, 0]} w={7.6} h={3.6} tint="#ffdfee" crop={{ sx: 0.78, sy: 0.78, ox: 0.11, oy: 0.08 }} />
      <Trim w={7.6} h={3.6} c="#261038" />
    </group>
    {/* Official FedEx banner */}
    <group position={[0, 2.58, -3.45]}>
      <M g={boxG(3.6, 1.05, 0.14)} c="#4d148c" tex="metal" p={[0, 0, -0.04]} />
      <LogoPlane src="logos/fedex_white.svg" p={[-0.1, 0.04, 0.05]} w={2.4} h={0.78} />
      <M g={boxG(3.4, 0.08, 0.03)} c="#ff6200" p={[0, -0.44, 0.05]} />
    </group>
    {/* Live spinning bankroll counter */}
    <group position={[0, 4.18, -3.45]}>
      <M g={boxG(4.05, 1.72, 0.14)} c="#140822" tex="metal" p={[0, 0, -0.05]} />
      <LiveCanvasScreen
        mode="counter_jump"
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.82}
        h={1.52}
        accent="#ffcf33"
        title={screenTitle}
        subtitle={screenSub}
        fromNum={fromNum}
        toNum={toNum}
        unitPrefix="$"
      />
    </group>
    {/* Green-felt blackjack table + real cards mat + chip stacks */}
    <group position={[0, 0, -0.92]}>
      <M g={boxG(3.9, 0.76, 1.38)} c="#2b1812" tex="wood" p={[0, 0.38, 0]} />
      <M g={boxG(4.1, 0.14, 1.56)} c="#126a3f" p={[0, 0.82, 0]} />
      {/* Upright casino felt card preview facing camera */}
      <PhotoPlane src="backgrounds/blackjack-cards.jpg" p={[0, 0.895, 0.05]} w={2.4} h={1.08} tint="#f4fff4" r={[-Math.PI / 2, 0, 0]} />
      <ChipStack p={[-1.45, 0.89, 0.28]} color="#d92638" count={7} />
      <ChipStack p={[-1.26, 0.89, 0.18]} color="#1d5fd6" count={5} />
      <ChipStack p={[1.38, 0.89, 0.24]} color="#222228" count={8} />
      <ChipStack p={[1.56, 0.89, 0.14]} color="#e8b824" count={6} />
    </group>
    {confettiT >= 0 ? <ConfettiBurst3D p={[0, 2.5, -3.95]} localT={confettiT} n={24} /> : null}
    <PottedPlant p={[-3.6, 0, -2.5]} s={1.05} t={t} />
    <PendantLamp p={[0, 5.0, -1.1]} t={t} shadeColor="#ff6200" bulbColor="#fff0cc" intensity={3.6} />
    <pointLight position={[0, 3.0, 1.6]} color="#ffe2b8" intensity={3.2} distance={10} decay={2} />
  </group>
);

// ---------- Set B: Bright Memphis Ops HQ (day mood — fuel crisis & wire rescue!) ----------
export const MemphisOpsSet: React.FC<{
  mode?: LiveScreenMode;
  progress?: number;
  t?: number;
  screenTitle?: string;
  screenSub?: string;
  flyingPapers?: boolean;
  fromNum?: number;
  toNum?: number;
}> = ({
  mode = "chart_tank",
  progress = 0.8,
  t = 0,
  screenTitle = "MEMPHIS OPS · 1973",
  screenSub = "BURN: -$1M / MONTH",
  flyingPapers = false,
  fromNum = 24000,
  toNum = 5000,
}) => (
  <group>
    <RoomShell floorColor="#b48a5c" wallColor="#f6f1fa" trimColor="#4d148c" beamColor="#473352" width={11.5} depth={11.5} height={6.2} backZ={-3.5} />
    <group position={[1.58, 2.9, -3.32]}>
      <PhotoPlane src="backgrounds/airport-night.jpg" p={[0, 0, 0]} w={3.9} h={2.5} tint="#d8e4ff" />
      <Trim w={3.9} h={2.5} c="#361c52" />
    </group>
    <group position={[-1.48, 2.86, -3.28]}>
      <M g={boxG(1.78, 1.48, 0.08)} c="#ffffff" tex="metal" p={[0, 0, 0]} />
      <LogoPlane src="logos/fedex.svg" p={[0, 0.08, 0.05]} w={1.32} h={0.44} />
      <M g={boxG(1.56, 0.08, 0.03)} c="#ff6200" p={[0, -0.45, 0.05]} />
    </group>
    <Bookshelf p={[-3.4, 0, -3.05]} ry={0.18} />
    <PottedPlant p={[3.4, 0, -2.75]} s={1.1} t={t} />
    <PendantLamp p={[0, 4.35, -0.9]} t={t} shadeColor="#4d148c" bulbColor="#fff4dc" intensity={3.2} />
    <M g={boxG(4.0, 0.14, 1.4)} c="#8c5f38" tex="wood" p={[0, 0.85, -0.84]} />
    {[-1.78, 1.78].map((x) => [-1.36, -0.32].map((z) => <M key={`${x}${z}`} g={boxG(0.14, 0.78, 0.14)} c="#2b303c" tex="metal" p={[x, 0.39, z]} />))}
    <group position={[0.04, 0.92, -0.92]}>
      <M g={boxG(1.58, 0.98, 0.12)} c="#141424" tex="metal" p={[0, 0.5, 0]} />
      <LiveCanvasScreen
        mode={mode}
        progress={progress}
        t={t}
        p={[0, 0.5, 0.068]}
        w={1.44}
        h={0.84}
        accent="#ff6200"
        title={screenTitle}
        subtitle={screenSub}
        fromNum={fromNum}
        toNum={toNum}
        unitPrefix="$"
        lines={[
          "wire_from: LAS_VEGAS_NV",
          "amount: $32,000 RECEIVED",
          "fuel_bill: $24,000 PAID",
          "status: PLANES FLY +7 DAYS",
        ]}
      />
    </group>
    {flyingPapers ? <FlyingPapers3D p={[-2.35, 1.5, -2.0]} t={t} n={7} color="#fff9f0" accent="#ff6200" spread={1.35} /> : null}
    <DeskClutter p={[-1.18, 0.92, -0.8]} ry={0.15} />
  </group>
);

// ---------- Set C: Cold General Dynamics Boardroom (loan rejected!) ----------
export const BoardroomSet: React.FC<{ progress?: number; t?: number }> = ({ progress = 0.7, t = 0 }) => (
  <group>
    <RoomShell floorColor="#4e586e" floorTex="stone" wallColor="#1d2436" trimColor="#5c6f94" beamColor="#111724" width={12} depth={12} height={6.2} backZ={-3.6} />
    <group position={[0, 2.9, -3.4]}>
      <PhotoPlane src="backgrounds/boardroom.jpg" p={[0, 0, 0]} w={7.0} h={3.1} tint="#bfd4ff" />
      <Trim w={7.0} h={3.1} c="#26314a" />
    </group>
    <group position={[0, 4.15, -3.15]}>
      <M g={boxG(3.4, 1.45, 0.12)} c="#101522" tex="metal" p={[0, 0, -0.04]} />
      <LiveCanvasScreen
        mode="chart_tank"
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.2}
        h={1.25}
        accent="#ff3b5c"
        title="GENERAL DYNAMICS"
        subtitle="EMERGENCY LOAN: DENIED"
      />
    </group>
    <PendantLamp p={[0, 4.5, -1.0]} t={t} shadeColor="#38445c" bulbColor="#d0e4ff" intensity={3.1} />
    <M g={boxG(4.5, 0.16, 1.48)} c="#422a22" tex="wood" p={[0, 0.84, -0.78]} />
    {[-1.9, 1.9].map((x) => <M key={x} g={boxG(0.24, 0.78, 1.1)} c="#201818" tex="wood" p={[x, 0.39, -0.78]} />)}
    <DeskClutter p={[-1.05, 0.92, -0.72]} ry={-0.1} />
    <pointLight position={[0, 3.0, 1.6]} color="#b8d4ff" intensity={3.0} distance={9} decay={2} />
  </group>
);

// ---------- Set D: Golden FedEx $11M Triumph Stage ----------
export const FedExStageSet: React.FC<{ progress?: number; t?: number; confettiT?: number }> = ({ progress = 1, t = 0, confettiT = -1 }) => (
  <group>
    <RoomShell floorColor="#2d173d" floorTex="stone" wallColor="#221036" trimColor="#ffaa22" beamColor="#3b1b52" width={14} depth={14} height={6.8} backZ={-5.2} />
    <group position={[0, 3.15, -4.98]}>
      <PhotoPlane src="backgrounds/airport-night.jpg" p={[0, 0, 0]} w={11.8} h={3.8} tint="#ffdf9e" />
      <Trim w={11.8} h={3.8} c="#1a0b28" />
    </group>
    <group position={[0, 2.68, -3.5]}>
      <M g={boxG(3.8, 1.1, 0.14)} c="#4d148c" tex="metal" p={[0, 0, -0.04]} />
      <LogoPlane src="logos/fedex_white.svg" p={[-0.08, 0.04, 0.05]} w={2.5} h={0.82} />
      <M g={boxG(3.6, 0.09, 0.03)} c="#ff6200" p={[0, -0.45, 0.05]} />
    </group>
    <group position={[0, 4.25, -3.5]}>
      <M g={boxG(4.1, 1.82, 0.14)} c="#180a28" tex="metal" p={[0, 0, -0.05]} />
      <LiveCanvasScreen
        mode="chart_rocket"
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.86}
        h={1.62}
        accent="#ffcf33"
        title="$11M INVESTOR FUNDING"
        subtitle="FEDEX SAVED · 1973"
      />
    </group>
    <M g={boxG(3.9, 0.62, 1.15)} c="#36184c" tex="metal" p={[0, 0.31, -0.95]} />
    {confettiT >= 0 ? <ConfettiBurst3D p={[0, 2.55, -3.95]} localT={confettiT} n={26} /> : null}
    <PottedPlant p={[-3.35, 0, -2.0]} s={1.08} t={t} />
    <PendantLamp p={[0, 5.2, -1.3]} t={t} shadeColor="#ff6200" bulbColor="#fff2c8" intensity={3.8} />
    <pointLight position={[0, 3.0, 1.5]} color="#ffdfa8" intensity={3.5} distance={10} decay={2} />
  </group>
);
