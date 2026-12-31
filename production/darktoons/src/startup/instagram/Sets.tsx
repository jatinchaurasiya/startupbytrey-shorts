// Dressed, living 3D sets for Instagram Burbn Pivot (#12) — built for crisp 2D hand-drawn Cutout characters!
import React from "react";
import { boxG, canvasTex, M } from "../../inkbeat/core/kit";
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

// ---------- Set A: Bright SF Loft (deleting Burbn bloat -> rebuilding Instagram in 8 weeks!) ----------
export const IGStudioSet: React.FC<{
  mode?: LiveScreenMode;
  progress?: number;
  t?: number;
  screenTitle?: string;
  screenSub?: string;
  flyingPapers?: boolean;
}> = ({
  mode = "coding_live",
  progress = 0.8,
  t = 0,
  screenTitle = "instagram_v1.swift",
  screenSub = "REBUILT IN 8 WEEKS",
  flyingPapers = false,
}) => (
  <group>
    <RoomShell floorColor="#b48a5c" wallColor="#f5eef8" trimColor="#833ab4" beamColor="#4e3848" width={11.5} depth={11.5} height={6.2} backZ={-3.5} />
    <group position={[1.55, 2.9, -3.32]}>
      <PhotoPlane src="backgrounds/sf-office.jpg" p={[0, 0, 0]} w={3.9} h={2.55} tint="#fff5fb" crop={{ sy: 0.78, oy: 0.12 }} />
      <Trim w={3.9} h={2.55} c="#422256" />
    </group>
    {/* Official Instagram wall plaque */}
    <group position={[-1.45, 2.86, -3.28]}>
      <M g={boxG(1.64, 1.55, 0.08)} c="#ffffff" tex="metal" p={[0, 0, 0]} />
      <LogoPlane src="logos/instagram.svg" p={[0, 0.14, 0.05]} w={0.86} h={0.86} />
      <M g={boxG(1.48, 0.08, 0.03)} c="#e4405f" p={[0, -0.5, 0.05]} />
    </group>
    <Bookshelf p={[-3.4, 0, -3.05]} ry={0.18} />
    <PottedPlant p={[3.4, 0, -2.75]} s={1.1} t={t} />
    <PendantLamp p={[0, 4.35, -0.9]} t={t} shadeColor="#e4405f" bulbColor="#fff0e0" intensity={3.2} />
    <M g={boxG(4.0, 0.14, 1.4)} c="#8c5f38" tex="wood" p={[0, 0.85, -0.84]} />
    {[-1.78, 1.78].map((x) => [-1.36, -0.32].map((z) => <M key={`${x}${z}`} g={boxG(0.14, 0.78, 0.14)} c="#2b303c" tex="metal" p={[x, 0.39, z]} />))}
    <group position={[0.05, 0.92, -0.92]}>
      <M g={boxG(1.52, 0.94, 0.12)} c="#141424" tex="metal" p={[0, 0.48, 0]} />
      <LiveCanvasScreen
        mode={mode}
        progress={progress}
        t={t}
        p={[0, 0.48, 0.068]}
        w={1.38}
        h={0.8}
        accent="#e4405f"
        title={screenTitle}
        subtitle={screenSub}
        lines={[
          "delete('check_ins', 'plans')",
          "delete('points', 'maps')",
          "keep('photos', 'likes')",
          "rebuild_time = '8 weeks'",
          "status: INSTAGRAM_READY ✓",
        ]}
      />
    </group>
    {flyingPapers ? <FlyingPapers3D p={[-2.4, 1.5, -2.0]} t={t} n={7} color="#f8f2fc" accent="#e4405f" spread={1.4} /> : null}
    <DeskClutter p={[-1.18, 0.92, -0.8]} ry={0.15} />
  </group>
);

// ---------- Set B: Cluttered Cold Burbn Lab (2010 bloated HTML5 check-in app!) ----------
export const BurbnLabSet: React.FC<{ progress?: number; t?: number }> = ({ progress = 0.7, t = 0 }) => (
  <group>
    <RoomShell floorColor="#68728a" floorTex="stone" wallColor="#1e2438" trimColor="#586688" beamColor="#141a2b" width={12} depth={12} height={6.2} backZ={-3.6} />
    <group position={[3.6, 2.95, -3.42]}>
      <PhotoPlane src="backgrounds/macro-code.jpg" p={[0, 0, 0]} w={4.4} h={2.45} tint="#c4d6ff" />
      <Trim w={4.4} h={2.45} c="#2e3a56" />
    </group>
    <group position={[-0.4, 2.72, -3.35]}>
      <M g={boxG(3.6, 2.05, 0.1)} c="#111626" tex="metal" p={[0, 0, -0.02]} />
      <LiveCanvasScreen
        mode="coding_live"
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.38}
        h={1.85}
        accent="#ff5c77"
        title="burbn_app_2010.html5"
        subtitle="TOO MANY FEATURES"
        lines={[
          "feature: location_checkins()",
          "feature: future_plans()",
          "feature: points_badges()",
          "feature: cluttered_maps()",
          "growth: FLAT // CONFUSING",
        ]}
      />
    </group>
    <FlyingPapers3D p={[-2.55, 1.45, -2.0]} t={t} n={6} color="#dfe6f2" accent="#ff5c77" spread={1.2} />
    <PendantLamp p={[0, 4.45, -1.0]} t={t} shadeColor="#36425e" bulbColor="#c8e0ff" intensity={3.2} />
    <M g={boxG(4.4, 0.16, 1.42)} c="#3c4456" tex="wood" p={[0, 0.84, 0.1]} />
    {[-1.85, 1.85].map((x) => <M key={x} g={boxG(0.24, 0.78, 1.1)} c="#202532" tex="metal" p={[x, 0.39, 0.1]} />)}
    <DeskClutter p={[-1.0, 0.92, 0.18]} ry={-0.12} />
    <pointLight position={[0, 3.0, 1.4]} color="#b8d0ff" intensity={3.0} distance={9} decay={2} />
  </group>
);

// ---------- Set C: Saturated Violet/Magenta Instagram Night Stage (Hook & Seamless Loop!) ----------
export const IGStageSet: React.FC<{
  progress?: number;
  t?: number;
  confettiT?: number;
  screenTitle?: string;
  screenSub?: string;
  showFB?: boolean;
}> = ({
  progress = 1,
  t = 0,
  confettiT = -1,
  screenTitle = "18 MONTHS TO EXIT",
  screenSub = "BOUGHT BY FACEBOOK",
  showFB = false,
}) => (
  <group>
    <RoomShell floorColor="#1c0d2b" floorTex="stone" wallColor="#140920" trimColor="#e4405f" beamColor="#261038" width={14} depth={14} height={6.8} backZ={-5.2} />
    <group position={[0, 3.2, -4.98]}>
      <PhotoPlane src="backgrounds/sf-night.jpg" p={[0, 0, 0]} w={11.8} h={3.8} tint="#f7a8ff" crop={{ sx: 0.85, ox: 0.08 }} />
      <Trim w={11.8} h={3.8} c="#14081e" />
    </group>
    {/* Official Instagram banner */}
    <group position={[0, 2.75, -3.5]}>
      <M g={boxG(4.45, 1.14, 0.14)} c="#c13584" tex="metal" p={[0, 0, -0.04]} />
      <LogoPlane src="logos/instagram_white.svg" p={[-1.38, 0, 0.065]} w={0.78} h={0.78} />
      {showFB ? <LogoPlane src="logos/facebook.svg" p={[1.65, 0, 0.065]} w={0.62} h={0.62} /> : null}
      <mesh position={[0.25, 0.02, 0.05]} userData={{ outline: false }}>
        <planeGeometry args={[2.55, 0.56]} />
        <meshBasicMaterial
          map={canvasTex("ig-banner-txt", 512, 128, (g, W, H) => {
            g.clearRect(0, 0, W, H);
            g.fillStyle = "#ffffff";
            g.font = "900 68px Poppins, Arial Black, sans-serif";
            g.textAlign = "center";
            g.textBaseline = "middle";
            g.fillText("Instagram", W / 2, H / 2);
          })}
          transparent
          toneMapped={false}
        />
      </mesh>
    </group>
    {/* Giant live $1B counter */}
    <group position={[0, 4.25, -3.5]}>
      <M g={boxG(4.0, 1.82, 0.14)} c="#140822" tex="metal" p={[0, 0, -0.05]} />
      <LiveCanvasScreen
        mode="counter_jump"
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.76}
        h={1.62}
        accent="#ffe047"
        title={screenTitle}
        subtitle={screenSub}
        fromNum={0}
        toNum={1}
        unitPrefix="$"
        unitSuffix=" BILLION"
      />
    </group>
    <M g={boxG(3.8, 0.62, 1.15)} c="#2b123e" tex="metal" p={[0, 0.31, -0.95]} />
    {confettiT >= 0 ? <ConfettiBurst3D p={[0, 2.55, -3.95]} localT={confettiT} n={24} /> : null}
    <PottedPlant p={[-3.25, 0, -1.9]} s={1.05} t={t} />
    <PendantLamp p={[0, 5.2, -1.3]} t={t} shadeColor="#e4405f" bulbColor="#ffe8c8" intensity={3.5} />
    <pointLight position={[0, 3.0, 1.4]} color="#ffb8e6" intensity={3.4} distance={9} decay={2} />
  </group>
);
