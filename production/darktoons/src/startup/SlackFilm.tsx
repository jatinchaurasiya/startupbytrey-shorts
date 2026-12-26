// SlackFilm: "Side Projects That Outlived The Whole Company" — the SAME Ahmed-style story/content as
// shorts/slack-internal-tool (random pick #5, script V2, 60.77s voice), re-rendered in the inkbeat
// dark-toons look adapted for vertical startup stories: full 3D toon characters (no stick figures),
// LIGHT and DARK colour moods per act, proper Slack logo, real photo backgrounds (see Sets.tsx).
// Pure function of the frame number: shot table below is timed to work/phrases.json of the voiceover.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Character3D, headOf } from "../inkbeat/char/Character3D";
import type { CharacterSpec, FaceState } from "../inkbeat/char/Character3D";
import { CastLight } from "../inkbeat/core/castLight";
import { useFonts } from "../inkbeat/core/frame";
import { moodOf } from "../inkbeat/core/moods";
import type { Cam } from "../inkbeat/core/rig";
import { View } from "../inkbeat/core/View";
import { clamp, lerp } from "../inkbeat/util";
import type { V3 } from "../inkbeat/types";
import { FOUNDER_A, FOUNDER_B, FOUNDER_C, INVESTOR } from "./cast";
import { BoardroomSet, LoftSet, NightDeskSet, RooftopSet } from "./Sets";
import { usePreloadTextures } from "./assets";

export const SLACK_FRAMES = 1823;
export const SLACK_PART = 456;

type Shot = {
  id: string; a: number; b: number; mood: string; set: "A" | "B" | "C" | "D";
  cam0: V3; cam1: V3; look0: V3; look1: V3; fov0: number; fov1: number; roll?: number;
  focus: V3; blur: number; exposure?: number;
  lt?: [string, string];
};

const SHOTS: Shot[] = [
  { id: "hook", a: 0, b: 179, mood: "night", set: "A", cam0: [0.9, 1.75, 3.4], cam1: [0.55, 1.62, 2.8], look0: [-0.2, 1.45, -1.2], look1: [0, 1.42, -1.2], fov0: 46, fov1: 44, focus: [-0.55, 1.52, -1.75], blur: 1.6, lt: ["SIDE PROJECTS THAT OUTLIVED THE COMPANY", "THE INTERNAL TOOL STORY"] },
  { id: "chance", a: 180, b: 268, mood: "day", set: "B", cam0: [0, 1.95, 5.6], cam1: [0.3, 2.05, 5.1], look0: [0, 1.4, -1], look1: [0, 1.45, -1], fov0: 50, fov1: 48, focus: [0, 1.45, -1.1], blur: 0.9, lt: ["$5,000,000 SECOND CHANCE", "THE GAME DIES · THE TEAM STAYS"] },
  { id: "shutdown", a: 269, b: 418, mood: "cold", set: "C", cam0: [0.7, 1.9, 5.8], cam1: [0.4, 1.82, 5.2], look0: [-1.2, 1.85, -2.2], look1: [-1.15, 1.8, -2.2], fov0: 48, fov1: 46, focus: [0, 1.55, -1], blur: 0.9, lt: ["GLITCH SHUT DOWN", "2012 · GAME OVER"] },
  { id: "leaving", a: 419, b: 505, mood: "day", set: "B", cam0: [-0.4, 2.0, 5.2], cam1: [0.5, 1.9, 4.7], look0: [0.2, 1.35, -1.1], look1: [0.25, 1.35, -1.1], fov0: 48, fov1: 46, focus: [0, 1.45, -1.2], blur: 1.0, lt: ["PLAYERS LEFT IN MINUTES", "THE GAME WAS TOO CONFUSING"] },
  { id: "money", a: 506, b: 664, mood: "cold", set: "C", cam0: [-1.85, 2.25, 4.4], cam1: [-1.85, 2.15, 3.9], look0: [-1.9, 2.0, -3.2], look1: [-1.9, 1.95, -3.2], fov0: 46, fov1: 44, focus: [-1.9, 2.5, -3.44], blur: 0.7, lt: ["$5M LEFT — NO PRODUCT", "INVESTORS AT THE TABLE"] },
  { id: "backed", a: 665, b: 779, mood: "cold", set: "C", cam0: [0.8, 1.85, 5.4], cam1: [0.5, 1.78, 4.9], look0: [-1.1, 1.8, -2.2], look1: [-1.05, 1.75, -2.2], fov0: 48, fov1: 46, focus: [0, 1.55, -1], blur: 0.9, lt: ["A GAME, NOT OFFICE CHAT", "THE PIVOT NOBODY BACKED"] },
  { id: "except", a: 780, b: 931, mood: "day", set: "B", cam0: [0.35, 1.85, 5.4], cam1: [0.55, 1.95, 4.9], look0: [0, 1.42, -0.9], look1: [0, 1.45, -0.8], fov0: 46, fov1: 44, focus: [0, 1.5, -0.6], blur: 1.2, lt: ["EXCEPT ONE THING", "THEIR OWN INTERNAL CHAT"] },
  { id: "cities", a: 932, b: 1027, mood: "day", set: "B", cam0: [0, 2.35, 6.2], cam1: [0.25, 2.45, 5.7], look0: [0, 1.8, -2], look1: [0, 1.85, -2], fov0: 52, fov1: 50, focus: [0, 1.7, -2], blur: 0.6, lt: ["VANCOUVER · SAN FRANCISCO · NEW YORK", "ONE TEAM, THREE CITIES"] },
  { id: "macro", a: 1028, b: 1155, mood: "day", set: "B", cam0: [0.45, 1.55, 2.3], cam1: [0.3, 1.5, 1.85], look0: [0, 1.42, 0.2], look1: [0, 1.4, 0.2], fov0: 38, fov1: 36, focus: [0, 1.42, 0.28], blur: 2.2 },
  { id: "lived", a: 1156, b: 1375, mood: "night", set: "A", cam0: [0.4, 1.7, 3.2], cam1: [0.65, 1.6, 2.65], look0: [-0.2, 1.45, -1.3], look1: [-0.15, 1.42, -1.3], fov0: 45, fov1: 42, focus: [-0.55, 1.52, -1.75], blur: 1.6, lt: ["WHAT IF THIS IS THE PRODUCT?", "ASKED INSIDE THE TOOL ITSELF"] },
  { id: "release", a: 1376, b: 1481, mood: "golden", set: "D", cam0: [0, 1.9, 6.2], cam1: [0.4, 2.3, 6.7], look0: [0, 2.2, -2.5], look1: [0, 2.3, -2.5], fov0: 50, fov1: 50, focus: [0, 1.6, -0.5], blur: 0.8, lt: ["SLACK — AUGUST 2013", "THE SIDE PROJECT GOES PUBLIC"] },
  { id: "signup", a: 1482, b: 1654, mood: "golden", set: "D", cam0: [0.45, 2.3, 6.6], cam1: [0.15, 2.1, 5.9], look0: [0, 2.3, -2.4], look1: [0, 2.3, -2.4], fov0: 50, fov1: 48, focus: [0, 1.6, -0.5], blur: 0.8, lt: ["$1,000,000 IN 3 DAYS", "SUBSCRIPTIONS, IMMEDIATELY"] },
  { id: "twist", a: 1655, b: 1822, mood: "golden", set: "D", cam0: [0.3, 2.05, 6.3], cam1: [0.1, 1.95, 5.7], look0: [0, 2.3, -2.2], look1: [0, 2.35, -2.2], fov0: 47, fov1: 45, roll: -3, focus: [0, 1.6, -0.4], blur: 1.2, exposure: -0.15, lt: ["THE GAME DIED. THE TOOL DIDN'T.", "GLITCH 2011–2012 · SLACK 2013–"] },
];
const EDGE = "\u2013";
SHOTS.forEach((s) => { if (s.lt) s.lt = [s.lt[0].replace(/-/g, EDGE), s.lt[1]]; });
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

// pose/face vocabulary (degrees: [shoulder, elbow], 0 = hanging)
const HANG = { armL: [8, 10] as [number, number], armR: [8, 10] as [number, number] };
const POINT_R = { armL: [8, 10] as [number, number], armR: [72, 6] as [number, number], armRFwd: 55 };
const UP_R = { armL: [8, 10] as [number, number], armR: [158, 18] as [number, number], armRFwd: 15 };
const UP_BOTH = { armL: [158, 18] as [number, number], armR: [158, 18] as [number, number], armLFwd: 15, armRFwd: 15 };
const CROSS = { armL: [38, 125] as [number, number], armR: [38, 125] as [number, number], armLFwd: 45, armRFwd: 45 };
const THINK_R = { armL: [8, 10] as [number, number], armR: [52, 135] as [number, number], armRFwd: 30 };
const waveR = (t: number) => ({ armL: [8, 10] as [number, number], armR: [152, 28 + Math.sin(t * 7) * 14] as [number, number], armRFwd: 20 });
const cheerBob = (t: number, seed: number) => Math.abs(Math.sin(t * 5 + seed)) * 3;

const F = {
  tired: { eyes: "half" as const, mouth: "flat" as const, brows: "worried" as const },
  shock: { eyes: "wide" as const, mouth: "o" as const, brows: "raised" as const },
  grin: { eyes: "open" as const, mouth: "grin" as const, brows: "raised" as const },
  smile: { eyes: "open" as const, mouth: "smile" as const, brows: "neutral" as const },
  smug: { eyes: "half" as const, mouth: "smirk" as const, brows: "neutral" as const },
  frown: { eyes: "squint" as const, mouth: "frown" as const, brows: "angry" as const },
};

const Char: React.FC<{
  spec: CharacterSpec; pos: V3; yaw?: number; face: FaceState; pose: object; t: number; camPos: V3; hold?: "phone" | "mug" | null; holdSide?: "L" | "R"; walk?: number; moodName: string;
}> = ({ spec, pos, yaw = 0.3, face, pose, t, camPos, hold, holdSide, walk, moodName }) => (
  <>
    <Character3D {...spec} position={pos} yaw={yaw} t={t} face={face} pose={{ ...pose, walk }} faceCamera={camPos} hold={hold ?? null} holdSide={holdSide} />
    <CastLight at={headOf(pos, spec.height, spec.build)} cam={camPos} mood={moodOf(moodName)} k={0.7} />
  </>
);

const Actors: React.FC<{ shot: Shot; f: number; t: number; camPos: V3 }> = ({ shot, f, t, camPos }) => {
  const u = clamp((f - shot.a) / Math.max(1, shot.b - shot.a));
  switch (shot.id) {
    case "hook": {
      const face = f < 90 ? F.tired : f < 132 ? F.shock : F.grin;
      const pose = f < 132 ? { ...THINK_R, headTilt: 6, bob: Math.sin(t * 2) * 1.5 } : { ...POINT_R, headTilt: -6 };
      return <Char spec={FOUNDER_A} pos={[-0.55, 0, -1.75]} yaw={0.35} face={{ ...face, sweat: f < 110 }} pose={pose} t={t} camPos={camPos} moodName={shot.mood} />;
    }
    case "chance":
      return (<>
        <Char spec={FOUNDER_A} pos={[0.55, 0, -0.9]} face={F.grin} pose={{ ...UP_R, bob: cheerBob(t, 1) }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={FOUNDER_B} pos={[-1.1, 0, -1.15]} yaw={0.45} face={F.smile} pose={{ ...waveR(t), bob: cheerBob(t, 3) }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={FOUNDER_C} pos={[1.1, 0, -1.15]} yaw={0.15} face={F.grin} pose={{ ...UP_R, bob: cheerBob(t, 5) }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "shutdown":
      return (<>
        <Char spec={FOUNDER_A} pos={[-0.8, 0, -1.05]} yaw={0.5} face={f < 353 ? F.tired : F.shock} pose={{ ...CROSS, headTilt: 5 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={INVESTOR} pos={[0.35, 0, -0.95]} yaw={-0.5} face={F.smug} pose={{ ...POINT_R, headTilt: -3 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "leaving":
      return (<>
        <Char spec={FOUNDER_A} pos={[-0.85, 0, -1.2]} yaw={0.7} face={F.tired} pose={{ ...CROSS, headTilt: 7 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={FOUNDER_B} pos={[0.15 + u * 0.55, 0, -1.3]} yaw={-0.3} face={F.tired} pose={{ ...HANG, headTilt: -6 }} walk={u * Math.PI * 4} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={FOUNDER_C} pos={[1.05, 0, -1.25]} yaw={0.2} face={F.frown} pose={POINT_R} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "money":
      return (<>
        <Char spec={FOUNDER_A} pos={[-2.35, 0, -1.5]} face={f < 640 ? F.shock : F.tired} pose={{ ...THINK_R, headTilt: 6 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={INVESTOR} pos={[-1.5, 0, -1.45]} face={F.smug} pose={UP_R} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "backed":
      return (<>
        <Char spec={FOUNDER_A} pos={[-0.8, 0, -1.05]} yaw={0.5} face={F.frown} pose={CROSS} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={INVESTOR} pos={[0.35, 0, -0.95]} yaw={-0.5} face={f < 730 ? F.smug : F.frown} pose={{ ...POINT_R, headTilt: -3 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "except":
      return (<>
        <Char spec={FOUNDER_A} pos={[0.55, 0, -0.9]} face={F.grin} pose={{ ...POINT_R, bob: cheerBob(t, 1) }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={FOUNDER_B} pos={[-1.1, 0, -1.15]} yaw={0.45} face={F.grin} pose={{ ...waveR(t), bob: cheerBob(t, 3) }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={FOUNDER_C} pos={[1.1, 0, -1.15]} yaw={0.15} face={F.smile} pose={f < 856 ? THINK_R : POINT_R} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "cities":
      return (<>
        <Char spec={FOUNDER_A} pos={[-1.35, 0, -1.3]} face={F.grin} pose={{ ...UP_R, bob: cheerBob(t, 1) }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={FOUNDER_B} pos={[0.55, 0, -0.9]} face={F.smile} pose={POINT_R} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={FOUNDER_C} pos={[1.35, 0, -1.3]} face={F.grin} pose={{ ...waveR(t), bob: cheerBob(t, 4) }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "macro":
      return <Char spec={FOUNDER_A} pos={[1.15, 0, -1.1]} face={F.grin} pose={POINT_R} t={t} camPos={camPos} moodName={shot.mood} />;
    case "lived": {
      const face = f < 1241 ? F.grin : f < 1305 ? F.shock : F.grin;
      const pose = f < 1305 ? { ...POINT_R, headTilt: -5 } : { ...UP_R, headTilt: -7, bob: cheerBob(t, 2) };
      return <Char spec={FOUNDER_A} pos={[-0.55, 0, -1.75]} yaw={0.35} face={face} pose={pose} hold="phone" holdSide="L" t={t} camPos={camPos} moodName={shot.mood} />;
    }
    case "release":
    case "signup":
      return (<>
        <Char spec={FOUNDER_A} pos={[0, 0, -0.25]} face={F.grin} pose={{ ...UP_BOTH, bob: cheerBob(t, 1) }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={FOUNDER_B} pos={[-1.0, 0, -0.8]} yaw={0.4} face={F.grin} pose={{ ...waveR(t), bob: cheerBob(t, 3) }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={FOUNDER_C} pos={[1.0, 0, -0.8]} yaw={0.2} face={F.grin} pose={{ ...UP_BOTH, bob: cheerBob(t, 5) }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "twist":
      return (<>
        <Char spec={FOUNDER_A} pos={[0, 0, -0.25]} face={F.grin} pose={{ ...POINT_R, headTilt: -5, bob: Math.sin(t * 3) * 1.5 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={FOUNDER_B} pos={[-1.0, 0, -0.8]} yaw={0.4} face={F.smile} pose={{ ...HANG, bob: cheerBob(t, 3) }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={FOUNDER_C} pos={[1.0, 0, -0.8]} yaw={0.2} face={F.smile} pose={{ ...THINK_R, headTilt: 4 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    default:
      return null;
  }
};

const LowerThird: React.FC<{ shot: Shot; f: number }> = ({ shot, f }) => {
  if (!shot.lt) return null;
  const fadeIn = clamp((f - shot.a) / 8);
  const fadeOut = clamp((shot.b - f) / 8);
  const o = Math.min(fadeIn, fadeOut);
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 48, bottom: 330, opacity: o, fontFamily: "Poppins, sans-serif", pointerEvents: "none" }}>
      <div style={{ width: 72, height: 5, background: "#e8b34a", marginBottom: 14 }} />
      <div style={{ color: "#f7efdc", fontSize: 34, fontWeight: 800, letterSpacing: 1.5, textShadow: "0 3px 14px rgba(0,0,0,.75)", maxWidth: 900 }}>{shot.lt[0]}</div>
      <div style={{ color: "#e8dcc0", fontSize: 24, fontWeight: 600, letterSpacing: 3, marginTop: 8, textShadow: "0 2px 10px rgba(0,0,0,.75)" }}>{shot.lt[1]}</div>
    </div>
  );
};

const ASSET_FILES = ["backgrounds/night-city.jpg", "backgrounds/loft-office.jpg", "backgrounds/boardroom.jpg", "backgrounds/skyline-dusk.jpg", "logos/slack.svg"];

export const SlackFilm: React.FC<{ from?: number; audio?: boolean }> = ({ from = 0, audio = true }) => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSET_FILES);
  const g = useCurrentFrame() + from;
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#171021" }} />;
  const t = g / 30;
  const shot = shotAt(g);
  const cam = camFor(shot, g, t);
  const heroSlack = ["except", "cities", "macro"].includes(shot.id);
  const barProg = shot.id === "signup" || shot.id === "twist" ? clamp((g - 1482) / 130) : 0;
  const slackSign = g >= 1376 ? back(ramp(g, 1392, 1416)) : 0;
  const millionSign = g >= 1482 ? back(ramp(g, 1502, 1528)) : 0;
  return (
    <AbsoluteFill style={{ background: "#171021" }}>
      <View mood={moodOf(shot.mood)} cam={cam} t={t} focus={shot.focus} blur={shot.blur} exposure={shot.exposure ?? 0} sky={shot.set === "D"}>
        {shot.set === "A" ? <NightDeskSet laptopSlack={shot.id === "lived"} /> : null}
        {shot.set === "B" ? <LoftSet heroSlack={heroSlack} showMap={shot.id === "cities"} /> : null}
        {shot.set === "C" ? <BoardroomSet board={shot.id === "money" ? "bank" : "shutdown"} /> : null}
        {shot.set === "D" ? <RooftopSet barProg={barProg} slackSign={slackSign} millionSign={millionSign} /> : null}
        <Actors shot={shot} f={g} t={t} camPos={cam.pos} />
      </View>
      {shot.id !== "macro" ? (
        <div style={{ position: "absolute", top: 64, left: 44, fontFamily: "Poppins, sans-serif", color: "#f7efdc", fontSize: 25, fontWeight: 700, letterSpacing: 4, textShadow: "0 2px 10px rgba(0,0,0,.7)" }}>
          STARTUP STORIES <span style={{ color: "#e8b34a" }}>{"//"}</span> SLACK
        </div>
      ) : null}
      <LowerThird shot={shot} f={g} />
      {audio ? <Audio src={staticFile("narration/slack.mp3")} /> : null}
    </AbsoluteFill>
  );
};
