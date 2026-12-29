// Matching 9:16 HD inkbeat toon thumbnail (1080x1920) for Craigslist v2:
// SF night skyline + warm desk lamp + Craig Newmark + proper purple Craigslist peace logo + $1.03B* + bold top hook text.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Character3D, headOf } from "../../inkbeat/char/Character3D";
import { CastLight } from "../../inkbeat/core/castLight";
import { useFonts } from "../../inkbeat/core/frame";
import { moodOf } from "../../inkbeat/core/moods";
import { View } from "../../inkbeat/core/View";
import { usePreloadTextures } from "../assets";
import { CRAIG, JIM } from "./cast";
import { SFNightStudioSet } from "./Sets";

const ASSETS = ["backgrounds/sf-night.jpg", "logos/craigslist.svg"];

export const CraigslistThumb: React.FC = () => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSETS);
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#120c22" }} />;

  const cam = {
    pos: [0.22, 1.92, 5.45] as [number, number, number],
    look: [0, 2.28, -2.9] as [number, number, number],
    fov: 50,
    roll: -2.5,
  };

  return (
    <AbsoluteFill style={{ background: "#120c22" }}>
      <View mood={moodOf("night")} cam={cam} t={2.2} focus={[0, 1.75, -1.2]} blur={0.7} exposure={0.08} sky={false}>
        <SFNightStudioSet barProg={1} revSign={1} logoSign={1} />
        <Character3D
          {...CRAIG}
          position={[-0.95, 0, -1.15]}
          yaw={0.38}
          t={2.2}
          face={{ eyes: "open", mouth: "grin", brows: "raised" }}
          pose={{ armL: [8, 10], armR: [158, 18], armRFwd: 15, headTilt: -5 }}
          faceCamera={cam.pos}
        />
        <CastLight at={headOf([-0.95, 0, -1.15], CRAIG.height, CRAIG.build)} cam={cam.pos} mood={moodOf("night")} k={0.9} />
        <Character3D
          {...JIM}
          position={[0.78, 0, -1.22]}
          yaw={-0.38}
          t={2.2}
          face={{ eyes: "half", mouth: "smirk", brows: "neutral" }}
          pose={{ armL: [38, 125], armR: [38, 125], armLFwd: 45, armRFwd: 45, headTilt: 4 }}
          faceCamera={cam.pos}
        />
        <CastLight at={headOf([0.78, 0, -1.22], JIM.height, JIM.build)} cam={cam.pos} mood={moodOf("night")} k={0.85} />
      </View>

      {/* Bold top-center viral Shorts hook text */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 36,
          right: 36,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            background: "#ffe047",
            color: "#0b0714",
            fontFamily: "Poppins, Arial Black, sans-serif",
            fontWeight: 900,
            fontSize: 34,
            letterSpacing: 4,
            padding: "8px 26px",
            borderRadius: 12,
            marginBottom: 18,
            boxShadow: "0 10px 28px rgba(0,0,0,0.6)",
            transform: "rotate(-1.5deg)",
          }}
        >
          ZERO BANNER ADS
        </div>
        <div
          style={{
            fontFamily: "Poppins, Arial Black, sans-serif",
            fontWeight: 900,
            fontSize: 126,
            lineHeight: 0.96,
            textAlign: "center",
            color: "#ffffff",
            WebkitTextStroke: "9px #0b0714",
            paintOrder: "stroke fill",
            textShadow: "0 14px 36px rgba(0,0,0,0.88)",
            letterSpacing: 1,
          }}
        >
          UGLY ={" "}
          <span style={{ color: "#75f5a0" }}>$1B*</span>
        </div>
      </div>

      {/* Tiny clean estimate note at bottom safe area */}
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
          color: "#dfd7f2",
          letterSpacing: 2,
          textShadow: "0 3px 12px rgba(0,0,0,0.9)",
        }}
      >
        *AIM GROUP 2018 EST. · PRIVATE CO.
      </div>
    </AbsoluteFill>
  );
};
