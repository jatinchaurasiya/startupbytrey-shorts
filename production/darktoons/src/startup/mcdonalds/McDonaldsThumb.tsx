// Matching 9:16 HD 2D-on-3D Thumbnail (1080x1920) for McDonald's Hot Coffee (#8).
// Crisp 2D Stella Liebeck + McDonald's Exec inside the lit 3D McDonaldsStageSet — ZERO Character3D!
// Calls all hooks unconditionally before early return (React Rules of Hooks safe!).
import React from "react";
import { AbsoluteFill } from "remotion";
import { useFonts } from "../../inkbeat/core/frame";
import { moodOf } from "../../inkbeat/core/moods";
import { View } from "../../inkbeat/core/View";
import { usePreloadTextures } from "../assets";
import { Cutout, perform2D, Redraw, useLiveSprites } from "../motion";
import type { SpriteReg } from "../motion";
import { EXEC, STELLA } from "./cast";
import { McDonaldsStageSet } from "./Sets";

const ASSETS = ["backgrounds/courthouse.jpg", "logos/mcdonalds.svg"];

export const McDonaldsThumb: React.FC = () => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSETS);

  const cam = {
    pos: [0.18, 1.96, 5.75] as [number, number, number],
    look: [0, 2.35, -2.9] as [number, number, number],
    fov: 50,
    roll: -2.2,
  };

  const reg: SpriteReg = {};
  const stella = perform2D(
    reg,
    "stella",
    STELLA,
    [{ t: -1, pose: "hold", expr: "shocked", prop: "coffee", yaw: 0.25, pos: [-1.25, 0, -1.65] }],
    0,
    1.8,
    [-1.25, 0, -1.65],
    1,
  );
  const exec = perform2D(
    reg,
    "exec",
    EXEC,
    [{ t: -1, pose: "spread", expr: "shocked", yaw: -0.25, pos: [1.28, 0, -1.68] }],
    0,
    1.8,
    [1.28, 0, -1.68],
    2,
  );
  const live = useLiveSprites(reg);

  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#14080e" }} />;

  return (
    <AbsoluteFill style={{ background: "#14080e" }}>
      <View mood={moodOf("night")} cam={cam} t={1.8} focus={[0, 1.9, -1.5]} blur={0.6} exposure={0.12} sky={false}>
        <McDonaldsStageSet
          mode="counter_jump"
          progress={1}
          t={1.8}
          bannerText="HOT COFFEE · 1992"
          screenTitle="SERVING TEMP"
          screenSub="180°–190°F"
          fromNum={130}
          toNum={190}
          unitSuffix="°F"
          sparks={false}
        />
        <Cutout sprite={stella.sprite} p={stella.pos} h={2.38} cam={cam.pos} squash={1} tilt={0} hop={0} lit={false} />
        <Cutout sprite={exec.sprite} p={exec.pos} h={2.48} cam={cam.pos} flip squash={1} tilt={0} hop={0} lit={false} />
        <Redraw ver={live.ver} done={live.done} />
      </View>

      <div style={{ position: "absolute", top: 104, left: 28, right: 28, display: "flex", flexDirection: "column", alignItems: "center", pointerEvents: "none" }}>
        <div
          style={{
            background: "#ffc72c",
            color: "#1a080c",
            fontFamily: "Poppins, Arial Black, sans-serif",
            fontWeight: 900,
            fontSize: 34,
            letterSpacing: 4,
            padding: "8px 26px",
            borderRadius: 12,
            marginBottom: 16,
            boxShadow: "0 10px 28px rgba(0,0,0,0.6)",
            transform: "rotate(-1.5deg)",
          }}
        >
          MOCKED LAWSUIT?
        </div>
        <div
          style={{
            fontFamily: "Poppins, Arial Black, sans-serif",
            fontWeight: 900,
            fontSize: 96,
            lineHeight: 1.0,
            textAlign: "center",
            color: "#ffffff",
            whiteSpace: "nowrap",
            WebkitTextStroke: "8px #1a080c",
            paintOrder: "stroke fill",
            textShadow: "0 14px 36px rgba(0,0,0,0.88)",
          }}
        >
          190°F <span style={{ color: "#ff5c47" }}>TRUTH</span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 72,
          left: 48,
          right: 48,
          textAlign: "center",
          fontFamily: "Poppins, sans-serif",
          fontWeight: 700,
          fontSize: 22,
          color: "#ffe8a8",
          letterSpacing: 2.5,
          textShadow: "0 3px 12px rgba(0,0,0,0.9)",
        }}
      >
        LIEBECK v. McDONALD&apos;S · 1994
      </div>
    </AbsoluteFill>
  );
};
