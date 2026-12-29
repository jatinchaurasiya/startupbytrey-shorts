// SpanxFilm: "Founders Who Built Billions With Five Thousand Dollars" (pick #7, script V2).
// 19 rapid camera-following cuts (~2.1s avg), 5 real-photo Ken-Burns B-roll cutscenes,
// word-by-word yellow pop captions, slam shakes, impact flashes, Dutch roll payoff.
// Strictly locked to production/darktoons/work/spanx/phrases.json (40.58 s = 1218 f).
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Character3D, headOf } from "../../inkbeat/char/Character3D";
import type { CharacterSpec, FaceState } from "../../inkbeat/char/Character3D";
import { CastLight } from "../../inkbeat/core/castLight";
import { useFonts } from "../../inkbeat/core/frame";
import { moodOf } from "../../inkbeat/core/moods";
import type { Cam } from "../../inkbeat/core/rig";
import { View } from "../../inkbeat/core/View";
import { clamp, lerp } from "../../inkbeat/util";
import type { V3 } from "../../inkbeat/types";
import { usePreloadTextures } from "../assets";
import { PhotoCutscene } from "../craigslist/PhotoCutscene";
import type { CutsceneSpec } from "../craigslist/PhotoCutscene";
import { BUYER, SARA, SKEPTIC } from "./cast";
import { SpanxCaptions } from "./SpanxCaptions";
import { AtlantaAptSet, FaxSalesSet, NeimanSet, SpanxStageSet } from "./Sets";

export const SX_FRAMES = 1218;
export const SX_PART = Math.ceil(SX_FRAMES / 24);

type Shot3D = {
  kind: "3d"; id: string; a: number; b: number; mood: string; set: "A" | "B" | "C" | "D";
  cam0: V3; cam1: V3; look0: V3; look1: V3; fov0: number; fov1: number;
  roll0?: number; roll1?: number; focus: V3; blur: number; exposure?: number;
  flashIn?: boolean; shakeAt?: number;
  screen?: "savings" | "patent";
};
type ShotCut = { kind: "cut"; id: string; a: number; b: number; spec: CutsceneSpec; flashIn?: boolean };
type Shot = Shot3D | ShotCut;

const SHOTS: Shot[] = [
  // 1. Hook — bright Atlanta apt punch-in on Sara + SPANX sign
  { kind: "3d", id: "hook", a: 0, b: 119, mood: "day", set: "A", screen: "savings", cam0: [0.6, 1.92, 4.9], cam1: [0.15, 1.78, 3.65], look0: [-0.05, 1.68, -1.25], look1: [0.1, 1.56, -1.0], fov0: 51, fov1: 45, focus: [0.1, 1.48, -0.95], blur: 0.9 },
  // 2. "For seven years, Sara Blakely sold fax machines..." — B-ROLL real fax machine
  { kind: "cut", id: "fax_cut", a: 120, b: 222, flashIn: true, spec: { src: "backgrounds/fax-machine.jpg", zoom0: 1.08, zoom1: 1.28, panX0: -3, panX1: 3, panY0: 2, panY1: -2, rot0: -1.0, rot1: 0.8, tint: "#7a441a", accent: "#ffd166", kicker: "7 YEARS GRIND", headline: "FAX SALES", sub: "DOOR-TO-DOOR REJECTIONS" } },
  // 3. "Doors slammed in her face. So she saved $5,000." — golden office grind + shake
  { kind: "3d", id: "doors", a: 223, b: 321, mood: "golden", set: "B", flashIn: true, shakeAt: 230, cam0: [0.55, 1.95, 5.1], cam1: [-0.05, 1.88, 4.25], look0: [-0.3, 1.85, -1.8], look1: [-0.4, 1.9, -2.0], fov0: 51, fov1: 46, focus: [-0.25, 1.6, -1.0], blur: 0.9 },
  // 4. "In the year 2000, she needed something smooth..." — B-ROLL Atlanta skyline
  { kind: "cut", id: "atl_cut", a: 322, b: 422, spec: { src: "backgrounds/atlanta-skyline.jpg", zoom0: 1.06, zoom1: 1.24, panX0: 4, panX1: -4, panY0: 1, panY1: -2, rot0: 0.7, rot1: -0.6, tint: "#b53650", accent: "#ffe047", kicker: "ATLANTA · 2000", headline: "BIG IDEA", sub: "NOTHING EXISTED YET" } },
  // 5. "Nothing existed. So she grabbed scissors..." — tight CRT prototype pan
  { kind: "3d", id: "scissors", a: 423, b: 484, mood: "day", set: "A", screen: "patent", cam0: [-0.5, 1.72, 3.65], cam1: [0.52, 1.6, 2.55], look0: [-0.15, 1.5, -1.0], look1: [0.32, 1.44, -0.88], fov0: 47, fov1: 41, focus: [0.32, 1.44, -0.85], blur: 1.2 },
  // 6. "cut the feet off her pantyhose, and spotted the gap." — macro patent zoom
  { kind: "3d", id: "cut_gap", a: 485, b: 560, mood: "day", set: "A", screen: "patent", cam0: [0.62, 1.56, 2.45], cam1: [0.38, 1.48, 1.85], look0: [0.35, 1.44, -0.88], look1: [0.35, 1.44, -0.88], fov0: 42, fov1: 38, focus: [0.35, 1.44, -0.85], blur: 1.45 },
  // 7. "Zero investors." — bold snap
  { kind: "3d", id: "zero_inv", a: 561, b: 596, mood: "day", set: "A", screen: "savings", cam0: [-0.85, 1.55, 3.4], cam1: [-0.55, 1.65, 2.95], look0: [-0.7, 1.62, -1.4], look1: [-0.8, 1.7, -1.5], fov0: 48, fov1: 44, roll0: -2, roll1: 1, focus: [-0.75, 1.5, -1.35], blur: 1.1 },
  // 8. "Zero fashion degree." — crisp flip
  { kind: "3d", id: "zero_deg", a: 597, b: 634, mood: "day", set: "A", screen: "savings", cam0: [0.55, 1.78, 3.65], cam1: [0.15, 1.72, 3.1], look0: [0.25, 1.52, -1.0], look1: [0.1, 1.5, -1.0], fov0: 46, fov1: 43, focus: [0.2, 1.48, -0.95], blur: 1.1 },
  // 9. "She bought a book, wrote much of her own patent..." — wide apt energy
  { kind: "3d", id: "launch", a: 635, b: 761, mood: "day", set: "A", screen: "patent", cam0: [-0.45, 1.9, 4.9], cam1: [0.25, 1.82, 4.15], look0: [-0.15, 1.62, -1.3], look1: [0.1, 1.55, -1.1], fov0: 50, fov1: 46, focus: [-0.1, 1.48, -1.0], blur: 0.95 },
  // 10. "How did she land Neiman Marcus?" — B-ROLL real Neiman Marcus store
  { kind: "cut", id: "neiman_cut", a: 762, b: 809, flashIn: true, spec: { src: "backgrounds/neiman-store.jpg", zoom0: 1.06, zoom1: 1.24, panX0: -3, panX1: 3, panY0: 1, panY1: -1, rot0: -0.8, rot1: 0.6, tint: "#3b2432", accent: "#ffd166", kicker: "LUXURY RETAIL", headline: "NEIMAN MARCUS", sub: "HER BIG BREAK" } },
  // 11. "She pulled the buyer into a store restroom..." — cold showroom
  { kind: "3d", id: "demo", a: 810, b: 908, mood: "cold", set: "C", flashIn: true, cam0: [0.6, 1.95, 5.4], cam1: [0.05, 1.88, 4.4], look0: [-0.35, 1.95, -2.0], look1: [-0.45, 2.05, -2.25], fov0: 50, fov1: 46, focus: [-0.35, 1.65, -1.05], blur: 0.9 },
  // 12. "Instant yes." — PUNCH-IN + SLAM SHAKE!
  { kind: "3d", id: "yes", a: 909, b: 937, mood: "cold", set: "C", shakeAt: 912, cam0: [-0.15, 2.0, 4.5], cam1: [-0.45, 2.1, 3.6], look0: [-0.55, 2.12, -2.9], look1: [-0.62, 2.3, -3.15], fov0: 48, fov1: 43, roll0: 0, roll1: -2.2, focus: [-0.65, 2.35, -3.3], blur: 0.8 },
  // 13. "Twenty-one years later, Blackstone bought a majority stake..." — B-ROLL $100 bill
  { kind: "cut", id: "cash_cut", a: 938, b: 1010, flashIn: true, spec: { src: "backgrounds/us-100-bill.jpg", zoom0: 1.15, zoom1: 1.38, panX0: -5, panX1: 5, panY0: 2, panY1: -2, rot0: -1.6, rot1: 1.0, tint: "#144f34", accent: "#75f5a0", kicker: "BLACKSTONE · 2021", headline: "$1.2 BILLION", sub: "21 YEARS OF 100% OWNERSHIP" } },
  // 14. "...valuing Spanx at one point two billion dollars." — dark crimson stage reveal!
  { kind: "3d", id: "billion", a: 1011, b: 1075, mood: "night", set: "D", flashIn: true, cam0: [0.35, 2.15, 6.65], cam1: [0.02, 2.24, 5.85], look0: [0, 2.38, -3.0], look1: [0, 2.52, -3.15], fov0: 52, fov1: 49, focus: [0, 2.2, -2.9], blur: 0.75 },
  // 15. "No investors." — MUSIC DEAD-STOP + dramatic low snap
  { kind: "3d", id: "no_inv", a: 1076, b: 1105, mood: "night", set: "D", flashIn: true, cam0: [-0.65, 1.75, 4.0], cam1: [-0.35, 1.7, 3.45], look0: [-0.4, 1.56, -1.2], look1: [-0.35, 1.55, -1.2], fov0: 47, fov1: 44, focus: [-0.5, 1.52, -1.15], blur: 1.2 },
  // 16. "No permission." — tight angle flip
  { kind: "3d", id: "no_perm", a: 1106, b: 1132, mood: "night", set: "D", cam0: [0.65, 1.82, 4.2], cam1: [0.3, 1.75, 3.6], look0: [0.2, 1.58, -1.2], look1: [0.1, 1.55, -1.2], fov0: 47, fov1: 44, focus: [0.2, 1.52, -1.15], blur: 1.2 },
  // 17. "Just five thousand dollars and a demo." — Dutch roll payoff!
  { kind: "3d", id: "twist", a: 1133, b: 1217, mood: "night", set: "D", flashIn: true, cam0: [0.42, 2.12, 6.35], cam1: [0.04, 1.98, 5.25], look0: [0, 2.26, -2.85], look1: [0, 2.38, -2.95], fov0: 51, fov1: 46, roll0: 0, roll1: -3.5, focus: [0, 1.7, -1.0], blur: 1.0, exposure: 0.05 },
];
const shotAt = (f: number): Shot => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];

const lerpV = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const smooth01 = (x: number) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
const ramp = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
const back = (t: number) => { const x = clamp(t) - 1; return x * x * (2.7 * x + 1.7) + 1; };

const camFor = (s: Shot3D, f: number, t: number): Cam => {
  const span = Math.max(1, s.b - s.a);
  const u = smooth01((f - s.a) / span);
  const pos = lerpV(s.cam0, s.cam1, u);
  pos[0] += Math.sin(t * 2.1) * 0.03;
  pos[1] += Math.sin(t * 2.6 + 1.1) * 0.02;
  let roll = lerp(s.roll0 ?? 0, s.roll1 ?? 0, u);
  if (s.shakeAt !== undefined && f >= s.shakeAt && f < s.shakeAt + 12) {
    const k = 1 - (f - s.shakeAt) / 12;
    pos[0] += Math.sin(f * 3.7) * 0.12 * k;
    pos[1] += Math.cos(f * 4.3) * 0.09 * k;
    roll += Math.sin(f * 5.1) * 2.4 * k;
  }
  return { pos, look: lerpV(s.look0, s.look1, u), fov: lerp(s.fov0, s.fov1, u), roll };
};

const POINT_R = { armL: [8, 10] as [number, number], armR: [74, 8] as [number, number], armRFwd: 55 };
const UP_R = { armL: [8, 10] as [number, number], armR: [158, 18] as [number, number], armRFwd: 15 };
const UP_BOTH = { armL: [158, 18] as [number, number], armR: [158, 18] as [number, number], armLFwd: 15, armRFwd: 15 };
const CROSS = { armL: [38, 125] as [number, number], armR: [38, 125] as [number, number], armLFwd: 45, armRFwd: 45 };
const THINK_R = { armL: [8, 10] as [number, number], armR: [52, 135] as [number, number], armRFwd: 30 };
const waveR = (t: number) => ({ armL: [8, 10] as [number, number], armR: [148, 26 + Math.sin(t * 10) * 18] as [number, number], armRFwd: 22 });

const F = {
  calm: { eyes: "open" as const, mouth: "smile" as const, brows: "neutral" as const },
  grin: { eyes: "open" as const, mouth: "grin" as const, brows: "raised" as const },
  smug: { eyes: "half" as const, mouth: "smirk" as const, brows: "neutral" as const },
  shock: { eyes: "wide" as const, mouth: "o" as const, brows: "raised" as const },
  frown: { eyes: "squint" as const, mouth: "frown" as const, brows: "angry" as const },
};

const Char: React.FC<{
  spec: CharacterSpec; pos: V3; yaw?: number; face: FaceState; pose: object; t: number; camPos: V3; walk?: number; moodName: string;
}> = ({ spec, pos, yaw = 0.3, face, pose, t, camPos, walk, moodName }) => (
  <>
    <Character3D {...spec} position={pos} yaw={yaw} t={t} face={face} pose={{ ...pose, walk }} faceCamera={camPos} />
    <CastLight at={headOf(pos, spec.height, spec.build)} cam={camPos} mood={moodOf(moodName)} k={0.82} />
  </>
);

const Actors: React.FC<{ shot: Shot3D; f: number; t: number; camPos: V3 }> = ({ shot, f, t, camPos }) => {
  const u = clamp((f - shot.a) / Math.max(1, shot.b - shot.a));
  const talkBob = Math.abs(Math.sin(t * 6.8)) * 2.5;
  switch (shot.id) {
    case "hook":
    case "zero_inv":
    case "zero_deg":
    case "launch":
      return <Char spec={SARA} pos={[-0.78, 0, -1.45]} yaw={0.42} face={F.grin} pose={{ ...UP_R, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />;
    case "scissors":
    case "cut_gap":
      return <Char spec={SARA} pos={[-0.8, 0, -1.45]} yaw={0.48} face={F.smug} pose={{ ...POINT_R, bob: talkBob * 0.7 }} t={t} camPos={camPos} moodName={shot.mood} />;
    case "doors":
      return (<>
        <Char spec={SARA} pos={[-0.78 + u * 0.2, 0, -1.0]} yaw={0.4} face={F.calm} pose={{ ...POINT_R, bob: talkBob }} walk={u * Math.PI * 3} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={SKEPTIC} pos={[0.82, 0, -1.05]} yaw={-0.42} face={F.frown} pose={{ ...CROSS, headTilt: -4 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "demo":
    case "yes":
      return (<>
        <Char spec={SARA} pos={[-0.82, 0, -1.0]} yaw={0.42} face={F.grin} pose={{ ...POINT_R, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={BUYER} pos={[0.45, 0, -1.02]} yaw={-0.42} face={shot.id === "yes" ? F.shock : F.calm} pose={shot.id === "yes" ? UP_BOTH : THINK_R} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "billion":
    case "no_inv":
    case "no_perm":
    case "twist":
      return (<>
        <Char spec={SARA} pos={[-0.85, 0, -1.15]} yaw={0.36} face={F.grin} pose={{ ...UP_BOTH, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={BUYER} pos={[0.88, 0, -1.15]} yaw={-0.36} face={F.grin} pose={{ ...waveR(t), bob: talkBob * 0.8 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    default:
      return null;
  }
};

const ASSET_FILES = [
  "backgrounds/atlanta-skyline.jpg",
  "backgrounds/loft-office.jpg",
  "backgrounds/neiman-interior.jpg",
];

export const SpanxFilm: React.FC<{ from?: number; audio?: boolean }> = ({ from = 0, audio = true }) => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSET_FILES);
  const g = useCurrentFrame() + from;
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#1a0a16" }} />;
  const t = g / 30;
  const shot = shotAt(g);
  const flashOpacity = shot.flashIn && g - shot.a < 3 ? (1 - (g - shot.a) / 3) * 0.55 : 0;

  let body: React.ReactNode;
  if (shot.kind === "cut") {
    body = <PhotoCutscene spec={shot.spec} f={g} a={shot.a} b={shot.b} />;
  } else {
    const cam = camFor(shot, g, t);
    const barProg = shot.id === "billion" || shot.id === "no_inv" || shot.id === "no_perm" || shot.id === "twist" ? clamp((g - 1011) / 80) : 0;
    const logoSign = g >= 1011 ? back(ramp(g, 1011, 1030)) : 0;
    const valSign = g >= 1011 ? back(ramp(g, 1020, 1042)) : 0;
    body = (
      <View mood={moodOf(shot.mood)} cam={cam} t={t} focus={shot.focus} blur={shot.blur} exposure={shot.exposure ?? 0} sky={false}>
        {shot.set === "A" ? <AtlantaAptSet screen={shot.screen ?? "patent"} /> : null}
        {shot.set === "B" ? <FaxSalesSet /> : null}
        {shot.set === "C" ? <NeimanSet /> : null}
        {shot.set === "D" ? <SpanxStageSet barProg={barProg} logoSign={logoSign} valSign={valSign} /> : null}
        <Actors shot={shot} f={g} t={t} camPos={cam.pos} />
      </View>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#1a0a16" }}>
      {body}
      <div style={{ position: "absolute", top: 60, left: 40, padding: "8px 18px", borderRadius: 10, background: "rgba(26,10,22,0.78)", fontFamily: "Poppins, sans-serif", color: "#f7efdc", fontSize: 24, fontWeight: 700, letterSpacing: 3.5 }}>
        STARTUP STORIES <span style={{ color: "#ff5c72" }}>{"//"}</span> SPANX
      </div>
      <SpanxCaptions t={t} />
      {flashOpacity > 0 ? <AbsoluteFill style={{ background: "#ffffff", opacity: flashOpacity, pointerEvents: "none" }} /> : null}
      {audio ? <Audio src={staticFile("narration/spanx_v2.mp3")} /> : null}
    </AbsoluteFill>
  );
};
