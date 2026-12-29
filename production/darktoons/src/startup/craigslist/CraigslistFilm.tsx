// CraigslistFilm v2: "Companies That Made Billions By Looking Cheap" (pick #9, script V2).
// High-energy Shorts cut: 22 rapid camera-following shots (~1.94 s avg), 5 real-photo Ken-Burns cutscenes,
// dynamic word-by-word yellow pop captions, impact flashes, slam camera shake, and punchy 1.16x voiceover.
// Strictly locked to production/darktoons/work/craigslist_v2/phrases.json (42.672 s = 1280 f @ 30 fps).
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
import { AD_EXEC, CRAIG, JIM, RIVAL } from "./cast";
import { CraigslistCaptions } from "./CraigslistCaptions";
import { PhotoCutscene } from "./PhotoCutscene";
import type { CutsceneSpec } from "./PhotoCutscene";
import { DotComSet, MinimalRejectSet, SFApartmentSet, SFNightStudioSet } from "./Sets";

export const CRAIGSLIST_FRAMES = 1280;
export const CRAIGSLIST_PART = Math.ceil(CRAIGSLIST_FRAMES / 24);

type Shot3D = {
  kind: "3d"; id: string; a: number; b: number; mood: string; set: "A" | "B" | "C" | "D";
  cam0: V3; cam1: V3; look0: V3; look1: V3; fov0: number; fov1: number;
  roll0?: number; roll1?: number;
  focus: V3; blur: number; exposure?: number;
  flashIn?: boolean; shakeAt?: number;
};

type ShotCut = {
  kind: "cut"; id: string; a: number; b: number; spec: CutsceneSpec; flashIn?: boolean;
};

type Shot = Shot3D | ShotCut;

const SHOTS: Shot[] = [
  // 1. Hook — brisk punch-in onto Craig + retro CRT
  { kind: "3d", id: "hook", a: 0, b: 89, mood: "day", set: "A", cam0: [0.65, 1.98, 4.9], cam1: [0.22, 1.78, 3.6], look0: [0.0, 1.65, -1.2], look1: [0.15, 1.56, -1.0], fov0: 51, fov1: 45, focus: [0.15, 1.48, -0.9], blur: 0.9 },
  // 2. "Plain blue links." — macro whip-zoom onto the retro CRT webpage
  { kind: "3d", id: "b_links", a: 90, b: 122, mood: "day", set: "A", cam0: [0.68, 1.55, 2.35], cam1: [0.42, 1.48, 1.78], look0: [0.35, 1.42, -0.85], look1: [0.35, 1.42, -0.85], fov0: 42, fov1: 38, focus: [0.35, 1.42, -0.78], blur: 1.5 },
  // 3. "White background." — low-angle hero flip onto Craig + Craigslist purple plaque
  { kind: "3d", id: "b_white", a: 123, b: 149, mood: "day", set: "A", cam0: [-1.15, 1.45, 3.45], cam1: [-0.85, 1.62, 2.9], look0: [-0.75, 1.75, -1.4], look1: [-0.85, 1.85, -1.6], fov0: 49, fov1: 45, roll0: -2, roll1: 1, focus: [-0.75, 1.52, -1.4], blur: 1.1 },
  // 4. "Zero banner ads." — wide follow tracking Jim entering beside the ~50 EMPLOYEES card
  { kind: "3d", id: "b_noads", a: 150, b: 185, mood: "day", set: "A", cam0: [0.3, 2.02, 5.5], cam1: [0.0, 1.94, 4.95], look0: [0.25, 1.82, -1.75], look1: [0.1, 1.78, -1.6], fov0: 52, fov1: 49, focus: [0.1, 1.55, -1.2], blur: 0.85 },
  // 5. "And about fifty people running the whole thing." — B-ROLL server racks
  { kind: "cut", id: "fifty", a: 186, b: 243, flashIn: true, spec: { src: "backgrounds/server-racks.jpg", zoom0: 1.08, zoom1: 1.24, panX0: -3, panX1: 3, panY0: 0, panY1: -2, rot0: -1.2, rot1: 0.8, tint: "#3f2e8c", accent: "#ffe047", kicker: "ULTRA LEAN TEAM", headline: "~50 PEOPLE", sub: "RUNNING THE ENTIRE SITE" } },
  // 6. "That was Craigslist." — crisp return snap to Craig pointing at logo plaque
  { kind: "3d", id: "thatwas", a: 244, b: 275, mood: "day", set: "A", cam0: [-0.45, 1.85, 4.1], cam1: [-0.15, 1.8, 3.65], look0: [-0.35, 1.78, -1.6], look1: [-0.2, 1.75, -1.4], fov0: 47, fov1: 44, focus: [-0.55, 1.52, -1.3], blur: 1.0 },
  // 7. "It started in 1995..." — B-ROLL San Francisco cable car street
  { kind: "cut", id: "sf_1995", a: 276, b: 340, spec: { src: "backgrounds/sf-cablecar.jpg", zoom0: 1.12, zoom1: 1.26, panX0: 4, panX1: -3, panY0: -2, panY1: 2, rot0: 0.8, rot1: -0.6, tint: "#b05c22", accent: "#ffbe0b", kicker: "MARCH 1, 1995", headline: "SAN FRANCISCO", sub: "STARTED AS AN EMAIL LIST" } },
  // 8. "...in San Francisco," — camera-follow close-up on Craig smiling with mug
  { kind: "3d", id: "email_list", a: 341, b: 384, mood: "day", set: "A", cam0: [-0.2, 1.78, 3.35], cam1: [-0.52, 1.72, 2.75], look0: [-0.65, 1.58, -1.45], look1: [-0.82, 1.55, -1.45], fov0: 45, fov1: 42, focus: [-0.75, 1.52, -1.45], blur: 1.2 },
  // 9. "then moved to the web in 1996..." — B-ROLL authentic 1990s DIY server rack
  { kind: "cut", id: "web_1996", a: 385, b: 440, spec: { src: "backgrounds/first-server.jpg", zoom0: 1.05, zoom1: 1.22, panX0: -2, panX1: 2, panY0: 4, panY1: -3, rot0: -1.0, rot1: 0.5, tint: "#1d5d7a", accent: "#6df0c2", kicker: "1996 LAUNCH", headline: "PURE HTML", sub: "FAST · ZERO BLOAT" } },
  // 10. "...looking like someone forgot to finish designing it." — dynamic side-tracking slide across CRT
  { kind: "3d", id: "unfinished", a: 441, b: 503, mood: "day", set: "A", cam0: [-0.55, 1.72, 3.65], cam1: [0.68, 1.62, 2.75], look0: [-0.2, 1.52, -1.0], look1: [0.35, 1.44, -0.88], fov0: 47, fov1: 41, focus: [0.35, 1.42, -0.78], blur: 1.15 },
  // 11. "When the dot-com boom hit," — HIGH-ENERGY WHIP into golden chaos room
  { kind: "3d", id: "dotcom", a: 504, b: 546, mood: "golden", set: "B", flashIn: true, cam0: [0.95, 2.15, 6.2], cam1: [0.1, 1.92, 4.75], look0: [0, 1.95, -1.85], look1: [-0.15, 1.85, -1.7], fov0: 55, fov1: 48, roll0: 2.5, roll1: 0, focus: [0, 1.65, -0.9], blur: 0.8 },
  // 12. "rivals chased flashy redesigns and pop-ups." — camera-follow Rival bouncing wildly!
  { kind: "3d", id: "popups", a: 547, b: 625, mood: "golden", set: "B", cam0: [-0.9, 1.86, 4.45], cam1: [0.55, 1.94, 4.05], look0: [-0.55, 1.85, -1.35], look1: [0.45, 1.88, -1.45], fov0: 48, fov1: 46, roll0: -1.5, roll1: 2.0, focus: [0, 1.7, -0.95], blur: 0.9 },
  // 13. "Advertisers knocked on Craigslist's door in 1997." — cold sterile boardroom OTS
  { kind: "3d", id: "knock", a: 626, b: 719, mood: "cold", set: "C", flashIn: true, cam0: [0.65, 1.98, 5.7], cam1: [-0.05, 1.88, 4.65], look0: [-0.3, 1.85, -2.0], look1: [-0.45, 1.88, -2.1], fov0: 50, fov1: 47, focus: [-0.35, 1.65, -1.0], blur: 0.9 },
  // 14. "Founder Craig Newmark said no." — PUNCH-IN + SLAM SHAKE at f744!
  { kind: "3d", id: "said_no", a: 720, b: 764, mood: "cold", set: "C", shakeAt: 744, cam0: [-0.15, 1.95, 4.85], cam1: [-0.45, 2.05, 3.65], look0: [-0.55, 2.05, -2.85], look1: [-0.62, 2.25, -3.15], fov0: 48, fov1: 44, roll0: 0, roll1: -2.2, focus: [-0.65, 2.35, -3.3], blur: 0.8 },
  // 15. "No banners. No clutter." — sharp angle flip to Craig & Jim smiling beside stamped board
  { kind: "3d", id: "noban", a: 765, b: 807, mood: "cold", set: "C", cam0: [-0.55, 1.88, 4.95], cam1: [0.1, 1.84, 4.45], look0: [-0.35, 1.75, -1.6], look1: [-0.25, 1.72, -1.55], fov0: 48, fov1: 46, focus: [-0.35, 1.6, -1.0], blur: 1.0 },
  // 16. "Just fees on a handful of job posts and rentals." — B-ROLL Transamerica Pyramid tilt up
  { kind: "cut", id: "fees", a: 808, b: 885, spec: { src: "backgrounds/sf-pyramid.jpg", zoom0: 1.08, zoom1: 1.24, panX0: -2, panX1: 2, panY0: 6, panY1: -5, rot0: 0.6, rot1: -0.8, tint: "#1c4a75", accent: "#75f5a0", kicker: "SIMPLE REVENUE MODEL", headline: "JOBS & RENTALS", sub: "ONLY SELECT PAID POSTINGS" } },
  // 17. "So did staying ugly kill it?" — HARD DARK SNAP (music dead-stop + sting!)
  { kind: "3d", id: "question", a: 886, b: 926, mood: "night", set: "D", flashIn: true, cam0: [0.55, 1.82, 4.2], cam1: [0.08, 1.72, 3.25], look0: [-0.25, 1.56, -1.2], look1: [-0.5, 1.54, -1.2], fov0: 47, fov1: 43, focus: [-0.5, 1.52, -1.2], blur: 1.25 },
  // 18. "In 2018, an industry research firm estimated..." — B-ROLL dramatic $100 bill zoom
  { kind: "cut", id: "billions", a: 927, b: 1018, flashIn: true, spec: { src: "backgrounds/us-100-bill.jpg", zoom0: 1.15, zoom1: 1.38, panX0: -5, panX1: 5, panY0: 2, panY1: -2, rot0: -1.8, rot1: 1.2, tint: "#134e32", accent: "#75f5a0", kicker: "AIM GROUP · 2018 ESTIMATE*", headline: "$1.03 BILLION*", sub: "PRIVATE CO. · DISPUTED BY NEWMARK" } },
  // 19. "...about one point zero three billion dollars," — night studio hero reveal + rising bars
  { kind: "3d", id: "estimate", a: 1019, b: 1082, mood: "night", set: "D", cam0: [0.35, 2.15, 6.7], cam1: [0.02, 2.24, 5.95], look0: [0, 2.38, -3.0], look1: [0, 2.52, -3.15], fov0: 52, fov1: 49, focus: [0, 2.2, -2.9], blur: 0.75 },
  // 20. "though Newmark says outside estimates are inaccurate." — follow tight on Craig
  { kind: "3d", id: "dispute", a: 1083, b: 1145, mood: "night", set: "D", cam0: [-0.35, 1.78, 3.65], cam1: [-0.82, 1.72, 3.05], look0: [-0.85, 1.56, -1.2], look1: [-0.95, 1.55, -1.2], fov0: 46, fov1: 43, focus: [-0.95, 1.52, -1.2], blur: 1.25 },
  // 21. "Everyone else rebuilt their site to look rich." — ironic golden flashback!
  { kind: "3d", id: "rebuilt", a: 1146, b: 1205, mood: "golden", set: "B", flashIn: true, cam0: [0.65, 2.0, 5.2], cam1: [-0.35, 1.92, 4.45], look0: [0, 1.9, -1.7], look1: [-0.15, 1.85, -1.65], fov0: 51, fov1: 47, roll0: 2.0, roll1: -1.5, focus: [0, 1.65, -0.9], blur: 0.85 },
  // 22. "Craigslist left it ugly, fast, and profitable." — dramatic Dutch roll payoff!
  { kind: "3d", id: "twist", a: 1206, b: 1279, mood: "night", set: "D", flashIn: true, cam0: [0.42, 2.1, 6.4], cam1: [0.04, 1.96, 5.35], look0: [0, 2.26, -2.85], look1: [0, 2.38, -2.95], fov0: 51, fov1: 46, roll0: 0, roll1: -3.5, focus: [0, 1.68, -1.0], blur: 1.0, exposure: -0.06 },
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
  // lively handheld micro-motion on every shot so nothing feels frozen
  pos[0] += Math.sin(t * 2.1) * 0.03;
  pos[1] += Math.sin(t * 2.6 + 1.1) * 0.02;
  let roll = lerp(s.roll0 ?? 0, s.roll1 ?? 0, u);
  // crisp impact shake when the NO. stamp slams
  if (s.shakeAt !== undefined && f >= s.shakeAt && f < s.shakeAt + 12) {
    const k = 1 - (f - s.shakeAt) / 12;
    pos[0] += Math.sin(f * 3.7) * 0.12 * k;
    pos[1] += Math.cos(f * 4.3) * 0.09 * k;
    roll += Math.sin(f * 5.1) * 2.2 * k;
  }
  return { pos, look: lerpV(s.look0, s.look1, u), fov: lerp(s.fov0, s.fov1, u), roll };
};

const HANG = { armL: [8, 10] as [number, number], armR: [8, 10] as [number, number] };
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
};

const Char: React.FC<{
  spec: CharacterSpec; pos: V3; yaw?: number; face: FaceState; pose: object; t: number; camPos: V3; hold?: "phone" | "mug" | null; holdSide?: "L" | "R"; walk?: number; moodName: string;
}> = ({ spec, pos, yaw = 0.3, face, pose, t, camPos, hold, holdSide, walk, moodName }) => (
  <>
    <Character3D {...spec} position={pos} yaw={yaw} t={t} face={face} pose={{ ...pose, walk }} faceCamera={camPos} hold={hold ?? null} holdSide={holdSide} />
    <CastLight at={headOf(pos, spec.height, spec.build)} cam={camPos} mood={moodOf(moodName)} k={0.78} />
  </>
);

const Actors: React.FC<{ shot: Shot3D; f: number; t: number; camPos: V3 }> = ({ shot, f, t, camPos }) => {
  const u = clamp((f - shot.a) / Math.max(1, shot.b - shot.a));
  const talkBob = Math.abs(Math.sin(t * 6.5)) * 2.4;
  switch (shot.id) {
    case "hook":
      return <Char spec={CRAIG} pos={[-0.75, 0, -1.52]} yaw={0.42 + Math.sin(t * 3) * 0.08} face={F.grin} pose={{ ...POINT_R, headTilt: Math.sin(t * 4) * 5, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />;
    case "b_links":
      return <Char spec={CRAIG} pos={[-0.78, 0, -1.5]} yaw={0.5} face={F.smug} pose={{ ...POINT_R, headTilt: -5 }} t={t} camPos={camPos} moodName={shot.mood} />;
    case "b_white":
      return <Char spec={CRAIG} pos={[-0.82, 0, -1.48]} yaw={0.35} face={F.grin} pose={{ ...UP_R, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />;
    case "b_noads":
      return (<>
        <Char spec={CRAIG} pos={[-0.88, 0, -1.45]} yaw={0.4} face={F.smug} pose={{ ...CROSS, headTilt: -4, bob: talkBob * 0.6 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={JIM} pos={[1.38 - u * 0.35, 0, -1.35]} yaw={-0.38} face={F.grin} pose={{ ...waveR(t), bob: talkBob }} walk={u * Math.PI * 3.5} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "thatwas":
      return <Char spec={CRAIG} pos={[-0.78, 0, -1.48]} yaw={0.38} face={F.grin} pose={{ ...POINT_R, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />;
    case "email_list":
      return <Char spec={CRAIG} pos={[-0.55 - u * 0.32, 0, -1.48]} yaw={0.45} face={F.calm} pose={{ ...THINK_R, headTilt: Math.sin(t * 3.2) * 5, bob: talkBob * 0.7 }} hold="mug" holdSide="L" walk={u * Math.PI * 2.5} t={t} camPos={camPos} moodName={shot.mood} />;
    case "unfinished":
      return <Char spec={CRAIG} pos={[-0.82, 0, -1.45]} yaw={0.5} face={F.smug} pose={{ ...POINT_R, headTilt: -6, bob: talkBob * 0.5 }} t={t} camPos={camPos} moodName={shot.mood} />;
    case "dotcom":
    case "rebuilt":
      return (<>
        <Char spec={RIVAL} pos={[-0.75 + Math.sin(t * 3.2) * 0.25, 0, -0.88]} yaw={0.28 + Math.sin(t * 4) * 0.14} face={F.grin} pose={{ ...UP_BOTH, bob: Math.abs(Math.sin(t * 7.5)) * 4.2 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={AD_EXEC} pos={[0.92, 0, -1.02]} yaw={-0.4} face={F.smug} pose={{ ...POINT_R, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "popups":
      return (<>
        <Char spec={RIVAL} pos={[-0.6 + u * 0.75, 0, -0.88]} yaw={0.35 - u * 0.55} face={F.grin} pose={{ ...waveR(t), bob: Math.abs(Math.sin(t * 8.5)) * 4.5 }} walk={u * Math.PI * 5} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={AD_EXEC} pos={[1.05, 0, -1.08]} yaw={-0.45} face={F.shock} pose={{ ...UP_R, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "knock":
      return (<>
        <Char spec={CRAIG} pos={[-0.85, 0, -1.05]} yaw={0.46} face={F.calm} pose={{ ...HANG, headTilt: -3 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={AD_EXEC} pos={[0.68 - u * 0.28, 0, -0.92]} yaw={-0.48} face={F.grin} pose={{ ...POINT_R, bob: talkBob }} walk={u * Math.PI * 3} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "said_no":
      return (<>
        <Char spec={CRAIG} pos={[-0.85, 0, -1.05]} yaw={0.46} face={f < 742 ? F.calm : F.smug} pose={f < 742 ? { ...THINK_R } : { ...CROSS, headTilt: -6, bob: 2 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={AD_EXEC} pos={[0.42, 0, -0.9]} yaw={-0.48} face={f < 744 ? F.grin : F.shock} pose={f < 744 ? POINT_R : { ...UP_BOTH, headTilt: 7 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "noban":
      return (<>
        <Char spec={CRAIG} pos={[-0.85, 0, -1.05]} yaw={0.45} face={F.smug} pose={{ ...CROSS, bob: talkBob * 0.5 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={JIM} pos={[0.25, 0, -1.15]} yaw={-0.25} face={F.grin} pose={{ ...POINT_R, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "question":
      return <Char spec={CRAIG} pos={[-0.82, 0, -1.25]} yaw={0.35 + Math.sin(t * 2.5) * 0.08} face={F.smug} pose={{ ...THINK_R, headTilt: 6, bob: Math.sin(t * 3.5) * 2.0 }} t={t} camPos={camPos} moodName={shot.mood} />;
    case "estimate":
      return (<>
        <Char spec={CRAIG} pos={[-1.05, 0, -1.25]} yaw={0.4} face={F.grin} pose={{ ...UP_BOTH, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={JIM} pos={[1.05, 0, -1.25]} yaw={-0.38} face={F.grin} pose={{ ...waveR(t), bob: talkBob * 0.9 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "dispute":
      return <Char spec={CRAIG} pos={[-0.95, 0, -1.22]} yaw={0.36 + Math.sin(t * 7) * 0.14} face={F.smug} pose={{ ...CROSS, headTilt: Math.sin(t * 7) * 6 }} t={t} camPos={camPos} moodName={shot.mood} />;
    case "twist":
      return (<>
        <Char spec={CRAIG} pos={[-0.95, 0, -1.15]} yaw={0.35} face={F.grin} pose={{ ...UP_R, headTilt: -4, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={JIM} pos={[0.95, 0, -1.15]} yaw={-0.35} face={F.grin} pose={{ ...POINT_R, headTilt: -5, bob: talkBob * 0.8 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    default:
      return null;
  }
};

const ASSET_FILES = [
  "backgrounds/sf-day.jpg",
  "backgrounds/loft-office.jpg",
  "backgrounds/boardroom.jpg",
  "backgrounds/sf-night.jpg",
  "logos/craigslist.svg",
];

export const CraigslistFilm: React.FC<{ from?: number; audio?: boolean }> = ({ from = 0, audio = true }) => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSET_FILES);
  const g = useCurrentFrame() + from;
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#171021" }} />;
  const t = g / 30;
  const shot = shotAt(g);

  // quick 2-frame white flash accent on major mood/cutscene switches
  const flashOpacity = shot.flashIn && g - shot.a < 3 ? (1 - (g - shot.a) / 3) * 0.55 : 0;

  let body: React.ReactNode;
  if (shot.kind === "cut") {
    body = <PhotoCutscene spec={shot.spec} f={g} a={shot.a} b={shot.b} />;
  } else {
    const cam = camFor(shot, g, t);
    const barProg = shot.id === "estimate" || shot.id === "dispute" || shot.id === "twist" ? clamp((g - 1019) / 110) : 0;
    const revSign = g >= 1019 ? back(ramp(g, 1019, 1040)) : 0;
    const logoSign = g >= 1019 ? back(ramp(g, 1028, 1050)) : 0;
    body = (
      <View mood={moodOf(shot.mood)} cam={cam} t={t} focus={shot.focus} blur={shot.blur} exposure={shot.exposure ?? 0} sky={false}>
        {shot.set === "A" ? <SFApartmentSet showStats={shot.id === "b_noads"} /> : null}
        {shot.set === "B" ? <DotComSet /> : null}
        {shot.set === "C" ? <MinimalRejectSet stamped={shot.id === "noban" || (shot.id === "said_no" && g >= 744)} /> : null}
        {shot.set === "D" ? <SFNightStudioSet barProg={barProg} revSign={revSign} logoSign={logoSign} /> : null}
        <Actors shot={shot} f={g} t={t} camPos={cam.pos} />
      </View>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#171021" }}>
      {body}
      {/* Persistent top brand pill */}
      <div style={{ position: "absolute", top: 60, left: 40, padding: "8px 18px", borderRadius: 10, background: "rgba(18,14,28,0.74)", fontFamily: "Poppins, sans-serif", color: "#f7efdc", fontSize: 24, fontWeight: 700, letterSpacing: 3.5 }}>
        STARTUP STORIES <span style={{ color: "#b79aff" }}>{"//"}</span> CRAIGSLIST
      </div>
      {/* Burned-in high-energy word-by-word captions (requested by user) */}
      <CraigslistCaptions t={t} />
      {flashOpacity > 0 ? <AbsoluteFill style={{ background: "#ffffff", opacity: flashOpacity, pointerEvents: "none" }} /> : null}
      {audio ? <Audio src={staticFile("narration/craigslist_v2.mp3")} /> : null}
    </AbsoluteFill>
  );
};
