// Matching 9:16 HD 2D-on-3D Thumbnail (1080x1920) for Airbnb Cereal Boxes (#11).
// Crisp 2D Brian Chesky vs shocked Paul Graham behind Obama O's & Cap'n McCain's — ZERO Character3D!
import React from "react";
import { AbsoluteFill } from "remotion";
import { useFonts } from "../../inkbeat/core/frame";
import { moodOf } from "../../inkbeat/core/moods";
import { View } from "../../inkbeat/core/View";
import { usePreloadTextures } from "../assets";
import { Cutout, perform2D, Redraw, useLiveSprites } from "../motion";
import type { SpriteReg } from "../motion";
import { BRIAN, PG } from "./cast";
import { AirbnbStageSet } from "./Sets";

const ASSETS = ["backgrounds/sf-night.jpg", "logos/airbnb_white.svg"];

export const AirbnbThumb: React.FC = () => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSETS);

  const cam = {
    pos: [0.18, 1.96, 5.75] as [number, number, number],
    look: [0, 2.35, -2.9] as [number, number, number],
    fov: 50,
    roll: -2.2,
  };

  // Unconditional hooks before any early return
  const reg: SpriteReg = {};
  const brian = perform2D(
    reg,
    "brian",
    BRIAN,
    [{ t: -1, pose: "cheer", expr: "happy", yaw: 0.25, pos: [-1.25, 0, -1.65] }],
    0,
    1.8,
    [-1.25, 0, -1.65],
    1,
  );
  const pg = perform2D(
    reg,
    "pg",
    PG,
    [{ t: -1, pose: "spread", expr: "shocked", yaw: -0.25, pos: [1.28, 0, -1.68] }],
    0,
    1.8,
    [1.28, 0, -1.68],
    2,
  );
  const live = useLiveSprites(reg);

  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#0e1224" }} />;

  return (
    <AbsoluteFill style={{ background: "#0e1224" }}>
      <View mood={moodOf("night")} cam={cam} t={1.8} focus={[0, 1.9, -1.5]} blur={0.6} exposure={0.12} sky={false}>
        <AirbnbStageSet mode="counter_jump" progress={1} t={1.8} confettiT={-1} screenTitle="SOLD @ $40/BOX" screenSub="SAVED AIRBNB" />
        <Cutout sprite={brian.sprite} p={brian.pos} h={2.4} cam={cam.pos} squash={1} tilt={0} hop={0} lit={false} />
        <Cutout sprite={pg.sprite} p={pg.pos} h={2.48} cam={cam.pos} flip squash={1} tilt={0} hop={0} lit={false} />
        <Redraw ver={live.ver} done={live.done} />
      </View>

      <div style={{ position: "absolute", top: 104, left: 28, right: 28, display: "flex", flexDirection: "column", alignItems: "center", pointerEvents: "none" }}>
        <div
          style={{
            background: "#ff5a5f",
            color: "#ffffff",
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
          BROKE FOUNDERS
        </div>
        <div
          style={{
            fontFamily: "Poppins, Arial Black, sans-serif",
            fontWeight: 900,
            fontSize: 98,
            lineHeight: 1.0,
            textAlign: "center",
            color: "#ffe047",
            whiteSpace: "nowrap",
            WebkitTextStroke: "8px #0e1224",
            paintOrder: "stroke fill",
            textShadow: "0 14px 36px rgba(0,0,0,0.88)",
          }}
        >
          $40 <span style={{ color: "#ffffff" }}>CEREAL</span>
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
        AIRBNB · Y COMBINATOR 2008
      </div>
    </AbsoluteFill>
  );
};
