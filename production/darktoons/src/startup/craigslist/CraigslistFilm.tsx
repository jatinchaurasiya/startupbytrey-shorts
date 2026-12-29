// CraigslistFilm: "Companies That Made Billions By Looking Cheap" (pick #9, script V2).
// Timing locked to production/darktoons/work/craigslist/phrases.json (53.376 s = 1601 f @ 30 fps).
// Pure function of frame number; mixes bright acts (`day`/`golden`) and dark acts (`cold`/`night`), both in color.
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
import { DotComSet, MinimalRejectSet, SFApartmentSet, SFNightStudioSet } from "./Sets";

export const CRAIGSLIST_FRAMES = 1601;
export const CRAIGSLIST_PART = Math.ceil(CRAIGSLIST_FRAMES / 24);

type Shot = {
  id: string; a: number; b: number; mood: string; set: "A" | "B" | "C" | "D";
  cam0: V3; cam1: V3; look0: V3; look1: V3; fov0: number; fov1: number; roll?: number;
  focus: V3; blur: number; exposure?: number;
  lt?: [string, string];
};

// SHOT TABLE (snapped to work/craigslist/phrases.json, 53.38 s = 1601 f @ 30 fps)
// hook     [   0.. 114]  day     Set A  "Companies that made billions by looking as cheap as possible."
// plain    [ 115.. 324]  day     Set A  "Plain blue links. White background. Zero banner ads. And about fifty people..."
// origin   [ 325.. 497]  day     Set A  "That was Craigslist. It started in 1995 as a simple email list in San Francisco,"
// origin2  [ 498.. 646]  day     Set A  "then moved to the web in 1996 looking like someone forgot to finish designing it."
// dotcom   [ 647.. 791]  golden  Set B  "When the dot-com boom hit, rivals chased flashy redesigns and pop-ups."
// knock    [ 792.. 967]  cold    Set C  "Advertisers knocked on Craigslist's door in 1997. Founder Craig Newmark said no." (NO. stamp f938)
// nobanner [ 968..1122]  cold    Set C  "No banners. No clutter. Just fees on a handful of job posts and rentals."
// question [1123..1174]  night   Set D  "So did staying ugly kill it?" (music dead-stop + sting)
// estimate [1175..1439]  night   Set D  "In 2018, an industry research firm estimated Craigslist made about $1.03B..."
// twist    [1440..1600]  night   Set D  "Everyone else rebuilt their site to look rich. Craigslist left it ugly, fast, and profitable."
const SHOTS: Shot[] = [
  { id: "hook", a: 0, b: 114, mood: "day", set: "A", cam0: [0.5, 1.92, 4.45], cam1: [0.28, 1.82, 3.85], look0: [0.0, 1.65, -1.2], look1: [0.08, 1.6, -1.15], fov0: 49, fov1: 46, focus: [0.15, 1.48, -0.9], blur: 0.95, lt: ["COMPANIES THAT LOOKED AS CHEAP AS POSSIBLE", "CRAIGSLIST · 1995–TODAY"] },
  { id: "plain", a: 115, b: 324, mood: "day", set: "A", cam0: [-0.15, 2.0, 5.75], cam1: [0.25, 1.95, 5.15], look0: [0.2, 1.85, -1.8], look1: [0.3, 1.85, -1.8], fov0: 52, fov1: 50, focus: [0.1, 1.55, -1.2], blur: 0.8, lt: ["PLAIN BLUE LINKS · ZERO ADS", "ABOUT 50 EMPLOYEES"] },
  { id: "origin", a: 325, b: 497, mood: "day", set: "A", cam0: [-0.65, 1.9, 4.85], cam1: [-0.35, 1.82, 4.2], look0: [-0.25, 1.75, -1.65], look1: [-0.08, 1.7, -1.4], fov0: 50, fov1: 47, focus: [-0.45, 1.55, -1.1], blur: 1.0, lt: ["CRAIG NEWMARK · SAN FRANCISCO", "EMAIL LIST 1995"] },
  { id: "origin2", a: 498, b: 646, mood: "day", set: "A", cam0: [0.25, 1.76, 3.95], cam1: [0.15, 1.68, 3.4], look0: [0.05, 1.52, -1.0], look1: [0.16, 1.48, -0.95], fov0: 47, fov1: 43, focus: [0.35, 1.42, -0.78], blur: 1.25, lt: ["ON THE WEB · 1996", "PURE HTML · NO REDESIGN"] },
  { id: "dotcom", a: 647, b: 791, mood: "golden", set: "B", cam0: [0.45, 2.05, 5.85], cam1: [-0.2, 1.95, 5.15], look0: [0, 1.92, -1.85], look1: [0, 1.88, -1.8], fov0: 52, fov1: 49, focus: [0, 1.65, -0.9], blur: 0.85, lt: ["THE DOT-COM BOOM", "FLASHY REDESIGNS & POP-UPS"] },
  { id: "knock", a: 792, b: 967, mood: "cold", set: "C", cam0: [0.45, 1.95, 5.65], cam1: [0.18, 1.88, 5.15], look0: [-0.35, 1.85, -2.0], look1: [-0.42, 1.85, -2.1], fov0: 50, fov1: 48, focus: [-0.35, 1.65, -1.0], blur: 0.9, lt: ["ADVERTISERS KNOCKED · 1997", "BANNER ADS REJECTED"] },
  { id: "nobanner", a: 968, b: 1122, mood: "cold", set: "C", cam0: [-0.35, 1.95, 5.35], cam1: [-0.2, 1.9, 4.8], look0: [-0.4, 1.85, -2.0], look1: [-0.32, 1.82, -1.9], fov0: 50, fov1: 48, focus: [-0.35, 1.6, -1.0], blur: 1.0, lt: ["NO BANNERS. NO CLUTTER.", "FEES: SELECT JOBS & RENTALS"] },
  { id: "question", a: 1123, b: 1174, mood: "night", set: "D", cam0: [0.45, 1.82, 4.35], cam1: [0.22, 1.72, 3.75], look0: [-0.15, 1.56, -1.2], look1: [-0.1, 1.52, -1.2], fov0: 47, fov1: 45, focus: [0, 1.52, -1.2], blur: 1.2, lt: ["SO DID STAYING UGLY KILL IT?", "SAN FRANCISCO · NIGHT"] },
  { id: "estimate", a: 1175, b: 1439, mood: "night", set: "D", cam0: [0.25, 2.15, 6.8], cam1: [0.05, 2.22, 6.2], look0: [0, 2.35, -3.0], look1: [0, 2.48, -3.1], fov0: 52, fov1: 50, focus: [0, 2.2, -2.9], blur: 0.75, lt: ["EST. ~$1.03B IN 2018*", "*AIM GROUP · DISPUTED BY NEWMARK"] },
  { id: "twist", a: 1440, b: 1600, mood: "night", set: "D", cam0: [0.3, 2.08, 6.45], cam1: [0.08, 1.98, 5.8], look0: [0, 2.22, -2.8], look1: [0, 2.35, -2.9], fov0: 51, fov1: 48, roll: -3, focus: [0, 1.65, -0.9], blur: 1.05, exposure: -0.08, lt: ["UGLY. FAST. PROFITABLE.", "CRAIGSLIST · EST. 1995"] },
];
const shotAt = (f: number): Shot => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];

const lerpV = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const smooth01 = (x: number) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
const ramp = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
const back = (t: number) => { const x = clamp(t) - 1; return x * x * (2.7 * x + 1.7) + 1; };

const camFor = (s: Shot, f: number, t: number): Cam => {
  const span = Math.max(1, s.b - s.a);
  const u = smooth01((f - s.a) / span);
  const pos = lerpV(s.cam0, s.cam1, u);
  pos[0] += Math.sin(t * 0.7) * 0.02;
  pos[1] += Math.sin(t * 0.9 + 1) * 0.015;
  return { pos, look: lerpV(s.look0, s.look1, u), fov: lerp(s.fov0, s.fov1, u), roll: (s.roll ?? 0) * u };
};

const HANG = { armL: [8, 10] as [number, number], armR: [8, 10] as [number, number] };
const POINT_R = { armL: [8, 10] as [number, number], armR: [72, 6] as [number, number], armRFwd: 55 };
const UP_R = { armL: [8, 10] as [number, number], armR: [158, 18] as [number, number], armRFwd: 15 };
const CROSS = { armL: [38, 125] as [number, number], armR: [38, 125] as [number, number], armLFwd: 45, armRFwd: 45 };
const THINK_R = { armL: [8, 10] as [number, number], armR: [52, 135] as [number, number], armRFwd: 30 };

const F = {
  calm: { eyes: "open" as const, mouth: "smile" as const, brows: "neutral" as const },
  grin: { eyes: "open" as const, mouth: "grin" as const, brows: "raised" as const },
  smug: { eyes: "half" as const, mouth: "smirk" as const, brows: "neutral" as const },
  shock: { eyes: "wide" as const, mouth: "o" as const, brows: "raised" as const },
};

const Char: React.FC<{
  spec: CharacterSpec; pos: V3; yaw?: number; face: FaceState; pose: object; t: number; camPos: V3; hold?: "phone" | "mug" | null; holdSide?: "L" | "R"; moodName: string;
}> = ({ spec, pos, yaw = 0.3, face, pose, t, camPos, hold, holdSide, moodName }) => (
  <>
    <Character3D {...spec} position={pos} yaw={yaw} t={t} face={face} pose={pose} faceCamera={camPos} hold={hold ?? null} holdSide={holdSide} />
    <CastLight at={headOf(pos, spec.height, spec.build)} cam={camPos} mood={moodOf(moodName)} k={0.75} />
  </>
);

const Actors: React.FC<{ shot: Shot; f: number; t: number; camPos: V3 }> = ({ shot, f, t, camPos }) => {
  switch (shot.id) {
    case "hook":
      return <Char spec={CRAIG} pos={[-0.75, 0, -1.55]} yaw={0.4} face={F.calm} pose={{ ...POINT_R, headTilt: -4 }} t={t} camPos={camPos} moodName={shot.mood} />;
    case "plain":
      return (<>
        <Char spec={CRAIG} pos={[-0.9, 0, -1.45]} yaw={0.38} face={f < 245 ? F.calm : F.smug} pose={{ ...CROSS, headTilt: -3 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={JIM} pos={[1.15, 0, -1.35]} yaw={-0.35} face={F.calm} pose={{ ...THINK_R, headTilt: 4 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "origin":
      return <Char spec={CRAIG} pos={[-0.85, 0, -1.5]} yaw={0.42} face={f < 400 ? F.calm : F.grin} pose={f < 400 ? { ...THINK_R, bob: Math.sin(t * 2) * 1.2 } : POINT_R} hold="mug" holdSide="L" t={t} camPos={camPos} moodName={shot.mood} />;
    case "origin2":
      return <Char spec={CRAIG} pos={[-0.75, 0, -1.45]} yaw={0.48} face={F.smug} pose={{ ...POINT_R, headTilt: -4, bob: Math.sin(t * 2.2) * 1.0 }} t={t} camPos={camPos} moodName={shot.mood} />;
    case "dotcom":
      return (<>
        <Char spec={RIVAL} pos={[-0.65, 0, -0.85]} yaw={0.3} face={F.grin} pose={{ ...UP_R, bob: Math.abs(Math.sin(t * 4.5)) * 2.5 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={AD_EXEC} pos={[0.95, 0, -1.05]} yaw={-0.4} face={F.smug} pose={POINT_R} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "knock":
      return (<>
        <Char spec={CRAIG} pos={[-0.85, 0, -1.05]} yaw={0.45} face={f < 930 ? F.calm : F.smug} pose={f < 930 ? HANG : { ...CROSS, headTilt: -5 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={AD_EXEC} pos={[0.45, 0, -0.9]} yaw={-0.48} face={f < 935 ? F.grin : F.shock} pose={f < 935 ? POINT_R : { ...HANG, headTilt: 6 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "nobanner":
      return (<>
        <Char spec={CRAIG} pos={[-0.85, 0, -1.05]} yaw={0.45} face={F.calm} pose={CROSS} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={JIM} pos={[0.25, 0, -1.15]} yaw={-0.2} face={F.smug} pose={POINT_R} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "question":
      return <Char spec={CRAIG} pos={[-0.85, 0, -1.25]} yaw={0.35} face={F.smug} pose={{ ...THINK_R, headTilt: 5, bob: Math.sin(t * 2) * 1.4 }} t={t} camPos={camPos} moodName={shot.mood} />;
    case "estimate":
      return (<>
        <Char spec={CRAIG} pos={[-1.05, 0, -1.25]} yaw={0.4} face={F.grin} pose={{ ...UP_R, bob: Math.sin(t * 3) * 1.5 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={JIM} pos={[1.05, 0, -1.25]} yaw={-0.38} face={F.calm} pose={CROSS} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "twist":
      return (<>
        <Char spec={CRAIG} pos={[-0.95, 0, -1.15]} yaw={0.35} face={F.smug} pose={{ ...CROSS, headTilt: -4 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={JIM} pos={[0.95, 0, -1.15]} yaw={-0.35} face={F.grin} pose={{ ...POINT_R, headTilt: -5 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    default:
      return null;
  }
};

const LowerThird: React.FC<{ shot: Shot; f: number }> = ({ shot, f }) => {
  if (!shot.lt) return null;
  const o = Math.min(clamp((f - shot.a) / 8), clamp((shot.b - f) / 8));
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 48, bottom: 330, opacity: o, fontFamily: "Poppins, sans-serif", pointerEvents: "none" }}>
      <div style={{ width: 72, height: 5, background: "#a77ef5", marginBottom: 14 }} />
      <div style={{ color: "#f7efdc", fontSize: 34, fontWeight: 800, letterSpacing: 1.4, textShadow: "0 3px 14px rgba(0,0,0,.8)", maxWidth: 920 }}>{shot.lt[0]}</div>
      <div style={{ color: "#e8dcc0", fontSize: 24, fontWeight: 600, letterSpacing: 2.8, marginTop: 8, textShadow: "0 2px 10px rgba(0,0,0,.8)" }}>{shot.lt[1]}</div>
    </div>
  );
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
  const cam = camFor(shot, g, t);
  const barProg = shot.id === "estimate" || shot.id === "twist" ? clamp((g - 1175) / 165) : 0;
  const revSign = g >= 1175 ? back(ramp(g, 1185, 1212)) : 0;
  const logoSign = g >= 1175 ? back(ramp(g, 1198, 1226)) : 0;
  return (
    <AbsoluteFill style={{ background: "#171021" }}>
      <View mood={moodOf(shot.mood)} cam={cam} t={t} focus={shot.focus} blur={shot.blur} exposure={shot.exposure ?? 0} sky={false}>
        {shot.set === "A" ? <SFApartmentSet showStats={shot.id === "plain" && g >= 240} /> : null}
        {shot.set === "B" ? <DotComSet /> : null}
        {shot.set === "C" ? <MinimalRejectSet stamped={shot.id === "nobanner" || (shot.id === "knock" && g >= 938)} /> : null}
        {shot.set === "D" ? <SFNightStudioSet barProg={barProg} revSign={revSign} logoSign={logoSign} /> : null}
        <Actors shot={shot} f={g} t={t} camPos={cam.pos} />
      </View>
      <div style={{ position: "absolute", top: 60, left: 40, padding: "8px 18px", borderRadius: 10, background: "rgba(18,14,28,0.68)", fontFamily: "Poppins, sans-serif", color: "#f7efdc", fontSize: 24, fontWeight: 700, letterSpacing: 3.5 }}>
        STARTUP STORIES <span style={{ color: "#b79aff" }}>{"//"}</span> CRAIGSLIST
      </div>
      <LowerThird shot={shot} f={g} />
      {audio ? <Audio src={staticFile("narration/craigslist.mp3")} /> : null}
    </AbsoluteFill>
  );
};
