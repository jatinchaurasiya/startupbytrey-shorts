// Dressed, living 3D sets for Yahoo Rejected Google (#14) — built for crisp 2D hand-drawn Cutout characters!
import React from "react";
import { boxG, M } from "../../inkbeat/core/kit";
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

// ---------- Set A: Google Lab 1999 (bright day mood — Stanford PhDs wanting to sell!) ----------
export const GoogleLabSet: React.FC<{
  mode?: LiveScreenMode;
  progress?: number;
  t?: number;
  screenTitle?: string;
  screenSub?: string;
  fromNum?: number;
  toNum?: number;
}> = ({
  mode = "coding_live",
  progress = 0.8,
  t = 0,
  screenTitle = "pagerank_1999.py",
  screenSub = "FOR SALE: $1,000,000",
  fromNum = 1000000,
  toNum = 750000,
}) => (
  <group>
    <RoomShell floorColor="#b48a5c" wallColor="#f4f8ff" trimColor="#4285f4" beamColor="#3b4254" width={11.5} depth={11.5} height={6.2} backZ={-3.5} />
    <group position={[1.55, 2.9, -3.32]}>
      <PhotoPlane src="backgrounds/googleplex.jpg" p={[0, 0, 0]} w={3.9} h={2.5} tint="#fffdf5" />
      <Trim w={3.9} h={2.5} c="#2c4470" />
    </group>
    <group position={[-1.48, 2.86, -3.28]}>
      <M g={boxG(1.64, 1.5, 0.08)} c="#ffffff" tex="metal" p={[0, 0, 0]} />
      <LogoPlane src="logos/google.svg" p={[0, 0.14, 0.05]} w={0.86} h={0.86} />
      <M g={boxG(1.48, 0.08, 0.03)} c="#ea4335" p={[0, -0.46, 0.05]} />
    </group>
    <Bookshelf p={[-3.4, 0, -3.05]} ry={0.18} />
    <PottedPlant p={[3.4, 0, -2.75]} s={1.08} t={t} />
    <PendantLamp p={[0, 4.35, -0.9]} t={t} shadeColor="#4285f4" bulbColor="#fff8e0" intensity={3.3} />
    <M g={boxG(4.0, 0.14, 1.4)} c="#8c5f38" tex="wood" p={[0, 0.85, -0.84]} />
    {[-1.78, 1.78].map((x) => [-1.36, -0.32].map((z) => <M key={`${x}${z}`} g={boxG(0.14, 0.78, 0.14)} c="#2b303c" tex="metal" p={[x, 0.39, z]} />))}
    <group position={[0.04, 0.92, -0.92]}>
      <M g={boxG(1.56, 0.98, 0.12)} c="#141424" tex="metal" p={[0, 0.5, 0]} />
      <LiveCanvasScreen
        mode={mode}
        progress={progress}
        t={t}
        p={[0, 0.5, 0.068]}
        w={1.42}
        h={0.84}
        accent="#fbbc05"
        title={screenTitle}
        subtitle={screenSub}
        fromNum={fromNum}
        toNum={toNum}
        unitPrefix="$"
        lines={[
          "engine = 'BackRub -> Google'",
          "ask_price = '$1,000,000'",
          "excite_offer = '$750,000'",
          "status: STILL_REJECTED",
        ]}
      />
    </group>
    <DeskClutter p={[-1.18, 0.92, -0.8]} ry={0.15} />
  </group>
);

// ---------- Set B: Cold Excite / Yahoo Executive Boardroom ----------
export const YahooBoardSet: React.FC<{
  mode?: LiveScreenMode;
  progress?: number;
  t?: number;
  screenTitle?: string;
  screenSub?: string;
  showYahoo?: boolean;
  flyingPapers?: boolean;
  fromNum?: number;
  toNum?: number;
}> = ({
  mode = "chart_tank",
  progress = 0.8,
  t = 0,
  screenTitle = "YAHOO vs GOOGLE",
  screenSub = "OFFER: $3B -> WALKED AWAY",
  showYahoo = true,
  flyingPapers = false,
  fromNum = 3,
  toNum = 5,
}) => (
  <group>
    <RoomShell floorColor="#3c3052" floorTex="stone" wallColor="#1d1433" trimColor="#7d2eff" beamColor="#140c24" width={12} depth={12} height={6.2} backZ={-3.6} />
    <group position={[0, 2.9, -3.4]}>
      <PhotoPlane src="backgrounds/boardroom.jpg" p={[0, 0, 0]} w={7.0} h={3.1} tint="#cbb8ff" />
      <Trim w={7.0} h={3.1} c="#2b1848" />
    </group>
    {showYahoo ? (
      <group position={[0, 2.66, -3.15]}>
        <M g={boxG(3.6, 0.96, 0.12)} c="#6001d2" tex="metal" p={[0, 0, -0.04]} />
        <LogoPlane src="logos/yahoo_white.svg" p={[0, 0.02, 0.04]} w={2.5} h={0.72} />
      </group>
    ) : null}
    <group position={[0, 4.18, -3.15]}>
      <M g={boxG(3.7, 1.52, 0.12)} c="#100c20" tex="metal" p={[0, 0, -0.04]} />
      <LiveCanvasScreen
        mode={mode}
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.48}
        h={1.32}
        accent="#ffcf33"
        title={screenTitle}
        subtitle={screenSub}
        fromNum={fromNum}
        toNum={toNum}
        unitPrefix="$"
        unitSuffix="B"
      />
    </group>
    {flyingPapers ? <FlyingPapers3D p={[-2.35, 1.5, -2.0]} t={t} n={7} color="#f5f0ff" accent="#ea4335" spread={1.35} /> : null}
    <PendantLamp p={[0, 4.5, -1.0]} t={t} shadeColor="#6001d2" bulbColor="#e6d4ff" intensity={3.2} />
    <M g={boxG(4.5, 0.16, 1.48)} c="#3c2638" tex="wood" p={[0, 0.84, -0.78]} />
    {[-1.9, 1.9].map((x) => <M key={x} g={boxG(0.24, 0.78, 1.1)} c="#1c1222" tex="wood" p={[x, 0.39, -0.78]} />)}
    <DeskClutter p={[-1.05, 0.92, -0.72]} ry={-0.1} />
    <pointLight position={[0, 3.0, 1.6]} color="#d8c0ff" intensity={3.0} distance={9} decay={2} />
  </group>
);

// ---------- Set C: Neon Yahoo vs Google Hook Stage (night mood) ----------
export const YahooStageSet: React.FC<{ progress?: number; t?: number }> = ({ progress = 1, t = 0 }) => (
  <group>
    <RoomShell floorColor="#1c0d30" floorTex="stone" wallColor="#140922" trimColor="#7d2eff" beamColor="#261038" width={14} depth={14} height={6.8} backZ={-5.2} />
    <group position={[0, 3.15, -4.98]}>
      <PhotoPlane src="backgrounds/sf-night.jpg" p={[0, 0, 0]} w={11.8} h={3.8} tint="#c4aaff" crop={{ sx: 0.85, ox: 0.08 }} />
      <Trim w={11.8} h={3.8} c="#14081e" />
    </group>
    {/* Official dual banners */}
    <group position={[-1.25, 2.75, -3.5]}>
      <M g={boxG(2.2, 1.05, 0.14)} c="#4285f4" tex="metal" p={[0, 0, -0.04]} />
      <LogoPlane src="logos/google_white.svg" p={[0, 0, 0.05]} w={0.74} h={0.74} />
    </group>
    <group position={[1.18, 2.75, -3.5]}>
      <M g={boxG(2.35, 1.05, 0.14)} c="#6001d2" tex="metal" p={[0, 0, -0.04]} />
      <LogoPlane src="logos/yahoo_white.svg" p={[0, 0, 0.05]} w={1.82} h={0.54} />
    </group>
    <group position={[0, 4.25, -3.5]}>
      <M g={boxG(4.1, 1.82, 0.14)} c="#140822" tex="metal" p={[0, 0, -0.05]} />
      <LiveCanvasScreen
        mode="counter_jump"
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.86}
        h={1.62}
        accent="#fbbc05"
        title="THE REAL REJECTION"
        subtitle="WRONG COMPANY: $750K vs $5B"
        fromNum={750}
        toNum={1000}
        unitPrefix="$"
        unitSuffix="K"
      />
    </group>
    <M g={boxG(3.8, 0.62, 1.15)} c="#2b123e" tex="metal" p={[0, 0.31, -0.95]} />
    <PottedPlant p={[-3.35, 0, -2.0]} s={1.08} t={t} />
    <PendantLamp p={[0, 5.2, -1.3]} t={t} shadeColor="#7d2eff" bulbColor="#fff0cc" intensity={3.6} />
    <pointLight position={[0, 3.0, 1.5]} color="#e0c8ff" intensity={3.4} distance={10} decay={2} />
  </group>
);

// ---------- Set D: Golden Google IPO Triumph Stage (2004 -> $2T+ Empire!) ----------
export const GoogleStageSet: React.FC<{ progress?: number; t?: number; confettiT?: number }> = ({ progress = 1, t = 0, confettiT = -1 }) => (
  <group>
    <RoomShell floorColor="#182b3a" floorTex="stone" wallColor="#102030" trimColor="#fbbc05" beamColor="#1a344c" width={14} depth={14} height={6.8} backZ={-5.2} />
    <group position={[0, 3.15, -4.98]}>
      <PhotoPlane src="backgrounds/googleplex.jpg" p={[0, 0, 0]} w={11.8} h={3.8} tint="#fff5cc" />
      <Trim w={11.8} h={3.8} c="#102030" />
    </group>
    <group position={[0, 2.7, -3.5]}>
      <M g={boxG(3.6, 1.1, 0.14)} c="#ffffff" tex="metal" p={[0, 0, -0.04]} />
      <LogoPlane src="logos/google.svg" p={[0, 0, 0.05]} w={0.86} h={0.86} />
      <M g={boxG(3.4, 0.09, 0.03)} c="#34a853" p={[0, -0.45, 0.05]} />
    </group>
    <group position={[0, 4.25, -3.5]}>
      <M g={boxG(4.1, 1.82, 0.14)} c="#0c1828" tex="metal" p={[0, 0, -0.05]} />
      <LiveCanvasScreen
        mode="chart_rocket"
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.86}
        h={1.62}
        accent="#34a853"
        title="GOOGLE IPO · 2004"
        subtitle="MULTI-TRILLION EMPIRE"
      />
    </group>
    <M g={boxG(3.9, 0.62, 1.15)} c="#1e3852" tex="metal" p={[0, 0.31, -0.95]} />
    {confettiT >= 0 ? <ConfettiBurst3D p={[0, 2.55, -3.95]} localT={confettiT} n={26} /> : null}
    <PottedPlant p={[-3.35, 0, -2.0]} s={1.08} t={t} />
    <PendantLamp p={[0, 5.2, -1.3]} t={t} shadeColor="#fbbc05" bulbColor="#fff8dc" intensity={3.8} />
    <pointLight position={[0, 3.0, 1.5]} color="#fff0c0" intensity={3.6} distance={10} decay={2} />
  </group>
);
