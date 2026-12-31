// Dressed, living 3D sets for Airbnb Cereal Boxes (#11) — built for crisp 2D hand-drawn Cutout characters!
// Includes custom canvas-painted Obama O's & Cap'n McCain's 3D collector cereal boxes!
import React, { useMemo } from "react";
import { boxG, canvasTex, M } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";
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

/** Custom-painted 2008 limited-edition collector cereal box ("Obama O's" or "Cap'n McCain's")! */
export const CerealBox3D: React.FC<{ kind: "obama" | "mccain"; p: V3; ry?: number; s?: number }> = ({
  kind,
  p,
  ry = 0,
  s = 1,
}) => {
  const tex = useMemo(
    () =>
      canvasTex(`cereal-${kind}`, 320, 460, (g, W, H) => {
        if (kind === "obama") {
          g.fillStyle = "#1758a8";
          g.fillRect(0, 0, W, H);
          g.fillStyle = "#e3242b";
          g.fillRect(0, 0, W, 62);
          g.fillStyle = "#ffffff";
          g.fillRect(0, 62, W, 12);
          g.font = "900 42px Poppins, Arial Black, sans-serif";
          g.textAlign = "center";
          g.fillText("OBAMA", W / 2, 134);
          g.fillStyle = "#ffe047";
          g.font = "900 72px Poppins, Arial Black, sans-serif";
          g.fillText("O's", W / 2, 206);
          // Stylized cereal bowl graphic
          g.fillStyle = "#ffffff";
          g.beginPath();
          g.arc(W / 2, 315, 76, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = "#f2b84b";
          for (const [ox, oy] of [[-28, -18], [0, -24], [28, -14], [-18, 12], [14, 16], [-4, -4]]) {
            g.beginPath();
            g.arc(W / 2 + ox, 315 + oy, 14, 0, Math.PI * 2);
            g.strokeStyle = "#d9921e";
            g.lineWidth = 7;
            g.stroke();
          }
          g.fillStyle = "#ffe047";
          g.font = "800 22px Poppins, sans-serif";
          g.fillText("BREAKFAST OF CHANGE", W / 2, H - 36);
        } else {
          g.fillStyle = "#b81d24";
          g.fillRect(0, 0, W, H);
          g.fillStyle = "#162d59";
          g.fillRect(0, 0, W, 62);
          g.fillStyle = "#ffe047";
          g.fillRect(0, 62, W, 12);
          g.fillStyle = "#ffffff";
          g.font = "900 36px Poppins, Arial Black, sans-serif";
          g.textAlign = "center";
          g.fillText("CAP'N", W / 2, 128);
          g.fillStyle = "#ffe047";
          g.font = "900 46px Poppins, Arial Black, sans-serif";
          g.fillText("McCAIN's", W / 2, 184);
          // Stylized gold star badge
          g.fillStyle = "#162d59";
          g.beginPath();
          g.arc(W / 2, 305, 74, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = "#ffe047";
          g.font = "900 68px Arial, sans-serif";
          g.fillText("★", W / 2, 330);
          g.fillStyle = "#ffffff";
          g.font = "800 20px Poppins, sans-serif";
          g.fillText("MAVERICK IN EVERY BITE", W / 2, H - 36);
        }
        g.strokeStyle = "#111420";
        g.lineWidth = 10;
        g.strokeRect(5, 5, W - 10, H - 10);
      }),
    [kind],
  );

  const sideCol = kind === "obama" ? "#114380" : "#8c1419";
  return (
    <group position={p} rotation={[0, ry, 0]} scale={s}>
      <M g={boxG(0.46, 0.66, 0.16)} c={sideCol} p={[0, 0.33, 0]} />
      <mesh position={[0, 0.33, 0.084]} userData={{ outline: false }}>
        <planeGeometry args={[0.45, 0.64]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
};

// ---------- Set A: Bright SF Founders Apartment (real Painted Ladies window + cereal box hustle!) ----------
export const SFAptSet: React.FC<{
  mode?: LiveScreenMode;
  progress?: number;
  t?: number;
  screenTitle?: string;
  screenSub?: string;
  fromNum?: number;
  toNum?: number;
  unitPrefix?: string;
  unitSuffix?: string;
}> = ({
  mode = "counter_jump",
  progress = 1,
  t = 0,
  screenTitle = "CEREAL REVENUE",
  screenSub = "$40 A BOX · 2008",
  fromNum = 0,
  toNum = 30000,
  unitPrefix = "$",
  unitSuffix = "",
}) => (
  <group>
    <RoomShell floorColor="#b68d60" wallColor="#f4f0e8" trimColor="#ff5a5f" beamColor="#543e2d" width={11.5} depth={11.5} height={6.2} backZ={-3.5} />
    {/* Sunny San Francisco Painted Ladies view */}
    <group position={[1.55, 2.9, -3.32]}>
      <PhotoPlane src="backgrounds/sf-day.jpg" p={[0, 0, 0]} w={3.9} h={2.55} tint="#fff8ee" crop={{ sy: 0.78, oy: 0.12 }} />
      <Trim w={3.9} h={2.55} c="#2c3e50" />
    </group>
    {/* Official Airbnb coral logo wall sign */}
    <group position={[-1.45, 2.86, -3.28]}>
      <M g={boxG(1.68, 1.55, 0.08)} c="#ffffff" tex="metal" p={[0, 0, 0]} />
      <LogoPlane src="logos/airbnb.svg" p={[0, 0.16, 0.05]} w={0.86} h={0.86} />
      <M g={boxG(1.5, 0.08, 0.03)} c="#ff5a5f" p={[0, -0.52, 0.05]} />
    </group>
    <Bookshelf p={[-3.4, 0, -3.05]} ry={0.18} />
    <PottedPlant p={[3.4, 0, -2.75]} s={1.1} t={t} />
    <PendantLamp p={[0, 4.35, -0.9]} t={t} shadeColor="#ff5a5f" bulbColor="#fff0c8" intensity={3.1} />
    {/* Work desk cluttered with custom Obama O's & Cap'n McCain's boxes + live revenue screen */}
    <M g={boxG(4.1, 0.14, 1.4)} c="#8a5f38" tex="wood" p={[0, 0.85, -0.84]} />
    {[-1.82, 1.82].map((x) => [-1.36, -0.32].map((z) => <M key={`${x}${z}`} g={boxG(0.14, 0.78, 0.14)} c="#2b303c" tex="metal" p={[x, 0.39, z]} />))}
    <CerealBox3D kind="obama" p={[-0.32, 0.92, -0.78]} ry={0.16} s={1.08} />
    <CerealBox3D kind="mccain" p={[0.32, 0.92, -0.78]} ry={-0.16} s={1.08} />
    <group position={[1.38, 0.92, -0.95]} rotation={[0, -0.25, 0]}>
      <M g={boxG(1.18, 0.74, 0.1)} c="#141e32" tex="metal" p={[0, 0.38, 0]} />
      <LiveCanvasScreen
        mode={mode}
        progress={progress}
        t={t}
        p={[0, 0.38, 0.058]}
        w={1.06}
        h={0.62}
        accent="#ff5a5f"
        title={screenTitle}
        subtitle={screenSub}
        fromNum={fromNum}
        toNum={toNum}
        unitPrefix={unitPrefix}
        unitSuffix={unitSuffix}
      />
    </group>
    <DeskClutter p={[-1.25, 0.92, -0.8]} ry={0.15} />
  </group>
);

// ---------- Set B: Y Combinator Interview Room (official orange YC logo + Obama O's on table!) ----------
export const YCInterviewSet: React.FC<{
  mode?: LiveScreenMode;
  progress?: number;
  t?: number;
  screenTitle?: string;
  screenSub?: string;
  fromNum?: number;
  toNum?: number;
  flyingPapers?: boolean;
}> = ({
  mode = "counter_jump",
  progress = 1,
  t = 0,
  screenTitle = "YC SEED OFFER",
  screenSub = "$20,000 FOR 6%",
  fromNum = 0,
  toNum = 20000,
  flyingPapers = false,
}) => (
  <group>
    <RoomShell floorColor="#68513c" wallColor="#231c24" trimColor="#ff6600" beamColor="#1a141c" width={12} depth={12} height={6.2} backZ={-3.6} />
    {/* Official orange Y Combinator plaque */}
    <group position={[-2.25, 2.85, -3.32]}>
      <M g={boxG(1.25, 1.25, 0.1)} c="#ff6600" tex="metal" p={[0, 0, 0]} />
      <LogoPlane src="logos/yc.svg" p={[0, 0, 0.06]} w={0.9} h={0.9} />
    </group>
    {/* Live screen: $20,000 FOR 6% */}
    <group position={[0.45, 2.82, -3.32]}>
      <M g={boxG(3.45, 1.98, 0.1)} c="#141016" tex="metal" p={[0, 0, -0.02]} />
      <LiveCanvasScreen
        mode={mode}
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.22}
        h={1.78}
        accent="#ff6600"
        title={screenTitle}
        subtitle={screenSub}
        fromNum={fromNum}
        toNum={toNum}
        unitPrefix="$"
      />
    </group>
    {flyingPapers ? <FlyingPapers3D p={[-2.55, 1.45, -2.1]} t={t} n={6} color="#ffe047" accent="#ff6600" spread={1.2} /> : null}
    <PendantLamp p={[0, 4.45, -1.0]} t={t} shadeColor="#ff6600" bulbColor="#ffe8b0" intensity={3.6} />
    <M g={boxG(4.4, 0.16, 1.42)} c="#523322" tex="wood" p={[0, 0.84, 0.1]} />
    {[-1.85, 1.85].map((x) => <M key={x} g={boxG(0.24, 0.78, 1.1)} c="#2b1b12" tex="wood" p={[x, 0.39, 0.1]} />)}
    {/* The deciding box of Obama O's sitting center table! */}
    <CerealBox3D kind="obama" p={[0, 0.92, 0.16]} ry={-0.12} s={0.95} />
    <pointLight position={[0, 3.0, 1.4]} color="#ffd89a" intensity={3.2} distance={9} decay={2} />
  </group>
);

// ---------- Set C: Coral & Navy Airbnb Night Stage (hook + seamless loop + celebration confetti behind banners!) ----------
export const AirbnbStageSet: React.FC<{
  mode?: LiveScreenMode;
  progress?: number;
  t?: number;
  confettiT?: number;
  screenTitle?: string;
  screenSub?: string;
}> = ({
  mode = "counter_jump",
  progress = 1,
  t = 0,
  confettiT = -1,
  screenTitle = "SOLD OUT @ $40/BOX",
  screenSub = "SURVIVED BANKRUPTCY",
}) => (
  <group>
    <RoomShell floorColor="#14182b" floorTex="stone" wallColor="#0e1224" trimColor="#ff5a5f" beamColor="#1a213d" width={14} depth={14} height={6.8} backZ={-5.2} />
    <group position={[0, 3.2, -4.98]}>
      <PhotoPlane src="backgrounds/sf-night.jpg" p={[0, 0, 0]} w={11.8} h={3.8} tint="#ffadb0" crop={{ sx: 0.85, ox: 0.08 }} />
      <Trim w={11.8} h={3.8} c="#0c1020" />
    </group>
    {/* Official Airbnb coral & white logo banner */}
    <group position={[0, 2.75, -3.5]}>
      <M g={boxG(4.4, 1.14, 0.14)} c="#ff5a5f" tex="metal" p={[0, 0, -0.04]} />
      <LogoPlane src="logos/airbnb_white.svg" p={[-1.35, 0, 0.05]} w={0.78} h={0.78} />
      <M g={boxG(2.45, 0.06, 0.02)} c="#ffe047" p={[0.45, -0.34, 0.05]} />
      <mesh position={[0.45, 0.04, 0.05]} userData={{ outline: false }}>
        <planeGeometry args={[2.5, 0.56]} />
        <meshBasicMaterial
          map={canvasTex("ab-banner-txt", 512, 128, (g, W, H) => {
            g.clearRect(0, 0, W, H);
            g.fillStyle = "#ffffff";
            g.font = "900 76px Poppins, Arial Black, sans-serif";
            g.textAlign = "center";
            g.textBaseline = "middle";
            g.fillText("airbnb", W / 2, H / 2);
          })}
          transparent
          toneMapped={false}
        />
      </mesh>
    </group>
    {/* Giant live spinning $0 -> $30,000 counter */}
    <group position={[0, 4.25, -3.5]}>
      <M g={boxG(4.0, 1.82, 0.14)} c="#0c1224" tex="metal" p={[0, 0, -0.05]} />
      <LiveCanvasScreen
        mode={mode}
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.76}
        h={1.62}
        accent="#ff5a5f"
        title={screenTitle}
        subtitle={screenSub}
        fromNum={0}
        toNum={30000}
        unitPrefix="$"
      />
    </group>
    {/* Podium with giant Obama O's & Cap'n McCain's cereal boxes center stage! */}
    <M g={boxG(3.8, 0.62, 1.15)} c="#202848" tex="metal" p={[0, 0.31, -0.95]} />
    <CerealBox3D kind="obama" p={[-0.38, 0.62, -0.92]} ry={0.14} s={1.18} />
    <CerealBox3D kind="mccain" p={[0.38, 0.62, -0.92]} ry={-0.14} s={1.18} />
    {confettiT >= 0 ? <ConfettiBurst3D p={[0, 2.55, -3.95]} localT={confettiT} n={24} /> : null}
    <PottedPlant p={[-3.25, 0, -1.9]} s={1.05} t={t} />
    <PendantLamp p={[0, 5.2, -1.3]} t={t} shadeColor="#ff5a5f" bulbColor="#ffd89a" intensity={3.4} />
    <pointLight position={[0, 3.0, 1.4]} color="#ffb8bc" intensity={3.4} distance={9} decay={2} />
  </group>
);
