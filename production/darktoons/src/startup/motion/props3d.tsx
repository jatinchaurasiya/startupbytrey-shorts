// Living 3D set dressing, moving backgrounds, animated story props, and frame-animated LiveScreens.
// Designed so every startup 3D scene has depth (foreground/midground/background), real motion, and script-matched action.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { boxG, coneG, coreMat, cylG, h1, M, sphG } from "../../inkbeat/core/kit";
import type { TexKind } from "../../inkbeat/mat/materials";
import type { V3 } from "../../inkbeat/types";
import { clamp, lerp } from "../../inkbeat/util";

// ==================================================================
// 1. MULTI-LAYER ROOM DRESSING (side walls, ceiling practicals, foreground depth)
// ==================================================================

/** Enclosed room shell with floor, back wall, side return walls, baseboards, and ceiling beams (zero empty void on pans!). */
export const RoomShell: React.FC<{
  floorColor?: string;
  floorTex?: TexKind;
  wallColor?: string;
  wallTex?: TexKind;
  trimColor?: string;
  beamColor?: string;
  width?: number;
  depth?: number;
  height?: number;
  backZ?: number;
}> = ({
  floorColor = "#a8825a",
  floorTex = "planks",
  wallColor = "#e7edf5",
  wallTex = "plaster",
  trimColor = "#2a3242",
  beamColor = "#3a2e28",
  width = 12,
  depth = 12,
  height = 6.2,
  backZ = -3.6,
}) => (
  <group>
    <M g={boxG(width + 4, 0.12, depth + 4)} c={floorColor} tex={floorTex} ts={2.2} p={[0, -0.06, backZ + depth / 2]} cast={false} />
    {/* Back wall + side return walls so orbiting/whip-pan cameras never see void */}
    <M g={boxG(width + 0.6, height, 0.28)} c={wallColor} tex={wallTex} p={[0, height / 2, backZ]} cast={false} />
    <M g={boxG(0.28, height, depth)} c={wallColor} tex={wallTex} p={[-width / 2, height / 2, backZ + depth / 2]} cast={false} />
    <M g={boxG(0.28, height, depth)} c={wallColor} tex={wallTex} p={[width / 2, height / 2, backZ + depth / 2]} cast={false} />
    {/* Baseboard trim */}
    <M g={boxG(width, 0.18, 0.08)} c={trimColor} tex="wood" p={[0, 0.09, backZ + 0.16]} cast={false} />
    {/* Ceiling rafters / beams for upward hero angles */}
    {[-2.2, 0.0, 2.2].map((z) => (
      <M key={z} g={boxG(width, 0.24, 0.26)} c={beamColor} tex="wood" p={[0, height - 0.35, z]} cast={false} />
    ))}
  </group>
);

/** Hanging ceiling pendant lamp with gentle sway and real warm pool of light. */
export const PendantLamp: React.FC<{ p: V3; t?: number; shadeColor?: string; bulbColor?: string; intensity?: number }> = ({
  p,
  t = 0,
  shadeColor = "#242c3c",
  bulbColor = "#ffe2a6",
  intensity = 3.2,
}) => {
  const sway = Math.sin(t * 1.6 + p[0] * 1.7) * 0.025;
  return (
    <group position={p} rotation={[0, 0, sway]}>
      <M g={cylG(0.015, 0.015, 1.4, 8)} c="#181c26" p={[0, 0.7, 0]} cast={false} />
      <M g={coneG(0.32, 0.28, 16)} c={shadeColor} tex="metal" p={[0, -0.02, 0]} />
      <mesh geometry={sphG(0.09, 12)} material={coreMat(bulbColor, 1.4)} position={[0, -0.14, 0]} />
      <pointLight position={[0, -0.32, 0.1]} color={bulbColor} intensity={intensity} distance={7} decay={2} />
    </group>
  );
};

/** Dressed office bookshelf with varied colorful books & binders. */
export const Bookshelf: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => {
  const colors = ["#d4483b", "#2a7de1", "#f0b429", "#28a770", "#7c4dff", "#e86f38", "#34495e"];
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <M g={boxG(1.35, 2.35, 0.36)} c="#4e3828" tex="wood" p={[0, 1.18, 0]} />
      {[0.45, 0.95, 1.45, 1.95].map((y, row) => (
        <group key={y} position={[0, y, 0.04]}>
          <M g={boxG(1.25, 0.05, 0.32)} c="#6b4e38" tex="wood" p={[0, 0, 0]} />
          {Array.from({ length: 7 }, (_, i) => {
            const h = 0.24 + h1(row * 13 + i) * 0.12;
            const c = colors[(row * 3 + i) % colors.length];
            const tilt = i === 6 ? -0.18 : 0;
            return (
              <M
                key={i}
                g={boxG(0.11, h, 0.22)}
                c={c}
                p={[-0.46 + i * 0.15, h / 2 + 0.025, 0.02]}
                r={[0, 0, tilt]}
              />
            );
          })}
        </group>
      ))}
    </group>
  );
};

/** Lush stylized potted plant (adds organic life & foreground/midground depth). */
export const PottedPlant: React.FC<{ p: V3; s?: number; t?: number }> = ({ p, s = 1, t = 0 }) => {
  const rustle = Math.sin(t * 2.1 + p[0]) * 0.04;
  return (
    <group position={p} scale={s}>
      <M g={cylG(0.24, 0.18, 0.42, 16)} c="#b85a3a" tex="plaster" p={[0, 0.21, 0]} />
      <M g={cylG(0.22, 0.22, 0.06, 16)} c="#3b261c" p={[0, 0.4, 0]} />
      {[0, 1, 2, 3, 4].map((i) => {
        const ang = (i / 5) * Math.PI * 2 + 0.3;
        return (
          <group key={i} position={[0, 0.44, 0]} rotation={[0.38 + rustle, ang, 0]}>
            <M g={cylG(0.015, 0.025, 0.48, 8)} c="#2b7a4b" p={[0, 0.24, 0]} />
            <M g={sphG(0.16, 10)} c={i % 2 ? "#2f9e5a" : "#38b668"} p={[0, 0.48, 0.08]} s={[0.85, 1.35, 0.25]} />
          </group>
        );
      })}
    </group>
  );
};

/** Desk clutter cluster: open laptop, coffee mug, stacked papers, sticky notes. */
export const DeskClutter: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => (
  <group position={p} rotation={[0, ry, 0]}>
    {/* Stack of papers */}
    <M g={boxG(0.32, 0.04, 0.42)} c="#f4efe4" p={[-0.45, 0.02, 0.08]} r={[0, 0.12, 0]} />
    <M g={boxG(0.3, 0.02, 0.4)} c="#ebe4d5" p={[-0.44, 0.05, 0.09]} r={[0, -0.08, 0]} />
    {/* Coffee mug */}
    <M g={cylG(0.065, 0.06, 0.14, 14)} c="#e84a5f" p={[0.48, 0.07, 0.18]} />
    <M g={cylG(0.056, 0.056, 0.01, 14)} c="#3b2216" p={[0.48, 0.135, 0.18]} />
    {/* Sticky note pad */}
    <M g={boxG(0.14, 0.02, 0.14)} c="#ffe047" p={[0.25, 0.01, 0.28]} r={[0, 0.22, 0]} />
  </group>
);

/** Moving highway / city night streak background behind bus/car/train/night windows (actual living motion!). */
export const MovingWindowLights: React.FC<{
  p: V3;
  w: number;
  h: number;
  t: number;
  speed?: number;
  skyTop?: string;
  skyBot?: string;
}> = ({ p, w, h, t, speed = 2.6, skyTop = "#0a1432", skyBot = "#1e3268" }) => (
  <group position={p}>
    <M g={boxG(w, h, 0.04)} c={skyTop} p={[0, 0, -0.08]} cast={false} />
    <M g={boxG(w, h * 0.45, 0.04)} c={skyBot} p={[0, -h * 0.27, -0.06]} cast={false} />
    {/* Moving distant city silhouette blocks */}
    {Array.from({ length: 8 }, (_, i) => {
      const raw = (((i / 8) - (t * speed * 0.12)) % 1 + 1) % 1;
      const x = (raw - 0.5) * (w * 0.92);
      const bh = h * (0.25 + h1(i * 7 + 3) * 0.34);
      const bw = 0.28 + h1(i * 11) * 0.24;
      return <M key={`b${i}`} g={boxG(bw, bh, 0.04)} c="#0c152e" p={[x, -h / 2 + bh / 2, -0.03]} cast={false} />;
    })}
    {/* Fast-passing golden/cyan highway streetlight streaks */}
    {Array.from({ length: 6 }, (_, i) => {
      const raw = (((i / 6) - (t * speed * 0.42)) % 1 + 1) % 1;
      const x = (raw - 0.5) * (w * 0.9);
      const y = -h * 0.1 + (i % 2) * 0.35;
      const col = i % 3 === 0 ? "#66e8ff" : "#ffd166";
      return (
        <mesh key={`l${i}`} geometry={boxG(0.45, 0.055, 0.02)} material={coreMat(col, 1.35)} position={[x, y, 0.01]} />
      );
    })}
  </group>
);

// ==================================================================
// 2. ANIMATED 3D STORY EFFECTS (sparks, flying papers/files, confetti, bars)
// ==================================================================

/** Electric sparks bursting out of a crashing computer/server/machine. */
export const SparkBurst3D: React.FC<{ p: V3; t: number; active?: boolean; color?: string; n?: number }> = ({
  p,
  t,
  active = true,
  color = "#ffe047",
  n = 12,
}) => {
  if (!active) return null;
  return (
    <group position={p}>
      {Array.from({ length: n }, (_, i) => {
        const ph = (t * 2.2 + i * 0.17) % 1;
        const ang = h1(i * 19 + 3) * Math.PI * 2;
        const spd = 0.65 + h1(i * 31) * 0.95;
        const x = Math.cos(ang) * spd * ph;
        const y = Math.sin(ang) * spd * ph + 0.35 * ph - 0.9 * ph * ph;
        const z = (h1(i * 43) - 0.5) * 0.7 * ph;
        const sc = (1 - ph) * 0.9;
        return (
          <mesh
            key={i}
            geometry={boxG(0.05, 0.16, 0.05)}
            material={coreMat(i % 2 ? color : "#ff5252", 1.5)}
            position={[x, y, z]}
            rotation={[ph * 6, ang, ph * 8]}
            scale={Math.max(0.01, sc)}
          />
        );
      })}
    </group>
  );
};

/** Flying files / papers / bills swirling upward or across the room. */
export const FlyingPapers3D: React.FC<{
  p: V3;
  t: number;
  n?: number;
  color?: string;
  accent?: string;
  spread?: number;
}> = ({ p, t, n = 10, color = "#ffffff", accent = "#0061ff", spread = 2.4 }) => (
  <group position={p}>
    {Array.from({ length: n }, (_, i) => {
      const ph = (t * 0.55 + i / n) % 1;
      const x = Math.sin(ph * Math.PI * 2 + i * 1.3) * spread * 0.5;
      const y = lerp(-0.4, 2.2, ph);
      const z = Math.cos(ph * Math.PI * 2 + i * 1.7) * 0.7;
      return (
        <group key={i} position={[x, y, z]} rotation={[ph * 3 + i, ph * 4.5, Math.sin(t * 3 + i) * 0.5]}>
          <M g={boxG(0.24, 0.3, 0.012)} c={i % 3 === 0 ? accent : color} cast={false} />
        </group>
      );
    })}
  </group>
);

/** Celebration confetti burst on viral payoff / IPO / acquisition beats. */
export const ConfettiBurst3D: React.FC<{ p: V3; localT: number; n?: number }> = ({ p, localT, n = 22 }) => {
  if (localT < 0) return null;
  const cols = ["#ffe047", "#75f5a0", "#00e5ff", "#ff5c8a", "#ffffff"];
  return (
    <group position={p}>
      {Array.from({ length: n }, (_, i) => {
        const u = clamp(localT / 2.2, 0, 1);
        const ang = (i / n) * Math.PI * 2 + h1(i * 9) * 0.5;
        const r = (0.9 + h1(i * 17) * 1.8) * Math.pow(u, 0.65);
        const y = (1.6 + h1(i * 23) * 1.4) * u - 1.5 * u * u;
        const x = Math.cos(ang) * r;
        const z = Math.sin(ang) * r * 0.5;
        return (
          <M
            key={i}
            g={boxG(0.11, 0.07, 0.01)}
            c={cols[i % cols.length]}
            p={[x, y, z]}
            r={[u * 10 + i, u * 12, i]}
            cast={false}
          />
        );
      })}
    </group>
  );
};

// ==================================================================
// 3. LIVE FRAME-ANIMATED 3D MONITOR / BILLBOARD SCREEN
// ==================================================================

export type LiveScreenMode =
  | "coding_live"
  | "crash_glitch"
  | "file_sync"
  | "counter_jump"
  | "chart_rocket"
  | "chart_tank";

export type LiveScreenProps = {
  mode: LiveScreenMode;
  p: V3;
  w: number;
  h: number;
  r?: V3;
  /** 0..1 animation progress across the shot (drives live typing, syncing, counting, crashing!). */
  progress: number;
  /** Continuous time in seconds (drives blinking cursors, glitch flicker, pulse). */
  t: number;
  accent?: string;
  title?: string;
  subtitle?: string;
  fromNum?: number;
  toNum?: number;
  unitPrefix?: string;
  unitSuffix?: string;
  /** Optional custom lines for mode="coding_live" (overrides default demo lines). */
  lines?: string[];
};

/**
 * A 3D screen whose CanvasTexture actually ANIMATES every frame with `progress` and `t`.
 * Disposes cleanly on unmount; updates in place without leaking GPU textures!
 */
export const LiveCanvasScreen: React.FC<LiveScreenProps> = ({
  mode,
  p,
  w,
  h,
  r,
  progress,
  t,
  accent = "#00e5ff",
  title = "",
  subtitle = "",
  fromNum = 5000,
  toNum = 75000,
  unitPrefix = "",
  unitSuffix = "",
  lines: customLines,
}) => {
  const { canvas, tex } = useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = 640;
    cv.height = 380;
    const tx = new THREE.CanvasTexture(cv);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.anisotropy = 4;
    return { canvas: cv, tex: tx };
  }, []);

  useEffect(() => () => tex.dispose(), [tex]);

  // Draw current frame directly onto the canvas & mark texture dirty
  const g = canvas.getContext("2d");
  if (g) {
    const W = canvas.width;
    const H = canvas.height;
    const u = clamp(progress, 0, 1);
    g.clearRect(0, 0, W, H);

    if (mode === "coding_live") {
      g.fillStyle = "#0b1326";
      g.fillRect(0, 0, W, H);
      g.fillStyle = "#172342";
      g.fillRect(0, 0, W, 38);
      ["#ff5f56", "#ffbd2e", "#27c93f"].forEach((c, idx) => {
        g.fillStyle = c;
        g.beginPath();
        g.arc(24 + idx * 22, 19, 7, 0, Math.PI * 2);
        g.fill();
      });
      g.fillStyle = "#9ab6e8";
      g.font = "700 18px monospace";
      g.textAlign = "left";
      g.fillText(title || "sync_daemon.py — LIVE BUILD", 96, 25);
      const lines = customLines ?? [
        "watch('/Users/drew/Dropbox')",
        "on_change(file) => diff_chunks(file)",
        "upload_delta(hash, tls=True)",
        "broadcast_sync(all_devices)",
        "status: AUTO_SYNC_READY ✓",
      ];
      const totalChars = lines.reduce((a, s) => a + s.length, 0);
      let rem = Math.floor(u * totalChars * 1.15);
      lines.forEach((line, idx) => {
        const take = Math.max(0, Math.min(line.length, rem));
        rem -= line.length;
        const y = 88 + idx * 48;
        g.fillStyle = idx === 4 ? "#75f5a0" : idx % 2 ? "#7ec8ff" : "#ffe08a";
        g.font = "700 24px monospace";
        const shown = line.slice(0, take);
        g.fillText(`> ${shown}`, 28, y);
        if (take > 0 && take < line.length && Math.floor(t * 8) % 2 === 0) {
          const tw = g.measureText(`> ${shown}`).width;
          g.fillStyle = "#ffffff";
          g.fillRect(32 + tw, y - 20, 12, 24);
        }
      });
    } else if (mode === "crash_glitch") {
      const glitch = Math.sin(t * 38) > 0.25 ? 6 : -4;
      g.fillStyle = "#19070e";
      g.fillRect(0, 0, W, H);
      // Scanlines
      g.fillStyle = "rgba(255,60,90,0.09)";
      for (let y = 0; y < H; y += 8) g.fillRect(0, y, W, 3);
      // Crashing progress bar that stalls at 99% and flashes red
      g.fillStyle = "#2b1320";
      g.fillRect(48, 48, W - 96, 26);
      const fillW = (W - 96) * Math.min(0.99, 0.4 + u * 0.8);
      g.fillStyle = "#ff3b5c";
      g.fillRect(48, 48, fillW, 26);
      // Slam stamp
      g.save();
      g.translate(W / 2 + glitch, H * 0.54);
      g.rotate(-0.07 + Math.sin(t * 24) * 0.018);
      g.fillStyle = "#ff2e4c";
      g.fillRect(-235, -56, 470, 112);
      g.strokeStyle = "#ffffff";
      g.lineWidth = 6;
      g.strokeRect(-235, -56, 470, 112);
      g.fillStyle = "#ffffff";
      g.font = "900 66px Poppins, Arial Black, sans-serif";
      g.textAlign = "center";
      g.fillText(title || "CRASHED!", 0, 22);
      g.restore();
      g.fillStyle = "#ffb3c1";
      g.font = "700 22px monospace";
      g.textAlign = "center";
      g.fillText(subtitle || "FATAL ERR_SYNC_FAIL · CANNOT SHIP", W / 2, H - 34);
    } else if (mode === "file_sync") {
      g.fillStyle = "#0e1c38";
      g.fillRect(0, 0, W, H);
      // REC pulsing indicator
      g.fillStyle = Math.floor(t * 4) % 2 === 0 ? "#ff3b5c" : "#7a1a2b";
      g.beginPath();
      g.arc(38, 34, 11, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#ffffff";
      g.font = "800 22px Poppins, Arial, sans-serif";
      g.textAlign = "left";
      g.fillText(title || "REC · 03:00 DEMO", 60, 42);
      // Left & Right folder boxes
      g.fillStyle = "#1d3a70";
      g.strokeStyle = "#5ba4ff";
      g.lineWidth = 4;
      g.fillRect(58, 108, 170, 130);
      g.strokeRect(58, 108, 170, 130);
      g.fillStyle = "#14423b";
      g.strokeStyle = "#75f5a0";
      g.fillRect(W - 228, 108, 170, 130);
      g.strokeRect(W - 228, 108, 170, 130);
      g.fillStyle = "#ffffff";
      g.font = "800 20px Poppins, Arial, sans-serif";
      g.textAlign = "center";
      g.fillText("MACBOOK", 143, 182);
      g.fillText("CLOUD ✓", W - 143, 182);
      // Animated flying file icon traveling left -> right continuously!
      const flyU = (t * 0.85) % 1;
      const fx = lerp(165, W - 195, flyU);
      const fy = 152 - Math.sin(flyU * Math.PI) * 34;
      g.fillStyle = "#ffe047";
      g.fillRect(fx, fy, 42, 52);
      g.fillStyle = "#0e1c38";
      g.fillRect(fx + 8, fy + 14, 26, 5);
      g.fillRect(fx + 8, fy + 26, 20, 5);
      g.fillStyle = "#75f5a0";
      g.font = "800 26px Poppins, Arial, sans-serif";
      g.fillText(subtitle || "AUTO-SYNCING IN REAL TIME ✓", W / 2, H - 36);
    } else if (mode === "counter_jump") {
      g.fillStyle = "#061530";
      g.fillRect(0, 0, W, H);
      g.strokeStyle = accent;
      g.lineWidth = 8;
      g.strokeRect(10, 10, W - 20, H - 20);
      g.fillStyle = "#ffe047";
      g.font = "800 24px Poppins, Arial, sans-serif";
      g.textAlign = "center";
      g.fillText(title || "OVERNIGHT SIGNUPS", W / 2, 62);
      // Smoothly spinning exponential number!
      const eased = 1 - Math.pow(1 - u, 2.5);
      const val = Math.round(lerp(fromNum, toNum, eased));
      const formatted = `${unitPrefix}${val.toLocaleString("en-US")}${unitSuffix}`;
      g.fillStyle = "#75f5a0";
      g.font = "900 108px Poppins, Arial Black, sans-serif";
      g.fillText(formatted, W / 2, 212);
      // Rising green progress bar underneath
      g.fillStyle = "#122b52";
      g.fillRect(60, 262, W - 120, 26);
      g.fillStyle = "#75f5a0";
      g.fillRect(60, 262, (W - 120) * Math.max(0.08, eased), 26);
      g.fillStyle = "#d9ecff";
      g.font = "700 22px Poppins, Arial, sans-serif";
      g.fillText(subtitle || `${fromNum.toLocaleString()} → ${toNum.toLocaleString()}`, W / 2, 336);
    } else {
      // chart_rocket or chart_tank
      const up = mode === "chart_rocket";
      g.fillStyle = up ? "#071a2b" : "#1f0b14";
      g.fillRect(0, 0, W, H);
      g.strokeStyle = up ? "#75f5a0" : "#ff4b5c";
      g.lineWidth = 10;
      g.lineCap = "round";
      g.lineJoin = "round";
      const pts: [number, number][] = up
        ? [[50, 300], [170, 285], [290, 250], [420, 175], [585, 62]]
        : [[50, 82], [180, 110], [310, 180], [445, 255], [585, 315]];
      const segs = pts.length - 1;
      const drawLen = u * segs;
      g.beginPath();
      g.moveTo(pts[0][0], pts[0][1]);
      for (let i = 0; i < segs; i++) {
        const lu = clamp(drawLen - i, 0, 1);
        if (lu <= 0) break;
        const x = lerp(pts[i][0], pts[i + 1][0], lu);
        const y = lerp(pts[i][1], pts[i + 1][1], lu);
        g.lineTo(x, y);
      }
      g.stroke();
      g.fillStyle = "#ffffff";
      g.font = "900 32px Poppins, Arial Black, sans-serif";
      g.textAlign = "center";
      g.fillText(title || (up ? "EXPLOSIVE GROWTH" : "COLLAPSE"), W / 2, 48);
    }
    tex.needsUpdate = true;
  }

  return (
    <mesh position={p} rotation={r} userData={{ outline: false }}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} fog={false} />
    </mesh>
  );
};
