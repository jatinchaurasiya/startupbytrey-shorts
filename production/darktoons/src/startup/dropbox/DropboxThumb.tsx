// Matching 9:16 HD inkbeat toon thumbnail (1080x1920) for Drew Houston / Dropbox short.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Character3D, headOf } from "../../inkbeat/char/Character3D";
import { CastLight } from "../../inkbeat/core/castLight";
import { useFonts } from "../../inkbeat/core/frame";
import { moodOf } from "../../inkbeat/core/moods";
import { View } from "../../inkbeat/core/View";
import { usePreloadTextures } from "../assets";
import { ARASH, DREW } from "./cast";
import { DropboxStageSet } from "./Sets";

const ASSETS = ["backgrounds/sf-night.jpg", "logos/dropbox_white.svg"];

export const DropboxThumb: React.FC = () => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSETS);
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#08132b" }} />;

  const cam = {
    pos: [0.22, 1.92, 5.45] as [number, number, number],
    look: [0, 2.28, -2.9] as [number, number, number],
    fov: 50,
    roll: -2.5,
  };

  return (
    <AbsoluteFill style={{ background: "#08132b" }}>
      <View mood={moodOf("night")} cam={cam} t={1.8} focus={[0, 1.75, -1.2]} blur={0.7} exposure={0.1} sky={false}>
        <DropboxStageSet barProg={1} logoSign={1} valSign={1} mode="counter_jump" progress={1} t={1.8} confettiT={-1} />
        <Character3D
          {...DREW}
          position={[-0.95, 0, -1.15]}
          yaw={0.36}
          t={1.8}
          face={{ eyes: "open", mouth: "grin", brows: "raised" }}
          pose={{ armL: [8, 10], armR: [158, 18], armRFwd: 15, headTilt: -5 }}
          hold="camera"
          holdSide="R"
          faceCamera={cam.pos}
        />
        <CastLight at={headOf([-0.95, 0, -1.15], DREW.height, DREW.build)} cam={cam.pos} mood={moodOf("night")} k={0.92} />
        <Character3D
          {...ARASH}
          position={[0.78, 0, -1.22]}
          yaw={-0.36}
          t={1.8}
          face={{ eyes: "wide", mouth: "o", brows: "raised" }}
          pose={{ armL: [38, 125], armR: [38, 125], armLFwd: 45, armRFwd: 45, headTilt: 4 }}
          faceCamera={cam.pos}
        />
        <CastLight at={headOf([0.78, 0, -1.22], ARASH.height, ARASH.build)} cam={cam.pos} mood={moodOf("night")} k={0.88} />
      </View>

      <div style={{ position: "absolute", top: 108, left: 28, right: 28, display: "flex", flexDirection: "column", alignItems: "center", pointerEvents: "none" }}>
        <div
          style={{
            background: "#ffe047", color: "#061530",
            fontFamily: "Poppins, Arial Black, sans-serif", fontWeight: 900, fontSize: 34,
            letterSpacing: 4, padding: "8px 26px", borderRadius: 12, marginBottom: 18,
            boxShadow: "0 10px 28px rgba(0,0,0,0.6)", transform: "rotate(-1.5deg)",
          }}
        >
          FAKE DEMO VIDEO
        </div>
        <div
          style={{
            fontFamily: "Poppins, Arial Black, sans-serif", fontWeight: 900, fontSize: 104,
            lineHeight: 1.0, textAlign: "center", color: "#ffffff",
            whiteSpace: "nowrap",
            WebkitTextStroke: "8px #061530", paintOrder: "stroke fill",
            textShadow: "0 14px 36px rgba(0,0,0,0.88)", letterSpacing: 0.5,
          }}
        >
          5K → <span style={{ color: "#75f5a0" }}>75,000</span>
        </div>
      </div>

      <div
        style={{
          position: "absolute", bottom: 72, left: 48, right: 48, textAlign: "center",
          fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 22,
          color: "#cfe4ff", letterSpacing: 2.5, textShadow: "0 3px 12px rgba(0,0,0,0.9)",
        }}
      >
        DREW HOUSTON · DROPBOX 2008
      </div>
    </AbsoluteFill>
  );
};
