// Matching 9:16 HD 2D-on-3D Thumbnail (1080x1920) for Yahoo vs Excite / Google (#14).
// Crisp 2D Larry Page + Terry Semel inside lit 3D YahooStageSet — ZERO Character3D!
import React from "react";
import { AbsoluteFill } from "remotion";
import { useFonts } from "../../inkbeat/core/frame";
import { moodOf } from "../../inkbeat/core/moods";
import { View } from "../../inkbeat/core/View";
import { usePreloadTextures } from "../assets";
import { Cutout, perform2D, Redraw, useLiveSprites } from "../motion";
import type { SpriteReg } from "../motion";
import { LARRY, TERRY } from "./cast";
import { YahooStageSet } from "./Sets";

const ASSETS = [
  "backgrounds/sf-night.jpg",
  "logos/google_white.svg",
  "logos/yahoo_white.svg",
];

export const YahooThumb: React.FC = () => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSETS);

  const cam = {
    pos: [0.22, 1.96, 5.72] as [number, number, number],
    look: [0, 2.35, -2.8] as [number, number, number],
    fov: 50,
    roll: -2.2,
  };

  // Unconditional hooks before any early return!
  const reg: SpriteReg = {};
  const larry = perform2D(
    reg,
    "larry",
    LARRY,
    [{ t: -1, pose: "hold", expr: "smug", prop: "paper", yaw: 0.25, pos: [-1.22, 0, -1.65] }],
    0,
    1.8,
    [-1.22, 0, -1.65],
    1,
  );
  const terry = perform2D(
    reg,
    "terry",
    TERRY,
    [{ t: -1, pose: "shrug", expr: "shocked", yaw: -0.25, pos: [1.26, 0, -1.68] }],
    0,
    1.8,
    [1.26, 0, -1.68],
    2,
  );
  const live = useLiveSprites(reg);

  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#140822" }} />;

  return (
    <AbsoluteFill style={{ background: "#140822" }}>
      <View mood={moodOf("night")} cam={cam} t={1.8} focus={[0, 1.9, -1.5]} blur={0.6} exposure={0.16} sky={false}>
        <YahooStageSet progress={1} t={1.8} />
        <Cutout sprite={larry.sprite} p={larry.pos} h={2.42} cam={cam.pos} squash={1} tilt={0} hop={0} lit={false} />
        <Cutout sprite={terry.sprite} p={terry.pos} h={2.38} cam={cam.pos} flip squash={1} tilt={0} hop={0} lit={false} />
        <Redraw ver={live.ver} done={live.done} />
      </View>

      <div style={{ position: "absolute", top: 104, left: 28, right: 28, display: "flex", flexDirection: "column", alignItems: "center", pointerEvents: "none" }}>
        <div
          style={{
            background: "#ea4335",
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
          $750K → $2T
        </div>
        <div
          style={{
            fontFamily: "Poppins, Arial Black, sans-serif",
            fontWeight: 900,
            fontSize: 88,
            lineHeight: 1.0,
            textAlign: "center",
            color: "#fbbc05",
            whiteSpace: "nowrap",
            WebkitTextStroke: "8px #140822",
            paintOrder: "stroke fill",
            textShadow: "0 14px 36px rgba(0,0,0,0.88)",
          }}
        >
          WRONG <span style={{ color: "#ffffff" }}>NO</span>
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
        EXCITE · YAHOO · GOOGLE
      </div>
    </AbsoluteFill>
  );
};
