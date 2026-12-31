// Dressed, living 3D sets for McDonald's Hot Coffee (#8) — built for crisp 2D hand-drawn Cutout characters!
//   Set A: DriveThruSet      — golden-hour 1992 Albuquerque diner/drive-thru counter + giant steaming HotCoffeeCup3D + live 180-190°F screen
//   Set B: CourtroomSet      — warm wood-paneled 1994 courtroom (real U.S. Courthouse backdrop + giant live jury screen + outer flying complaints)
//   Set C: McDonaldsStageSet — dark crimson/gold stage (official Golden Arches banner + giant steaming cup + live counter/verdict chart)
import React from "react";
import { boxG, coreMat, cylG, Label, M, Smoke, sphG } from "../../inkbeat/core/kit";
import type { V3 } from "../../inkbeat/types";
import { LogoPlane, PhotoPlane } from "../assets";
import {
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

/** Iconic steaming red/yellow coffee cup prop with live warning glow & rising cartoon steam! */
export const HotCoffeeCup3D: React.FC<{ p: V3; s?: number; t?: number; steam?: boolean }> = ({
  p,
  s = 1,
  t = 0,
  steam = true,
}) => (
  <group position={p} scale={s}>
    {/* Red/white tapered paper cup */}
    <M g={cylG(0.28, 0.21, 0.62, 22)} c="#f7f2e8" tex="plaster" p={[0, 0.31, 0]} />
    <M g={cylG(0.265, 0.24, 0.24, 22)} c="#da291c" p={[0, 0.33, 0]} />
    <M g={cylG(0.27, 0.265, 0.06, 22)} c="#ffc72c" p={[0, 0.45, 0]} />
    {/* Black plastic sip lid */}
    <M g={cylG(0.305, 0.305, 0.07, 22)} c="#202026" tex="metal" p={[0, 0.64, 0]} />
    <M g={cylG(0.28, 0.295, 0.06, 22)} c="#18181d" tex="metal" p={[0, 0.69, 0]} />
    {/* Glowing heat ring / warning indicator */}
    <mesh
      geometry={sphG(0.048, 10)}
      material={coreMat(Math.floor(t * 7) % 2 === 0 ? "#ff4b2b" : "#ff9900", 1.45)}
      position={[0.24, 0.52, 0.16]}
    />
    {/* Rising soft white steam puffs */}
    {steam ? <Smoke p={[0, 0.74, 0]} s={0.14} t={t} n={4} color="#f5efe6" /> : null}
  </group>
);

// ---------- Set A: 1992 Albuquerque Drive-Thru / Diner Counter (golden hour!) ----------
export const DriveThruSet: React.FC<{
  mode?: LiveScreenMode;
  progress?: number;
  t?: number;
  screenTitle?: string;
  screenSub?: string;
  fromNum?: number;
  toNum?: number;
}> = ({
  mode = "counter_jump",
  progress = 1,
  t = 0,
  screenTitle = "SERVING TEMP (°F)",
  screenSub = "180°–190°F = 3RD-DEGREE BURNS",
  fromNum = 130,
  toNum = 190,
}) => (
  <group>
    <RoomShell floorColor="#9c7a56" wallColor="#f5e6cb" trimColor="#8a1c14" beamColor="#543828" width={11.5} depth={11.5} height={6.2} backZ={-3.5} />
    {/* Official McDonald's red & gold menu/logo plaque */}
    <group position={[-1.45, 2.88, -3.28]}>
      <M g={boxG(1.72, 1.55, 0.08)} c="#da291c" tex="metal" p={[0, 0, 0]} />
      <LogoPlane src="logos/mcdonalds.svg" p={[0, 0.16, 0.05]} w={0.96} h={0.84} />
      <Label text="ALBUQUERQUE · 1992" p={[0, -0.48, 0.05]} w={1.58} h={0.26} fg="#ffc72c" bg="none" font={0.44} />
    </group>
    {/* Live temperature gauge / warning display */}
    <group position={[1.38, 2.88, -3.3]}>
      <M g={boxG(3.25, 1.95, 0.1)} c="#1c0d0d" tex="metal" p={[0, 0, -0.02]} />
      <LiveCanvasScreen
        mode={mode}
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.02}
        h={1.74}
        accent="#ff5c38"
        title={screenTitle}
        subtitle={screenSub}
        fromNum={fromNum}
        toNum={toNum}
        unitSuffix="°F"
      />
    </group>
    <PottedPlant p={[3.4, 0, -2.75]} s={1.08} t={t} />
    <PottedPlant p={[-3.3, 0, -2.6]} s={1.0} t={t} />
    <PendantLamp p={[0, 4.35, -0.9]} t={t} shadeColor="#da291c" bulbColor="#ffe8b0" intensity={3.3} />
    {/* Service counter */}
    <M g={boxG(4.2, 0.16, 1.38)} c="#d9c6a8" tex="plaster" p={[0, 0.85, -0.82]} />
    <M g={boxG(4.1, 0.8, 1.25)} c="#a82018" tex="metal" p={[0, 0.4, -0.82]} />
    {/* Giant steaming coffee cup front-and-center */}
    <HotCoffeeCup3D p={[0.02, 0.93, -0.76]} s={1.15} t={t} />
    <Label text="HOT!" p={[-0.78, 1.05, -0.62]} w={0.78} h={0.32} fg="#ffffff" bg="#da291c" font={0.62} stamp />
  </group>
);

// ---------- Set B: Dramatic 1994 Wood-Paneled Courtroom (real U.S. Courthouse backdrop!) ----------
export const CourtroomSet: React.FC<{
  mode?: LiveScreenMode;
  progress?: number;
  t?: number;
  screenTitle?: string;
  screenSub?: string;
  fromNum?: number;
  toNum?: number;
  unitPrefix?: string;
  unitSuffix?: string;
  flyingPapers?: boolean;
}> = ({
  mode = "chart_rocket",
  progress = 0.9,
  t = 0,
  screenTitle = "700+ PRIOR COMPLAINTS",
  screenSub = "1994 TRIAL · ALBUQUERQUE",
  fromNum = 0,
  toNum = 700,
  unitPrefix = "",
  unitSuffix = "+",
  flyingPapers = false,
}) => (
  <group>
    <RoomShell floorColor="#5c4230" wallColor="#3a2820" trimColor="#c9a24e" beamColor="#261912" width={12.5} depth={12.5} height={6.5} backZ={-3.8} />
    {/* Real U.S. Courthouse photo plate behind the bench */}
    <group position={[0, 3.15, -3.62]}>
      <PhotoPlane src="backgrounds/courthouse.jpg" p={[0, 0, 0]} w={9.2} h={3.3} tint="#ffe8cc" crop={{ sy: 0.78, oy: 0.14 }} />
      <Trim w={9.2} h={3.3} c="#2e1d14" />
    </group>
    {/* Live evidence / jury verdict display */}
    <group position={[0, 2.95, -3.28]}>
      <M g={boxG(3.65, 2.02, 0.1)} c="#140e12" tex="metal" p={[0, 0, -0.02]} />
      <LiveCanvasScreen
        mode={mode}
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.42}
        h={1.82}
        accent="#ffc72c"
        title={screenTitle}
        subtitle={screenSub}
        fromNum={fromNum}
        toNum={toNum}
        unitPrefix={unitPrefix}
        unitSuffix={unitSuffix}
      />
    </group>
    {/* Flying complaint folders tucked cleanly to the outer left so chart stays 100% readable */}
    {flyingPapers ? <FlyingPapers3D p={[-2.55, 1.35, -2.1]} t={t} n={7} color="#f8f2e4" accent="#da291c" spread={1.2} /> : null}
    <PendantLamp p={[0, 4.6, -1.0]} t={t} shadeColor="#c9a24e" bulbColor="#ffe8b8" intensity={3.5} />
    {/* Heavy mahogany courtroom desk / judge bench */}
    <M g={boxG(4.5, 0.18, 1.45)} c="#5a3320" tex="wood" p={[0, 0.84, 0.08]} />
    <M g={boxG(4.3, 0.78, 1.25)} c="#462618" tex="wood" p={[0, 0.39, 0.08]} />
    {/* Evidence cup on bench */}
    <HotCoffeeCup3D p={[0.0, 0.93, 0.14]} s={0.78} t={t} steam />
    <pointLight position={[0, 3.0, 1.6]} color="#ffe0b0" intensity={3.1} distance={9} decay={2} />
  </group>
);

// ---------- Set C: Saturated Crimson/Gold Stage (Hook & Seamless Loop!) ----------
export const McDonaldsStageSet: React.FC<{
  mode?: LiveScreenMode;
  progress?: number;
  t?: number;
  bannerText?: string;
  screenTitle?: string;
  screenSub?: string;
  fromNum?: number;
  toNum?: number;
  unitPrefix?: string;
  unitSuffix?: string;
  sparks?: boolean;
}> = ({
  mode = "counter_jump",
  progress = 1,
  t = 0,
  bannerText = "HOT COFFEE · 1992",
  screenTitle = "SERVING TEMP (°F)",
  screenSub = "180°–190°F (82°–88°C)",
  fromNum = 130,
  toNum = 190,
  unitPrefix = "",
  unitSuffix = "°F",
  sparks = true,
}) => (
  <group>
    <RoomShell floorColor="#1c0d14" floorTex="stone" wallColor="#14080e" trimColor="#ffc72c" beamColor="#261018" width={14} depth={14} height={6.8} backZ={-5.2} />
    {/* Real courthouse photo tint-lit in the deep background */}
    <group position={[0, 3.25, -4.98]}>
      <PhotoPlane src="backgrounds/courthouse.jpg" p={[0, 0, 0]} w={11.8} h={3.9} tint="#ff9b85" crop={{ sy: 0.72, oy: 0.16 }} />
      <Trim w={11.8} h={3.9} c="#14060c" />
    </group>
    {/* Official McDonald's red & Golden Arches banner */}
    <group position={[0, 2.75, -3.5]}>
      <M g={boxG(4.4, 1.14, 0.14)} c="#da291c" tex="metal" p={[0, 0, -0.04]} />
      <LogoPlane src="logos/mcdonalds.svg" p={[-1.42, 0, 0.05]} w={0.86} h={0.76} />
      <Label text={bannerText} p={[0.45, 0, 0.05]} w={2.75} h={0.56} fg="#ffc72c" bg="none" font={0.48} />
    </group>
    {/* Giant live screen (180°–190°F temperature OR $2.7M verdict!) */}
    <group position={[0, 4.25, -3.5]}>
      <M g={boxG(4.0, 1.82, 0.14)} c="#18080e" tex="metal" p={[0, 0, -0.05]} />
      <LiveCanvasScreen
        mode={mode}
        progress={progress}
        t={t}
        p={[0, 0, 0.04]}
        w={3.76}
        h={1.62}
        accent="#ffc72c"
        title={screenTitle}
        subtitle={screenSub}
        fromNum={fromNum}
        toNum={toNum}
        unitPrefix={unitPrefix}
        unitSuffix={unitSuffix}
      />
      {sparks ? <SparkBurst3D p={[1.65, -0.45, 0.35]} t={t} active color="#ffc72c" n={12} /> : null}
    </group>
    {/* Podium + giant steaming coffee cup right between our 2D characters */}
    <M g={boxG(3.8, 0.62, 1.15)} c="#2b0f16" tex="metal" p={[0, 0.31, -0.95]} />
    <HotCoffeeCup3D p={[0, 0.62, -0.95]} s={1.18} t={t} steam />
    <PottedPlant p={[-3.25, 0, -1.9]} s={1.05} t={t} />
    <PendantLamp p={[0, 5.2, -1.3]} t={t} shadeColor="#da291c" bulbColor="#ffd89a" intensity={3.5} />
    <pointLight position={[0, 3.0, 1.4]} color="#ffc898" intensity={3.5} distance={9} decay={2} />
  </group>
);
