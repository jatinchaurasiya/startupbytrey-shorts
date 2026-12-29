// Matching 9:16 HD inkbeat toon thumbnail (1080x1920) for Tim Berners-Lee / World Wide Web short.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Character3D, headOf } from "../../inkbeat/char/Character3D";
import { CastLight } from "../../inkbeat/core/castLight";
import { useFonts } from "../../inkbeat/core/frame";
import { moodOf } from "../../inkbeat/core/moods";
import { View } from "../../inkbeat/core/View";
import { usePreloadTextures } from "../assets";
import { DIRECTOR, TIM } from "./cast";
import { WebGlobeStageSet } from "./Sets";

const ASSETS = ["backgrounds/earth-night.jpg"];

export const WebThumb: React.FC = () => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSETS);
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#091224" }} />;

  const cam = {
    pos: [0.22, 1.92, 5.45] as [number, number, number],
    look: [0, 2.28, -2.9] as [number, number, number],
    fov: 50,
    roll: -2.5,
  };

  return (
    <AbsoluteFill style={{ background: "#091224" }}>
      <View mood={moodOf("night")} cam={cam} t={1.8} focus={[0, 1.75, -1.2]} blur={0.7} exposure={0.1} sky={false}>
        <WebGlobeStageSet barProg={1} logoSign={1} valSign={1} />
        <Character3D
          {...TIM}
          position={[-0.95, 0, -1.15]}
          yaw={0.36}
          t={1.8}
          face={{ eyes: "open", mouth: "grin", brows: "raised" }}
          pose={{ armL: [8, 10], armR: [158, 18], armRFwd: 15, headTilt: -5 }}
          faceCamera={cam.pos}
        />
        <CastLight at={headOf([-0.95, 0, -1.15], TIM.height, TIM.build)} cam={cam.pos} mood={moodOf("night")} k={0.92} />
        <Character3D
          {...DIRECTOR}
          position={[0.82, 0, -1.22]}
          yaw={-0.36}
          t={1.8}
          face={{ eyes: "open", mouth: "smile", brows: "neutral" }}
          pose={{ armL: [38, 125], armR: [38, 125], armLFwd: 45, armRFwd: 45, headTilt: 4 }}
          faceCamera={cam.pos}
        />
        <CastLight at={headOf([0.82, 0, -1.22], DIRECTOR.height, DIRECTOR.build)} cam={cam.pos} mood={moodOf("night")} k={0.88} />
      </View>

      <div style={{ position: "absolute", top: 108, left: 28, right: 28, display: "flex", flexDirection: "column", alignItems: "center", pointerEvents: "none" }}>
        <div
          style={{
            background: "#75f5a0", color: "#091224",
            fontFamily: "Poppins, Arial Black, sans-serif", fontWeight: 900, fontSize: 34,
            letterSpacing: 4, padding: "8px 26px", borderRadius: 12, marginBottom: 18,
            boxShadow: "0 10px 28px rgba(0,0,0,0.6)", transform: "rotate(-1.5deg)",
          }}
        >
          NO PATENT · $0.00
        </div>
        <div
          style={{
            fontFamily: "Poppins, Arial Black, sans-serif", fontWeight: 900, fontSize: 100,
            lineHeight: 1.0, textAlign: "center", color: "#ffffff",
            whiteSpace: "nowrap",
            WebkitTextStroke: "8px #091224", paintOrder: "stroke fill",
            textShadow: "0 14px 36px rgba(0,0,0,0.88)", letterSpacing: 0.5,
          }}
        >
          GAVE IT <span style={{ color: "#ffe047" }}>FREE</span>
        </div>
      </div>

      <div
        style={{
          position: "absolute", bottom: 72, left: 48, right: 48, textAlign: "center",
          fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 22,
          color: "#cfe4ff", letterSpacing: 2.5, textShadow: "0 3px 12px rgba(0,0,0,0.9)",
        }}
      >
        WORLD WIDE WEB · CERN 1993
      </div>
    </AbsoluteFill>
  );
};
