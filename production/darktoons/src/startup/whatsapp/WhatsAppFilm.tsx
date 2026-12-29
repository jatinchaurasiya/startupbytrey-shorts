// WhatsAppFilm: "Founders Who Started On Food Stamps" (pick #2, Jan Koum / WhatsApp / $19B Facebook deal).
// 16 rapid camera-following cuts (~2.56s avg), 5 real-photo Ken-Burns B-roll cutscenes,
// official WhatsApp + Facebook logos, word-by-word yellow pop captions, slam shakes, flashes, Dutch roll payoff.
// Strictly locked to production/darktoons/work/whatsapp/phrases.json (40.99 s = 1230 f).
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
import { BRIAN, FB_EXEC, JAN } from "./cast";
import { BenefitsDoorSet, WhatsAppLoftSet, WhatsAppStageSet } from "./Sets";
import { WhatsAppCaptions } from "./WhatsAppCaptions";

export const WA_FRAMES = 1230;
export const WA_PART = Math.ceil(WA_FRAMES / 24);

type Shot3D = {
  kind: "3d"; id: string; a: number; b: number; mood: string; set: "A" | "B" | "C";
  cam0: V3; cam1: V3; look0: V3; look1: V3; fov0: number; fov1: number;
  roll0?: number; roll1?: number; focus: V3; blur: number; exposure?: number;
  flashIn?: boolean; shakeAt?: number;
  signed?: boolean;
};
type ShotCut = { kind: "cut"; id: string; a: number; b: number; spec: CutsceneSpec; flashIn?: boolean };
type Shot = Shot3D | ShotCut;

const SHOTS: Shot[] = [
  // 1. Hook — benefits office door!
  { kind: "3d", id: "hook_door", a: 0, b: 45, mood: "cold", set: "A", signed: false, cam0: [0.65, 1.92, 5.1], cam1: [0.15, 1.82, 4.1], look0: [0.0, 1.75, -1.8], look1: [-0.1, 1.72, -1.9], fov0: 50, fov1: 46, focus: [-0.1, 1.6, -1.2], blur: 0.9 },
  // 2. "Years later, he signed a $19B deal at that exact same door."
  { kind: "3d", id: "hook_signed", a: 46, b: 165, mood: "cold", set: "A", flashIn: true, signed: true, shakeAt: 52, cam0: [0.4, 2.0, 5.3], cam1: [0.05, 1.95, 4.45], look0: [0.25, 1.88, -2.0], look1: [0.4, 1.95, -2.2], fov0: 50, fov1: 47, focus: [0.3, 1.7, -1.3], blur: 0.85 },
  // 3. "At sixteen, Jan Koum moved from Ukraine..." — B-ROLL Kyiv Independence Square
  { kind: "cut", id: "kyiv", a: 166, b: 225, flashIn: true, spec: { src: "backgrounds/kyiv-square.jpg", zoom0: 1.06, zoom1: 1.24, panX0: -2, panX1: 2, panY0: 2, panY1: -2, rot0: -0.8, rot1: 0.6, tint: "#1a3b6e", accent: "#ffe047", kicker: "AGE 16 · UKRAINE", headline: "NEW START", sub: "IMMIGRATED TO THE U.S." } },
  // 4. "...to Mountain View, California." — B-ROLL Mountain View station sign
  { kind: "cut", id: "mv", a: 226, b: 285, spec: { src: "backgrounds/mv-station.jpg", zoom0: 1.08, zoom1: 1.26, panX0: 2, panX1: -2, panY0: 3, panY1: -3, rot0: 0.7, rot1: -0.6, tint: "#3b2c1a", accent: "#75f5a0", kicker: "CALIFORNIA · 1992", headline: "MOUNTAIN VIEW", sub: "STARTING FROM ZERO" } },
  // 5. "Money was tight. His family relied on food stamps..."
  { kind: "3d", id: "struggle", a: 286, b: 422, mood: "cold", set: "A", signed: false, cam0: [-0.5, 1.88, 4.95], cam1: [0.15, 1.82, 4.15], look0: [0.05, 1.78, -1.9], look1: [0.35, 1.88, -2.1], fov0: 50, fov1: 46, focus: [0.0, 1.6, -1.2], blur: 0.9 },
  // 6. "He didn't forget that struggle. In 2009, with Brian Acton, he built WhatsApp."
  { kind: "3d", id: "loft", a: 423, b: 553, mood: "day", set: "B", flashIn: true, cam0: [0.55, 1.92, 4.9], cam1: [0.08, 1.78, 3.85], look0: [-0.15, 1.62, -1.3], look1: [0.1, 1.54, -1.0], fov0: 50, fov1: 45, focus: [0.05, 1.48, -0.9], blur: 0.9 },
  // 7. "One simple promise: no ads,"
  { kind: "3d", id: "noads", a: 554, b: 612, mood: "day", set: "B", cam0: [0.65, 1.62, 2.55], cam1: [0.4, 1.54, 1.98], look0: [0.35, 1.48, -0.88], look1: [0.35, 1.48, -0.88], fov0: 44, fov1: 39, focus: [0.35, 1.48, -0.85], blur: 1.4 },
  // 8. "no games,"
  { kind: "3d", id: "nogames", a: 613, b: 637, mood: "day", set: "B", cam0: [-0.85, 1.56, 3.35], cam1: [-0.55, 1.65, 2.9], look0: [-0.75, 1.65, -1.4], look1: [-0.85, 1.72, -1.5], fov0: 48, fov1: 44, roll0: -2, roll1: 1, focus: [-0.75, 1.52, -1.35], blur: 1.1 },
  // 9. "no gimmicks — just fast messaging for everyone."
  { kind: "3d", id: "fast_msg", a: 638, b: 716, mood: "day", set: "B", cam0: [-0.45, 1.88, 4.75], cam1: [0.22, 1.82, 4.1], look0: [-0.15, 1.62, -1.3], look1: [0.1, 1.56, -1.1], fov0: 50, fov1: 46, focus: [-0.1, 1.5, -1.0], blur: 0.95 },
  // 10. "It exploded worldwide." — B-ROLL glowing Earth lights!
  { kind: "cut", id: "worldwide", a: 717, b: 760, flashIn: true, spec: { src: "backgrounds/earth-lights.jpg", zoom0: 1.08, zoom1: 1.28, panX0: -3, panX1: 3, panY0: 2, panY1: -2, rot0: -0.9, rot1: 0.8, tint: "#0a4a2b", accent: "#25d366", kicker: "WORLDWIDE EXPLOSION", headline: "WHATSAPP", sub: "NO ADS · PURE SPEED" } },
  // 11. "Then in February 2014, Facebook stepped up..." — B-ROLL real Facebook HQ!
  { kind: "cut", id: "fb_cut", a: 761, b: 845, spec: { src: "backgrounds/fb-hq.jpg", zoom0: 1.06, zoom1: 1.24, panX0: 3, panX1: -3, panY0: 1, panY1: -1, rot0: 0.7, rot1: -0.6, tint: "#103a8c", accent: "#ffe047", kicker: "FEBRUARY 2014", headline: "FACEBOOK", sub: "1 HACKER WAY · MENLO PARK" } },
  // 12. "...bought WhatsApp for about $19 billion..." — B-ROLL $100 bill!
  { kind: "cut", id: "cash_19b", a: 846, b: 890, flashIn: true, spec: { src: "backgrounds/us-100-bill.jpg", zoom0: 1.15, zoom1: 1.38, panX0: -5, panX1: 5, panY0: 2, panY1: -2, rot0: -1.6, rot1: 1.0, tint: "#0e4d2d", accent: "#75f5a0", kicker: "ACQUISITION DEAL", headline: "$19 BILLION", sub: "CASH + STOCK" } },
  // 13. "...in cash and stock." — night $19B stage!
  { kind: "3d", id: "stage_19b", a: 891, b: 944, mood: "night", set: "C", flashIn: true, cam0: [0.35, 2.15, 6.6], cam1: [0.02, 2.22, 5.8], look0: [0, 2.38, -3.0], look1: [0, 2.5, -3.15], fov0: 52, fov1: 49, focus: [0, 2.2, -2.9], blur: 0.75 },
  // 14. "Reportedly, Koum insisted on signing..." — BENEFITS DOOR SIGNED SLAM!
  { kind: "3d", id: "door_sign", a: 945, b: 1089, mood: "cold", set: "A", flashIn: true, signed: true, shakeAt: 955, cam0: [0.45, 1.98, 5.2], cam1: [0.05, 1.92, 4.3], look0: [0.15, 1.85, -2.0], look1: [0.35, 1.95, -2.2], fov0: 50, fov1: 46, focus: [0.2, 1.65, -1.2], blur: 0.85 },
  // 15. "The exact door he once queued at..." — MUSIC DEAD-STOP + dramatic low snap!
  { kind: "3d", id: "twist_door", a: 1090, b: 1134, mood: "cold", set: "A", flashIn: true, signed: true, cam0: [-0.55, 1.82, 4.4], cam1: [-0.25, 1.78, 3.85], look0: [-0.35, 1.7, -1.8], look1: [-0.2, 1.68, -1.8], fov0: 48, fov1: 45, focus: [-0.3, 1.55, -1.1], blur: 1.0 },
  // 16. "...became the door that changed his life forever." — Dutch roll payoff!
  { kind: "3d", id: "twist", a: 1135, b: 1229, mood: "night", set: "C", flashIn: true, cam0: [0.42, 2.12, 6.3], cam1: [0.04, 1.98, 5.2], look0: [0, 2.26, -2.85], look1: [0, 2.38, -2.95], fov0: 51, fov1: 46, roll0: 0, roll1: -3.5, focus: [0, 1.7, -1.0], blur: 1.0, exposure: 0.06 },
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

const HANG = { armL: [8, 10] as [number, number], armR: [8, 10] as [number, number] };
const POINT_R = { armL: [8, 10] as [number, number], armR: [74, 8] as [number, number], armRFwd: 55 };
const UP_R = { armL: [8, 10] as [number, number], armR: [158, 18] as [number, number], armRFwd: 15 };
const UP_BOTH = { armL: [158, 18] as [number, number], armR: [158, 18] as [number, number], armLFwd: 15, armRFwd: 15 };
const CROSS = { armL: [38, 125] as [number, number], armR: [38, 125] as [number, number], armLFwd: 45, armRFwd: 45 };
const waveR = (t: number) => ({ armL: [8, 10] as [number, number], armR: [148, 26 + Math.sin(t * 10) * 18] as [number, number], armRFwd: 22 });

const F = {
  calm: { eyes: "open" as const, mouth: "smile" as const, brows: "neutral" as const },
  grin: { eyes: "open" as const, mouth: "grin" as const, brows: "raised" as const },
  tired: { eyes: "half" as const, mouth: "flat" as const, brows: "worried" as const },
};

const Char: React.FC<{
  spec: CharacterSpec; pos: V3; yaw?: number; face: FaceState; pose: object; t: number; camPos: V3; walk?: number; moodName: string;
}> = ({ spec, pos, yaw = 0.3, face, pose, t, camPos, walk, moodName }) => (
  <>
    <Character3D {...spec} position={pos} yaw={yaw} t={t} face={face} pose={{ ...pose, walk }} faceCamera={camPos} />
    <CastLight at={headOf(pos, spec.height, spec.build)} cam={camPos} mood={moodOf(moodName)} k={0.85} />
  </>
);

const Actors: React.FC<{ shot: Shot3D; f: number; t: number; camPos: V3 }> = ({ shot, f, t, camPos }) => {
  const u = clamp((f - shot.a) / Math.max(1, shot.b - shot.a));
  const talkBob = Math.abs(Math.sin(t * 6.8)) * 2.5;
  switch (shot.id) {
    case "hook_door":
    case "struggle":
      return <Char spec={JAN} pos={[-0.75, 0, -1.35]} yaw={0.38} face={F.tired} pose={{ ...HANG, headTilt: 5 }} t={t} camPos={camPos} moodName={shot.mood} />;
    case "hook_signed":
    case "door_sign":
    case "twist_door":
      return (<>
        <Char spec={JAN} pos={[-0.85, 0, -1.25]} yaw={0.4} face={F.grin} pose={{ ...UP_R, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={FB_EXEC} pos={[0.45, 0, -1.28]} yaw={-0.4} face={F.calm} pose={POINT_R} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "loft":
    case "noads":
    case "nogames":
    case "fast_msg":
      return (<>
        <Char spec={JAN} pos={[-0.82, 0, -1.45]} yaw={0.42} face={F.grin} pose={{ ...POINT_R, bob: talkBob * 0.8 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={BRIAN} pos={[1.15 - u * 0.25, 0, -1.35]} yaw={-0.38} face={F.grin} pose={{ ...waveR(t), bob: talkBob }} walk={u * Math.PI * 2.5} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "stage_19b":
    case "twist":
      return (<>
        <Char spec={JAN} pos={[-0.95, 0, -1.15]} yaw={0.36} face={F.grin} pose={{ ...UP_BOTH, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={BRIAN} pos={[0.82, 0, -1.22]} yaw={-0.36} face={F.grin} pose={{ ...CROSS, bob: talkBob * 0.7 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    default:
      return null;
  }
};

const ASSET_FILES = ["backgrounds/loft-office.jpg", "backgrounds/sf-night.jpg", "logos/whatsapp.svg", "logos/whatsapp_white.svg"];

export const WhatsAppFilm: React.FC<{ from?: number; audio?: boolean }> = ({ from = 0, audio = true }) => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSET_FILES);
  const g = useCurrentFrame() + from;
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#0b1c18" }} />;
  const t = g / 30;
  const shot = shotAt(g);
  const flashOpacity = shot.flashIn && g - shot.a < 3 ? (1 - (g - shot.a) / 3) * 0.55 : 0;

  let body: React.ReactNode;
  if (shot.kind === "cut") {
    body = <PhotoCutscene spec={shot.spec} f={g} a={shot.a} b={shot.b} />;
  } else {
    const cam = camFor(shot, g, t);
    const barProg = shot.id === "stage_19b" ? clamp((g - 891) / 50) : shot.id === "twist" ? 1 : 0;
    const logoSign = shot.id === "stage_19b" ? back(ramp(g, 891, 912)) : shot.id === "twist" ? 1 : 0;
    const valSign = shot.id === "stage_19b" ? back(ramp(g, 900, 922)) : shot.id === "twist" ? 1 : 0;
    body = (
      <View mood={moodOf(shot.mood)} cam={cam} t={t} focus={shot.focus} blur={shot.blur} exposure={shot.exposure ?? 0} sky={false}>
        {shot.set === "A" ? <BenefitsDoorSet signed={shot.signed ?? false} /> : null}
        {shot.set === "B" ? <WhatsAppLoftSet /> : null}
        {shot.set === "C" ? <WhatsAppStageSet barProg={barProg} logoSign={logoSign} valSign={valSign} /> : null}
        <Actors shot={shot} f={g} t={t} camPos={cam.pos} />
      </View>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#0b1c18" }}>
      {body}
      <div style={{ position: "absolute", top: 60, left: 40, padding: "8px 18px", borderRadius: 10, background: "rgba(10,30,22,0.78)", fontFamily: "Poppins, sans-serif", color: "#f7efdc", fontSize: 24, fontWeight: 700, letterSpacing: 3.5 }}>
        STARTUP STORIES <span style={{ color: "#25d366" }}>{"//"}</span> WHATSAPP
      </div>
      <WhatsAppCaptions t={t} />
      {flashOpacity > 0 ? <AbsoluteFill style={{ background: "#ffffff", opacity: flashOpacity, pointerEvents: "none" }} /> : null}
      {audio ? <Audio src={staticFile("narration/whatsapp_v2.mp3")} /> : null}
    </AbsoluteFill>
  );
};
