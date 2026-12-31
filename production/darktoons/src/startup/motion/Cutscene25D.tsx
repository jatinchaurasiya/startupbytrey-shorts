// Next-gen 2.5D story-matched motion-graphics cutaways & shot transitions (replaces flat static PhotoCutscene).
// 6 distinct visual modes so cutaways literally illustrate the script instead of repeating one card layout:
//   1. parallaxPhoto    — multi-layer 2.5D photo with light leak, floating 3D-tilted callout, animated highlighter underline
//   2. routeMap         — animated glowing dashed travel/expansion route between two real locations
//   3. counterExplosion — live spinning big number counter + shockwave rings + flying notification toasts
//   4. receiptCard      — 3D tilted document/email/press clipping with animated yellow highlighter + red ink stamp slam
//   5. splitCompare     — animated before-vs-after diagonal/vertical comparison screen
//   6. kineticImpact    — punchy 0.6-1.4s comic/editorial impact frame for 1-3 word punchlines ("IT CRASHED.", "ZERO ADS.")
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { clamp, lerp } from "../../inkbeat/util";

export type Cut25DParallax = {
  kind: "parallaxPhoto";
  src: string;
  kicker: string;
  headline: string;
  sub?: string;
  accent: string;
  tint?: string;
  dir?: "in" | "out" | "panLeft" | "panRight";
};

export type Cut25DRoute = {
  kind: "routeMap";
  bgSrc?: string;
  fromLabel: string;
  toLabel: string;
  kicker: string;
  headline: string;
  accent: string;
};

export type Cut25DCounter = {
  kind: "counterExplosion";
  bgSrc?: string;
  kicker: string;
  fromNum: number;
  toNum: number;
  prefix?: string;
  suffix?: string;
  /** Disable comma formatting (for years like 2012). */
  plainNumber?: boolean;
  sub: string;
  accent: string;
  toasts?: string[];
};

export type Cut25DReceipt = {
  kind: "receiptCard";
  bgSrc?: string;
  header: string;
  quote: string;
  highlight: string;
  stamp?: string;
  stampColor?: string;
  accent: string;
};

export type Cut25DSplit = {
  kind: "splitCompare";
  leftLabel: string;
  leftVal: string;
  leftColor: string;
  rightLabel: string;
  rightVal: string;
  rightColor: string;
  kicker: string;
};

export type Cut25DImpact = {
  kind: "kineticImpact";
  word: string;
  sub?: string;
  bgColor: string;
  accent: string;
};

export type Cutscene25DSpec =
  | Cut25DParallax
  | Cut25DRoute
  | Cut25DCounter
  | Cut25DReceipt
  | Cut25DSplit
  | Cut25DImpact;

const easeOutBack = (x: number): number => {
  const u = clamp(x, 0, 1) - 1;
  return 1 + 2.7 * u * u * u + 1.7 * u * u;
};

export const Cutscene25D: React.FC<{ spec: Cutscene25DSpec; f: number; a: number; b: number }> = ({ spec, f, a, b }) => {
  const span = Math.max(1, b - a);
  const age = Math.max(0, f - a);
  const raw = clamp(age / span, 0, 1);
  const u = 1 - Math.pow(1 - raw, 1.6);
  const enter = easeOutBack(clamp(age / 10, 0, 1));

  if (spec.kind === "parallaxPhoto") {
    const dir = spec.dir ?? "in";
    const zoom = dir === "out" ? lerp(1.26, 1.06, u) : lerp(1.06, 1.24, u);
    const px = dir === "panLeft" ? lerp(4, -4, u) : dir === "panRight" ? lerp(-4, 4, u) : lerp(-2.5, 2.5, u);
    const py = lerp(2, -2, u);
    const rot = lerp(-1.1, 0.9, u);
    const barW = clamp((age - 6) / 14, 0, 1) * 100;

    return (
      <AbsoluteFill style={{ background: "#070b16", overflow: "hidden" }}>
        <Img
          src={staticFile(spec.src)}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `translate(${px}%, ${py}%) scale(${zoom}) rotate(${rot}deg)`,
            filter: "contrast(1.14) saturate(1.2) brightness(0.84)",
          }}
        />
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at ${lerp(35, 65, u)}% 38%, transparent 18%, rgba(7,10,20,0.74) 100%)`,
          }}
        />
        {spec.tint ? <AbsoluteFill style={{ background: spec.tint, mixBlendMode: "multiply", opacity: 0.3 }} /> : null}
        {/* Sweeping cinematic light streak across foreground */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(115deg, transparent ${lerp(-20, 75, u)}%, rgba(255,255,255,0.12) ${lerp(0, 95, u)}%, transparent ${lerp(20, 115, u)}%)`,
            pointerEvents: "none",
          }}
        />
        {/* 2.5D floating lower-upper card (stays inside mobile safe zone, right rail clear) */}
        <div
          style={{
            position: "absolute",
            left: 52,
            right: 120,
            top: 255,
            transform: `perspective(900px) rotateY(${lerp(-8, 4, u)}deg) translateY(${lerp(42, 0, enter)}px) scale(${lerp(0.82, 1, enter)})`,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              display: "inline-block",
              background: spec.accent,
              color: "#080d1a",
              fontFamily: "Poppins, Arial Black, sans-serif",
              fontWeight: 900,
              fontSize: 26,
              letterSpacing: 3.5,
              padding: "7px 20px",
              borderRadius: 8,
              marginBottom: 14,
              boxShadow: "0 8px 22px rgba(0,0,0,0.45)",
            }}
          >
            {spec.kicker}
          </div>
          <div
            style={{
              background: "rgba(9,13,26,0.84)",
              borderLeft: `10px solid ${spec.accent}`,
              borderRadius: 14,
              padding: "18px 26px",
              boxShadow: "0 18px 42px rgba(0,0,0,0.62)",
            }}
          >
            <div
              style={{
                fontFamily: "Poppins, Arial Black, sans-serif",
                fontWeight: 900,
                fontSize: 58,
                lineHeight: 1.05,
                color: "#ffffff",
              }}
            >
              {spec.headline}
            </div>
            <div style={{ height: 6, width: `${barW}%`, background: spec.accent, borderRadius: 4, marginTop: 10 }} />
            {spec.sub ? (
              <div
                style={{
                  fontFamily: "Poppins, Arial, sans-serif",
                  fontWeight: 700,
                  fontSize: 27,
                  color: "#ffe8a3",
                  marginTop: 10,
                  letterSpacing: 1.5,
                }}
              >
                {spec.sub}
              </div>
            ) : null}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (spec.kind === "routeMap") {
    const prog = clamp(age / Math.max(12, span * 0.72), 0, 1);
    const dotX = lerp(180, 820, prog);
    const dotY = lerp(960, 740, prog) - Math.sin(prog * Math.PI) * 140;
    return (
      <AbsoluteFill style={{ background: "#08142b", overflow: "hidden" }}>
        {spec.bgSrc ? (
          <Img
            src={staticFile(spec.bgSrc)}
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${lerp(1.08, 1.22, u)})`,
              opacity: 0.38,
              filter: "saturate(1.2) contrast(1.15)",
            }}
          />
        ) : null}
        {/* Subtle technical grid */}
        <AbsoluteFill
          style={{
            backgroundImage:
              "linear-gradient(rgba(110,180,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(110,180,255,0.12) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <path
            d="M 180 960 Q 500 660 820 740"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="10"
            strokeDasharray="18 16"
          />
          <path
            d="M 180 960 Q 500 660 820 740"
            fill="none"
            stroke={spec.accent}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={lerp(900, 0, prog)}
          />
          <circle cx={180} cy={960} r={22} fill={spec.accent} stroke="#ffffff" strokeWidth="6" />
          <circle cx={820} cy={740} r={22} fill="#75f5a0" stroke="#ffffff" strokeWidth="6" />
          {/* Moving pulse traveler */}
          <circle cx={dotX} cy={dotY} r={30} fill={spec.accent} opacity={0.35} />
          <circle cx={dotX} cy={dotY} r={14} fill="#ffffff" />
        </svg>
        <div style={{ position: "absolute", left: 100, top: 1000, background: "#09142b", border: `3px solid ${spec.accent}`, color: "#ffffff", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 30, padding: "8px 18px", borderRadius: 10 }}>
          {spec.fromLabel}
        </div>
        <div style={{ position: "absolute", right: 120, top: 650, background: "#09142b", border: "3px solid #75f5a0", color: "#75f5a0", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 30, padding: "8px 18px", borderRadius: 10 }}>
          {spec.toLabel}
        </div>
        <div style={{ position: "absolute", left: 56, right: 130, top: 260, transform: `scale(${enter})` }}>
          <div style={{ display: "inline-block", background: spec.accent, color: "#081226", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 26, letterSpacing: 3, padding: "6px 18px", borderRadius: 8 }}>
            {spec.kicker}
          </div>
          <div style={{ marginTop: 12, fontFamily: "Poppins, Arial Black, sans-serif", fontWeight: 900, fontSize: 62, color: "#ffffff", textShadow: "0 8px 26px rgba(0,0,0,0.8)" }}>
            {spec.headline}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (spec.kind === "counterExplosion") {
    const countU = 1 - Math.pow(1 - clamp(age / Math.max(14, span * 0.65), 0, 1), 2.4);
    const val = Math.round(lerp(spec.fromNum, spec.toNum, countU));
    const numStr = spec.plainNumber ? String(val) : val.toLocaleString("en-US");
    const display = `${spec.prefix ?? ""}${numStr}${spec.suffix ?? ""}`;
    const ringScale = lerp(0.5, 2.3, raw);
    const ringOp = (1 - raw) * 0.45;
    const toasts = spec.toasts ?? ["+1,420 signups", "+8,900 waitlist", "TRENDING #1"];

    return (
      <AbsoluteFill style={{ background: "#061024", overflow: "hidden", alignItems: "center", justifyContent: "center" }}>
        {spec.bgSrc ? (
          <Img
            src={staticFile(spec.bgSrc)}
            style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", opacity: 0.25, transform: `scale(${lerp(1.05, 1.25, u)})` }}
          />
        ) : null}
        {/* Expanding radial shockwave ring */}
        <div
          style={{
            position: "absolute",
            width: 520,
            height: 520,
            borderRadius: "50%",
            border: `10px solid ${spec.accent}`,
            transform: `scale(${ringScale})`,
            opacity: ringOp,
          }}
        />
        <div style={{ position: "relative", textAlign: "center", padding: "0 60px", marginTop: -120 }}>
          <div style={{ display: "inline-block", background: spec.accent, color: "#061024", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 28, letterSpacing: 4, padding: "8px 22px", borderRadius: 10 }}>
            {spec.kicker}
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: "Poppins, Arial Black, sans-serif",
              fontWeight: 900,
              fontSize: 122,
              lineHeight: 1.0,
              color: "#75f5a0",
              WebkitTextStroke: "6px #041020",
              paintOrder: "stroke fill",
              transform: `scale(${lerp(0.85, 1.06, enter)})`,
              textShadow: "0 14px 36px rgba(0,0,0,0.75)",
            }}
          >
            {display}
          </div>
          <div style={{ marginTop: 14, fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 34, color: "#ffffff", letterSpacing: 2 }}>
            {spec.sub}
          </div>
        </div>
        {/* Staggered flying notification toast cards */}
        {toasts.map((msg, idx) => {
          const tAge = Math.max(0, age - (idx * 6 + 4));
          const tIn = easeOutBack(clamp(tAge / 8, 0, 1));
          if (tAge <= 0) return null;
          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: idx % 2 === 0 ? 70 : 310,
                top: 1060 + idx * 96,
                background: "rgba(12,24,48,0.92)",
                border: `3px solid ${spec.accent}`,
                borderRadius: 14,
                padding: "12px 24px",
                color: "#ffffff",
                fontFamily: "Poppins, sans-serif",
                fontWeight: 800,
                fontSize: 26,
                transform: `translateY(${lerp(36, 0, tIn)}px) scale(${tIn})`,
                boxShadow: "0 12px 28px rgba(0,0,0,0.55)",
              }}
            >
              🔔 {msg}
            </div>
          );
        })}
      </AbsoluteFill>
    );
  }

  if (spec.kind === "receiptCard") {
    const hlW = clamp((age - 8) / 14, 0, 1) * 100;
    const stampAge = Math.max(0, age - 14);
    const stampScale = stampAge > 0 ? lerp(2.2, 1, clamp(stampAge / 6, 0, 1)) : 0;
    return (
      <AbsoluteFill style={{ background: "#0e111d", overflow: "hidden", alignItems: "center", justifyContent: "center" }}>
        {spec.bgSrc ? (
          <Img src={staticFile(spec.bgSrc)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", opacity: 0.22 }} />
        ) : null}
        <div
          style={{
            width: 860,
            background: "#f8f4e8",
            borderRadius: 18,
            padding: "42px 46px",
            boxShadow: "0 28px 70px rgba(0,0,0,0.7)",
            border: "5px solid #1b1e2b",
            transform: `perspective(1000px) rotateX(${lerp(12, 3, enter)}deg) rotate(${lerp(-4, -1.2, u)}deg) scale(${enter})`,
            marginTop: -120,
            position: "relative",
          }}
        >
          <div style={{ fontFamily: "monospace", fontWeight: 900, fontSize: 24, color: "#687082", letterSpacing: 2, borderBottom: "3px solid #d7d0be", paddingBottom: 14 }}>
            {spec.header}
          </div>
          <div style={{ marginTop: 26, fontFamily: "Poppins, Arial, sans-serif", fontWeight: 800, fontSize: 44, lineHeight: 1.28, color: "#151824" }}>
            {spec.quote}
          </div>
          <div style={{ position: "relative", display: "inline-block", marginTop: 22 }}>
            <div style={{ position: "absolute", left: -8, top: 2, bottom: 2, width: `${hlW}%`, background: "#ffe047", borderRadius: 6 }} />
            <div style={{ position: "relative", fontFamily: "Poppins, Arial Black, sans-serif", fontWeight: 900, fontSize: 48, color: "#111522", padding: "2px 8px" }}>
              {spec.highlight}
            </div>
          </div>
          {spec.stamp && stampAge > 0 ? (
            <div
              style={{
                position: "absolute",
                right: 36,
                bottom: 28,
                border: `8px solid ${spec.stampColor ?? "#e12d39"}`,
                color: spec.stampColor ?? "#e12d39",
                fontFamily: "Poppins, Arial Black, sans-serif",
                fontWeight: 900,
                fontSize: 54,
                padding: "6px 24px",
                borderRadius: 10,
                transform: `rotate(-12deg) scale(${stampScale})`,
                background: "rgba(248,244,232,0.88)",
              }}
            >
              {spec.stamp}
            </div>
          ) : null}
        </div>
      </AbsoluteFill>
    );
  }

  if (spec.kind === "splitCompare") {
    const slide = easeOutBack(clamp(age / 10, 0, 1));
    return (
      <AbsoluteFill style={{ background: "#090d1a", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: "50%",
            background: spec.leftColor,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            transform: `translateX(${lerp(-100, 0, slide)}%)`,
          }}
        >
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 32, color: "rgba(255,255,255,0.82)", letterSpacing: 3 }}>{spec.leftLabel}</div>
          <div style={{ fontFamily: "Poppins, Arial Black, sans-serif", fontWeight: 900, fontSize: 96, color: "#ffffff", marginTop: 8 }}>{spec.leftVal}</div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: "50%",
            background: spec.rightColor,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            paddingTop: 150,
            transform: `translateX(${lerp(100, 0, slide)}%)`,
          }}
        >
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 32, color: "rgba(255,255,255,0.88)", letterSpacing: 3 }}>{spec.rightLabel}</div>
          <div style={{ fontFamily: "Poppins, Arial Black, sans-serif", fontWeight: 900, fontSize: 108, color: "#ffe047", marginTop: 8 }}>{spec.rightVal}</div>
        </div>
        <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", background: "#090d1a", color: "#ffffff", fontFamily: "Poppins, Arial Black, sans-serif", fontWeight: 900, fontSize: 34, padding: "12px 30px", borderRadius: 999, border: "5px solid #ffffff" }}>
          {spec.kicker}
        </div>
      </AbsoluteFill>
    );
  }

  // kineticImpact
  const slam = easeOutBack(clamp(age / 7, 0, 1));
  return (
    <AbsoluteFill style={{ background: spec.bgColor, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 50%, ${spec.accent}44 0%, transparent 65%)`,
        }}
      />
      <div style={{ textAlign: "center", padding: "0 54px", transform: `scale(${lerp(1.5, 1.02, slam)}) rotate(${lerp(-4, -1.5, u)}deg)` }}>
        <div
          style={{
            fontFamily: "Poppins, Arial Black, sans-serif",
            fontWeight: 900,
            fontSize: 112,
            lineHeight: 1.02,
            color: "#ffffff",
            WebkitTextStroke: "8px #080a14",
            paintOrder: "stroke fill",
            textShadow: "0 16px 36px rgba(0,0,0,0.65)",
          }}
        >
          {spec.word}
        </div>
        {spec.sub ? (
          <div style={{ marginTop: 18, display: "inline-block", background: spec.accent, color: "#080a14", fontFamily: "Poppins, Arial Black, sans-serif", fontWeight: 900, fontSize: 34, padding: "8px 26px", borderRadius: 10 }}>
            {spec.sub}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/** High-energy cut transition overlay (whip-blur streak, crisp white flash, or red impact flash). */
export const TransitionFX: React.FC<{
  kind?: "flash" | "redFlash" | "whip";
  ageFrames: number;
  whipBlur?: number;
}> = ({ kind, ageFrames, whipBlur = 0 }) => {
  const op = kind && ageFrames >= 0 && ageFrames < 4 ? (1 - ageFrames / 4) * 0.52 : 0;
  return (
    <>
      {op > 0 ? (
        <AbsoluteFill
          style={{
            background: kind === "redFlash" ? "#ff2e4c" : "#ffffff",
            opacity: op,
            pointerEvents: "none",
          }}
        />
      ) : null}
      {whipBlur > 0.05 ? (
        <AbsoluteFill
          style={{
            background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.22) 50%, rgba(255,255,255,0) 100%)",
            opacity: whipBlur * 0.75,
            pointerEvents: "none",
          }}
        />
      ) : null}
    </>
  );
};
