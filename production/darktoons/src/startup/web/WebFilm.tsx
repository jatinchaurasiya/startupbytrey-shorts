// WebFilm: "Inventors Who Gave Away A Fortune For Free" (pick #6, Tim Berners-Lee / CERN / WWW).
// 17 rapid camera-following cuts (~2.45s avg), 5 real-photo Ken-Burns B-roll cutscenes (incl. REAL NeXT web server
// & NASA Earth at night), word-by-word yellow pop captions, slam shakes, flashes, Dutch roll payoff.
// Strictly locked to production/darktoons/work/web/phrases.json (41.74 s = 1252 f).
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
import { DIRECTOR, LAWYER, TIM } from "./cast";
import { CERNBoardroomSet, CERNLabSet, WebGlobeStageSet } from "./Sets";
import { WebCaptions } from "./WebCaptions";

export const WEB_FRAMES = 1252;
export const WEB_PART = Math.ceil(WEB_FRAMES / 24);

type Shot3D = {
  kind: "3d"; id: string; a: number; b: number; mood: string; set: "A" | "B" | "C";
  cam0: V3; cam1: V3; look0: V3; look1: V3; fov0: number; fov1: number;
  roll0?: number; roll1?: number; focus: V3; blur: number; exposure?: number;
  flashIn?: boolean; shakeAt?: number;
  screen?: "first_web" | "proposal" | "patent_trap" | "public_domain";
};
type ShotCut = { kind: "cut"; id: string; a: number; b: number; spec: CutsceneSpec; flashIn?: boolean };
type Shot = Shot3D | ShotCut;

const SHOTS: Shot[] = [
  // 1. Hook — cosmic NASA Earth stage punch-in
  { kind: "3d", id: "hook", a: 0, b: 99, mood: "night", set: "C", cam0: [0.55, 2.1, 6.2], cam1: [0.1, 1.98, 5.1], look0: [0, 2.25, -2.85], look1: [0, 2.35, -2.95], fov0: 51, fov1: 47, focus: [0, 1.75, -1.0], blur: 0.9 },
  // 2. "In 1989, British scientist Tim Berners-Lee worked at CERN..." — B-ROLL CERN Globe at night
  { kind: "cut", id: "cern_cut", a: 100, b: 170, flashIn: true, spec: { src: "backgrounds/cern-globe.jpg", zoom0: 1.06, zoom1: 1.24, panX0: -3, panX1: 3, panY0: 2, panY1: -2, rot0: -0.8, rot1: 0.6, tint: "#0a366b", accent: "#00c2ff", kicker: "GENEVA · 1989", headline: "CERN LAB", sub: "SWITZERLAND" } },
  // 3. "...wrote a simple proposal to link documents..." — bright CERN office
  { kind: "3d", id: "proposal", a: 171, b: 231, mood: "day", set: "A", flashIn: true, screen: "proposal", cam0: [0.55, 1.9, 4.75], cam1: [0.15, 1.76, 3.65], look0: [0.0, 1.62, -1.2], look1: [0.22, 1.5, -0.95], fov0: 50, fov1: 44, focus: [0.2, 1.48, -0.9], blur: 0.95 },
  // 4. "By 1990, running on a single NeXT computer..." — B-ROLL THE ACTUAL FIRST WEB SERVER!
  { kind: "cut", id: "next_cut", a: 232, b: 316, spec: { src: "backgrounds/first-web-server.jpg", zoom0: 1.08, zoom1: 1.28, panX0: 3, panX1: -3, panY0: 1, panY1: -2, rot0: 0.9, rot1: -0.8, tint: "#0d2e5c", accent: "#ffe047", kicker: "NeXT COMPUTER · 1990", headline: "FIRST SERVER", sub: "DO NOT POWER IT DOWN!!" } },
  // 5. "...launched the very first website." — macro push on info.cern.ch CRT
  { kind: "3d", id: "first_site", a: 317, b: 395, mood: "day", set: "A", screen: "first_web", cam0: [-0.45, 1.74, 3.6], cam1: [0.45, 1.56, 2.35], look0: [-0.1, 1.5, -0.95], look1: [0.38, 1.42, -0.82], fov0: 47, fov1: 40, focus: [0.38, 1.42, -0.8], blur: 1.35 },
  // 6. "...handwritten warning: do not power it down." — shake warning snap!
  { kind: "3d", id: "warning", a: 396, b: 465, mood: "day", set: "A", screen: "first_web", shakeAt: 418, cam0: [0.65, 1.58, 2.35], cam1: [0.42, 1.5, 1.88], look0: [0.4, 1.42, -0.85], look1: [0.4, 1.42, -0.85], fov0: 42, fov1: 38, focus: [0.4, 1.42, -0.82], blur: 1.45 },
  // 7. "He could have locked it down with patents and royalties." — cold boardroom trap
  { kind: "3d", id: "patent", a: 466, b: 550, mood: "cold", set: "B", flashIn: true, screen: "patent_trap", cam0: [0.6, 1.98, 5.3], cam1: [0.05, 1.9, 4.4], look0: [-0.35, 1.95, -2.0], look1: [-0.48, 2.1, -2.35], fov0: 50, fov1: 46, focus: [-0.35, 1.65, -1.0], blur: 0.9 },
  // 8. "Instead, on April thirtieth, 1993, CERN released..." — clean flip
  { kind: "3d", id: "release", a: 551, b: 690, mood: "cold", set: "B", screen: "public_domain", cam0: [-0.55, 1.94, 5.1], cam1: [0.08, 1.88, 4.3], look0: [-0.35, 1.92, -1.95], look1: [-0.42, 2.0, -2.2], fov0: 49, fov1: 46, focus: [-0.35, 1.65, -1.0], blur: 0.95 },
  // 9. "...into the public domain." — slam shake!
  { kind: "3d", id: "free_slam", a: 691, b: 784, mood: "cold", set: "B", screen: "public_domain", shakeAt: 705, cam0: [-0.1, 2.0, 4.6], cam1: [-0.45, 2.12, 3.6], look0: [-0.55, 2.15, -2.9], look1: [-0.62, 2.32, -3.15], fov0: 48, fov1: 43, roll0: 0, roll1: -2.2, focus: [-0.65, 2.35, -3.3], blur: 0.8 },
  // 10. "No patent."
  { kind: "3d", id: "no_pat", a: 785, b: 811, mood: "cold", set: "B", screen: "public_domain", cam0: [-0.7, 1.85, 4.2], cam1: [-0.35, 1.82, 3.8], look0: [-0.4, 1.72, -1.4], look1: [-0.25, 1.7, -1.35], fov0: 47, fov1: 44, focus: [-0.3, 1.6, -1.0], blur: 1.0 },
  // 11. "No royalties."
  { kind: "3d", id: "no_roy", a: 812, b: 843, mood: "cold", set: "B", screen: "public_domain", cam0: [0.55, 1.88, 4.4], cam1: [0.15, 1.84, 3.95], look0: [0.1, 1.7, -1.35], look1: [-0.05, 1.68, -1.3], fov0: 47, fov1: 44, focus: [0.05, 1.6, -1.0], blur: 1.0 },
  // 12. "Completely free." — B-ROLL Earth lights glowing!
  { kind: "cut", id: "free_globe", a: 844, b: 908, flashIn: true, spec: { src: "backgrounds/earth-lights.jpg", zoom0: 1.06, zoom1: 1.26, panX0: -3, panX1: 3, panY0: 2, panY1: -2, rot0: -0.8, rot1: 0.8, tint: "#0a2a5e", accent: "#75f5a0", kicker: "APRIL 30, 1993", headline: "100% FREE", sub: "OPEN FOR ALL HUMANITY" } },
  // 13. "Because it was free, anyone could build on it." — B-ROLL NASA Earth at night!
  { kind: "cut", id: "build_cut", a: 909, b: 987, spec: { src: "backgrounds/earth-night.jpg", zoom0: 1.1, zoom1: 1.32, panX0: 4, panX1: -4, panY0: -1, panY1: 1, rot0: 0.7, rot1: -0.7, tint: "#0b3d6e", accent: "#00c2ff", kicker: "GLOBAL NETWORK", headline: "EXPLODED", sub: "BROWSERS · STORES · STREAMING" } },
  // 14. "multi-trillion-dollar economy" — B-ROLL $100 bill zoom
  { kind: "cut", id: "trill_cut", a: 988, b: 1069, flashIn: true, spec: { src: "backgrounds/us-100-bill.jpg", zoom0: 1.15, zoom1: 1.38, panX0: -5, panX1: 5, panY0: 2, panY1: -2, rot0: -1.6, rot1: 1.0, tint: "#144f34", accent: "#75f5a0", kicker: "GLOBAL IMPACT", headline: "TRILLIONS", sub: "PRICE CHARGED: $0.00" } },
  // 15. "He gave away the biggest fortune of the century." — MUSIC DEAD-STOP + dramatic stage reveal!
  { kind: "3d", id: "fortune", a: 1070, b: 1143, mood: "night", set: "C", flashIn: true, cam0: [0.35, 2.15, 6.6], cam1: [0.02, 2.22, 5.8], look0: [0, 2.38, -3.0], look1: [0, 2.5, -3.15], fov0: 52, fov1: 49, focus: [0, 2.2, -2.9], blur: 0.75 },
  // 16. "And that's the exact reason it conquered the world." — Dutch roll payoff!
  { kind: "3d", id: "twist", a: 1144, b: 1251, mood: "night", set: "C", flashIn: true, cam0: [0.42, 2.12, 6.3], cam1: [0.04, 1.98, 5.2], look0: [0, 2.26, -2.85], look1: [0, 2.38, -2.95], fov0: 51, fov1: 46, roll0: 0, roll1: -3.5, focus: [0, 1.7, -1.0], blur: 1.0, exposure: 0.06 },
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
const waveR = (t: number) => ({ armL: [8, 10] as [number, number], armR: [148, 26 + Math.sin(t * 10) * 18] as [number, number], armRFwd: 22 });

const F = {
  calm: { eyes: "open" as const, mouth: "smile" as const, brows: "neutral" as const },
  grin: { eyes: "open" as const, mouth: "grin" as const, brows: "raised" as const },
  smug: { eyes: "half" as const, mouth: "smirk" as const, brows: "neutral" as const },
  shock: { eyes: "wide" as const, mouth: "o" as const, brows: "raised" as const },
};

const Char: React.FC<{
  spec: CharacterSpec; pos: V3; yaw?: number; face: FaceState; pose: object; t: number; camPos: V3; moodName: string;
}> = ({ spec, pos, yaw = 0.3, face, pose, t, camPos, moodName }) => (
  <>
    <Character3D {...spec} position={pos} yaw={yaw} t={t} face={face} pose={pose} faceCamera={camPos} />
    <CastLight at={headOf(pos, spec.height, spec.build)} cam={camPos} mood={moodOf(moodName)} k={0.85} />
  </>
);

const Actors: React.FC<{ shot: Shot3D; t: number; camPos: V3 }> = ({ shot, t, camPos }) => {
  const talkBob = Math.abs(Math.sin(t * 6.8)) * 2.5;
  switch (shot.id) {
    case "hook":
    case "fortune":
    case "twist":
      return (<>
        <Char spec={TIM} pos={[-0.95, 0, -1.15]} yaw={0.36} face={F.grin} pose={{ ...UP_BOTH, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={DIRECTOR} pos={[0.88, 0, -1.15]} yaw={-0.36} face={F.calm} pose={{ ...waveR(t), bob: talkBob * 0.8 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "proposal":
    case "first_site":
    case "warning":
      return <Char spec={TIM} pos={[-0.78, 0, -1.45]} yaw={0.44} face={shot.id === "warning" ? F.shock : F.grin} pose={{ ...POINT_R, bob: talkBob * 0.8 }} t={t} camPos={camPos} moodName={shot.mood} />;
    case "patent":
      return (<>
        <Char spec={LAWYER} pos={[-0.82, 0, -1.0]} yaw={0.42} face={F.smug} pose={{ ...POINT_R, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={TIM} pos={[0.45, 0, -1.02]} yaw={-0.42} face={F.calm} pose={CROSS} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "release":
    case "free_slam":
    case "no_pat":
    case "no_roy":
      return (<>
        <Char spec={TIM} pos={[-0.82, 0, -1.0]} yaw={0.42} face={F.grin} pose={{ ...UP_R, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={DIRECTOR} pos={[0.45, 0, -1.02]} yaw={-0.42} face={shot.id === "free_slam" ? F.shock : F.grin} pose={shot.id === "free_slam" ? UP_BOTH : POINT_R} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    default:
      return null;
  }
};

const ASSET_FILES = ["backgrounds/loft-office.jpg", "backgrounds/boardroom.jpg", "backgrounds/earth-night.jpg"];

export const WebFilm: React.FC<{ from?: number; audio?: boolean }> = ({ from = 0, audio = true }) => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSET_FILES);
  const g = useCurrentFrame() + from;
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#091224" }} />;
  const t = g / 30;
  const shot = shotAt(g);
  const flashOpacity = shot.flashIn && g - shot.a < 3 ? (1 - (g - shot.a) / 3) * 0.55 : 0;

  let body: React.ReactNode;
  if (shot.kind === "cut") {
    body = <PhotoCutscene spec={shot.spec} f={g} a={shot.a} b={shot.b} />;
  } else {
    const cam = camFor(shot, g, t);
    const isEnd = shot.id === "hook" || shot.id === "fortune" || shot.id === "twist";
    const barProg = shot.id === "hook" ? 1 : isEnd ? clamp((g - 1070) / 80) : 0;
    const logoSign = shot.id === "hook" ? 1 : isEnd ? back(ramp(g, 1070, 1090)) : 0;
    const valSign = shot.id === "hook" ? 1 : isEnd ? back(ramp(g, 1080, 1102)) : 0;
    body = (
      <View mood={moodOf(shot.mood)} cam={cam} t={t} focus={shot.focus} blur={shot.blur} exposure={shot.exposure ?? 0} sky={false}>
        {shot.set === "A" ? <CERNLabSet screen={shot.screen ?? "first_web"} /> : null}
        {shot.set === "B" ? <CERNBoardroomSet screen={shot.screen ?? "public_domain"} /> : null}
        {shot.set === "C" ? <WebGlobeStageSet barProg={barProg} logoSign={logoSign} valSign={valSign} /> : null}
        <Actors shot={shot} t={t} camPos={cam.pos} />
      </View>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#091224" }}>
      {body}
      <div style={{ position: "absolute", top: 60, left: 40, padding: "8px 18px", borderRadius: 10, background: "rgba(9,18,36,0.78)", fontFamily: "Poppins, sans-serif", color: "#f7efdc", fontSize: 24, fontWeight: 700, letterSpacing: 3.5 }}>
        STARTUP STORIES <span style={{ color: "#00c2ff" }}>{"//"}</span> THE WEB
      </div>
      <WebCaptions t={t} />
      {flashOpacity > 0 ? <AbsoluteFill style={{ background: "#ffffff", opacity: flashOpacity, pointerEvents: "none" }} /> : null}
      {audio ? <Audio src={staticFile("narration/web_v2.mp3")} /> : null}
    </AbsoluteFill>
  );
};
