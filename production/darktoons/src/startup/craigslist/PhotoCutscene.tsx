// Full-bleed real-photo B-roll cutscene with Ken-Burns zoom, pan, slight rotation, dark vignette,
// bold kinetic sticker card, and subtle film-flash accent. Keeps pacing energetic between 3D acts.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { clamp, lerp } from "../../inkbeat/util";

export type CutsceneSpec = {
  src: string;
  zoom0: number;
  zoom1: number;
  panX0: number;
  panX1: number;
  panY0: number;
  panY1: number;
  rot0?: number;
  rot1?: number;
  tint: string;
  accent: string;
  kicker: string;
  headline: string;
  sub?: string;
};

export const PhotoCutscene: React.FC<{ spec: CutsceneSpec; f: number; a: number; b: number }> = ({ spec, f, a, b }) => {
  const span = Math.max(1, b - a);
  const raw = clamp((f - a) / span, 0, 1);
  // brisk ease-out movement so every frame feels alive
  const u = 1 - Math.pow(1 - raw, 1.5);
  const zoom = lerp(spec.zoom0, spec.zoom1, u);
  const px = lerp(spec.panX0, spec.panX1, u);
  const py = lerp(spec.panY0, spec.panY1, u);
  const rot = lerp(spec.rot0 ?? 0, spec.rot1 ?? 0, u);

  // punchy spring entrance on the kinetic sticker badge
  const age = Math.max(0, f - a);
  const pop = age < 6 ? 0.65 + (age / 6) * 0.43 : age < 10 ? 1.08 - ((age - 6) / 4) * 0.08 : 1;

  return (
    <AbsoluteFill style={{ background: "#0d0918", overflow: "hidden" }}>
      <Img
        src={staticFile(spec.src)}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `translate(${px}%, ${py}%) scale(${zoom}) rotate(${rot}deg)`,
          filter: "contrast(1.12) saturate(1.18) brightness(0.84)",
        }}
      />
      {/* Color-grade tint + dramatic vignette */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 42%, transparent 22%, rgba(9,6,18,0.68) 100%)`,
        }}
      />
      <AbsoluteFill style={{ background: spec.tint, mixBlendMode: "multiply", opacity: 0.34 }} />

      {/* Animated comic/editorial cut badge centered in upper-mid safe zone */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 230,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${pop}) rotate(${lerp(-1.5, 0.8, u)}deg)`,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            background: spec.accent,
            color: "#0b0714",
            fontFamily: "Poppins, Arial Black, sans-serif",
            fontWeight: 900,
            fontSize: 28,
            letterSpacing: 4,
            padding: "8px 22px",
            borderRadius: 10,
            boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
            marginBottom: 16,
          }}
        >
          {spec.kicker}
        </div>
        <div
          style={{
            background: "rgba(12,8,22,0.82)",
            border: `5px solid ${spec.accent}`,
            borderRadius: 18,
            padding: "18px 34px",
            textAlign: "center",
            boxShadow: "0 14px 40px rgba(0,0,0,0.65)",
          }}
        >
          <div
            style={{
              fontFamily: "Poppins, Arial Black, sans-serif",
              fontWeight: 900,
              fontSize: 64,
              lineHeight: 1.04,
              color: "#ffffff",
              letterSpacing: 1.2,
            }}
          >
            {spec.headline}
          </div>
          {spec.sub ? (
            <div
              style={{
                fontFamily: "Poppins, Arial, sans-serif",
                fontWeight: 700,
                fontSize: 28,
                color: "#ffe8a3",
                marginTop: 10,
                letterSpacing: 2,
              }}
            >
              {spec.sub}
            </div>
          ) : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};
