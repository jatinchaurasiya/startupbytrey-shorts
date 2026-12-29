// PlayStationFilm: "Employees Who Sneaked Into A Rival's Lab" (pick #10, script V2).
// 20 rapid camera-following cuts (~2.3s avg), 5 real-photo Ken-Burns B-roll cutscenes (incl. REAL SPC700 chip & PS1),
// official Sony / PlayStation / Nintendo logos, word-by-word yellow pop captions, slam shakes, impact flashes,
// Dutch roll payoff. Strictly locked to production/darktoons/work/playstation/phrases.json (46.80 s = 1404 f).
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
import { DAUGHTER, KEN, NINTENDO_EXEC, OHGA, SONY_EXEC } from "./cast";
import { PlayStationCaptions } from "./PlayStationCaptions";
import { PlayStationStageSet, SecretLabSet, SonyBoardroomSet, TokyoHomeSet } from "./Sets";

export const PS_FRAMES = 1404;
export const PS_PART = Math.ceil(PS_FRAMES / 24);

type Shot3D = {
  kind: "3d"; id: string; a: number; b: number; mood: string; set: "A" | "B" | "C" | "D";
  cam0: V3; cam1: V3; look0: V3; look1: V3; fov0: number; fov1: number;
  roll0?: number; roll1?: number; focus: V3; blur: number; exposure?: number;
  flashIn?: boolean; shakeAt?: number;
  board?: "fired_clean" | "fired_stamp" | "ces_shock" | "green_light";
};
type ShotCut = { kind: "cut"; id: string; a: number; b: number; spec: CutsceneSpec; flashIn?: boolean };
type Shot = Shot3D | ShotCut;

const SHOTS: Shot[] = [
  // 1. Hook — secret night lab punch-in
  { kind: "3d", id: "hook", a: 0, b: 97, mood: "night", set: "B", cam0: [0.7, 1.9, 4.7], cam1: [0.22, 1.72, 3.45], look0: [0.0, 1.62, -1.1], look1: [0.15, 1.54, -1.0], fov0: 50, fov1: 44, focus: [0.1, 1.48, -0.95], blur: 0.95 },
  // 2. "In the late eighties..." — bright Tokyo living room
  { kind: "3d", id: "eighties", a: 98, b: 164, mood: "day", set: "A", flashIn: true, cam0: [0.45, 1.9, 5.1], cam1: [0.1, 1.78, 4.35], look0: [-0.15, 1.62, -1.4], look1: [0.05, 1.55, -1.2], fov0: 50, fov1: 47, focus: [0.0, 1.4, -1.0], blur: 0.9 },
  // 3. "...daughter play Nintendo." — B-ROLL real Famicom console
  { kind: "cut", id: "famicom", a: 165, b: 230, spec: { src: "backgrounds/famicom.jpg", zoom0: 1.06, zoom1: 1.24, panX0: -3, panX1: 3, panY0: 2, panY1: -2, rot0: -1.0, rot1: 0.8, tint: "#b31e24", accent: "#ffe047", kicker: "LATE 1980s · JAPAN", headline: "FAMICOM", sub: "NINTENDO DOMINATED GAMING" } },
  // 4. "The graphics were fun, but the sound sounded cheap." — tight follow on daughter & CRT TV
  { kind: "3d", id: "sound_cheap", a: 231, b: 306, mood: "day", set: "A", cam0: [-0.55, 1.65, 3.6], cam1: [0.35, 1.58, 2.85], look0: [-0.25, 1.32, -1.0], look1: [0.32, 1.26, -1.0], fov0: 47, fov1: 42, focus: [0.25, 1.28, -0.95], blur: 1.2 },
  // 5. "Sony thought video games were just toys." — cold boardroom
  { kind: "3d", id: "just_toys", a: 307, b: 374, mood: "cold", set: "C", flashIn: true, board: "fired_clean", cam0: [0.55, 1.98, 5.4], cam1: [0.05, 1.9, 4.75], look0: [-0.35, 1.95, -2.1], look1: [-0.45, 1.95, -2.2], fov0: 50, fov1: 48, focus: [-0.35, 1.65, -1.0], blur: 0.9 },
  // 6. "So Kutaragi went behind his bosses' backs..." — moody secret lab whip
  { kind: "3d", id: "secret_lab", a: 375, b: 454, mood: "night", set: "B", flashIn: true, cam0: [-0.75, 1.85, 4.25], cam1: [0.5, 1.68, 2.95], look0: [-0.3, 1.56, -1.2], look1: [0.28, 1.48, -0.95], fov0: 49, fov1: 42, focus: [0.2, 1.48, -0.95], blur: 1.1 },
  // 7. "...secretly designed Nintendo's legendary..." — B-ROLL real SNES motherboard
  { kind: "cut", id: "snes_board", a: 455, b: 510, spec: { src: "backgrounds/snes-board.jpg", zoom0: 1.08, zoom1: 1.28, panX0: 4, panX1: -4, panY0: 3, panY1: -2, rot0: 0.8, rot1: -1.0, tint: "#165c4a", accent: "#36f5c9", kicker: "TOP SECRET PROJECT", headline: "SUPER NINTENDO", sub: "BUILT IN SECRET AT SONY" } },
  // 8. "...SPC700 sound chip." — B-ROLL THE REAL SPC700 / S-SMP CHIP!
  { kind: "cut", id: "spc_chip", a: 511, b: 580, flashIn: true, spec: { src: "backgrounds/spc700-chip.jpg", zoom0: 1.12, zoom1: 1.34, panX0: -2, panX1: 2, panY0: 0, panY1: -2, rot0: -1.2, rot1: 0.6, tint: "#0e3b5c", accent: "#ffe047", kicker: "AUDIO BREAKTHROUGH", headline: "SPC700 CHIP", sub: "8-BIT SOUND LEGEND" } },
  // 9. "When Sony executives found out, they exploded." — shake!
  { kind: "3d", id: "exploded", a: 581, b: 617, mood: "cold", set: "C", flashIn: true, board: "fired_clean", shakeAt: 590, cam0: [0.55, 2.0, 5.2], cam1: [0.0, 1.92, 4.15], look0: [-0.35, 1.9, -2.0], look1: [-0.45, 1.92, -2.1], fov0: 51, fov1: 46, focus: [-0.35, 1.65, -1.0], blur: 0.9 },
  // 10. "They wanted him fired immediately." — FIRE HIM! slam at f630!
  { kind: "3d", id: "fire_him", a: 618, b: 696, mood: "cold", set: "C", shakeAt: 630, cam0: [-0.15, 2.0, 4.9], cam1: [-0.45, 2.1, 3.75], look0: [-0.55, 2.1, -2.9], look1: [-0.62, 2.35, -3.2], fov0: 48, fov1: 44, roll0: 0, roll1: -2.5, focus: [-0.65, 2.4, -3.3], blur: 0.8 },
  // 11. "Except Sony's president, Norio Ohga, stepped in..." — Ohga protects Ken
  { kind: "3d", id: "ohga", a: 697, b: 768, mood: "cold", set: "C", board: "fired_clean", cam0: [-0.65, 1.92, 5.0], cam1: [-0.15, 1.84, 4.25], look0: [-0.3, 1.75, -1.4], look1: [-0.1, 1.72, -1.35], fov0: 48, fov1: 45, focus: [-0.2, 1.6, -1.05], blur: 0.95 },
  // 12. "Then Nintendo shocked Sony at CES in 1991..." — CES betrayal board
  { kind: "3d", id: "ces_1991", a: 769, b: 855, mood: "cold", set: "C", flashIn: true, board: "ces_shock", shakeAt: 782, cam0: [0.6, 2.02, 5.65], cam1: [0.1, 1.92, 4.5], look0: [-0.35, 2.0, -2.15], look1: [-0.5, 2.15, -2.6], fov0: 50, fov1: 46, focus: [-0.45, 1.75, -1.2], blur: 0.85 },
  // 13. "...ditching their CD console deal for Philips." — tight stunned reaction
  { kind: "3d", id: "philips", a: 856, b: 934, mood: "cold", set: "C", board: "ces_shock", cam0: [-0.55, 1.88, 4.65], cam1: [0.15, 1.85, 4.05], look0: [-0.35, 1.75, -1.6], look1: [0.1, 1.72, -1.4], fov0: 48, fov1: 45, roll0: 1.5, roll1: -1.5, focus: [-0.15, 1.6, -1.05], blur: 1.0 },
  // 14. "Sony wanted to quit gaming right there." — tense low push
  { kind: "3d", id: "quit", a: 935, b: 988, mood: "cold", set: "C", board: "ces_shock", cam0: [0.75, 1.6, 4.8], cam1: [0.35, 1.65, 4.15], look0: [-0.25, 1.85, -1.8], look1: [-0.35, 1.9, -1.8], fov0: 50, fov1: 47, focus: [-0.3, 1.6, -1.05], blur: 0.95 },
  // 15. "Instead, Ohga gave Kutaragi the green light..." — glowing GREEN LIGHT board!
  { kind: "3d", id: "green_light", a: 989, b: 1093, mood: "cold", set: "C", flashIn: true, board: "green_light", cam0: [-0.35, 1.95, 5.45], cam1: [0.12, 1.9, 4.55], look0: [-0.38, 1.92, -2.0], look1: [-0.45, 2.05, -2.35], fov0: 50, fov1: 46, focus: [-0.35, 1.65, -1.05], blur: 0.9 },
  // 16. "In December 1994, Sony launched the PlayStation." — B-ROLL real PlayStation 1 console!
  { kind: "cut", id: "ps1_cut", a: 1094, b: 1176, flashIn: true, spec: { src: "backgrounds/ps1-console.jpg", zoom0: 1.06, zoom1: 1.24, panX0: 3, panX1: -3, panY0: 0, panY1: -1, rot0: -1.0, rot1: 0.8, tint: "#0b3a82", accent: "#00c2ff", kicker: "DECEMBER 3, 1994", headline: "PLAYSTATION", sub: "SONY ENTERS GAMING" } },
  // 17. "It became the first console..." — B-ROLL Shinjuku neon skyline
  { kind: "cut", id: "tokyo_launch", a: 1177, b: 1225, spec: { src: "backgrounds/tokyo-neon.jpg", zoom0: 1.1, zoom1: 1.26, panX0: -4, panX1: 4, panY0: 2, panY1: -2, rot0: 0.6, rot1: -0.6, tint: "#182c78", accent: "#ffe047", kicker: "WORLDWIDE HIT", headline: "FIRST EVER", sub: "TO SHATTER THE RECORD" } },
  // 18. "...to sell over one hundred million units." — electric stage + rising bars + 100M+ billboard
  { kind: "3d", id: "hundred_m", a: 1226, b: 1280, mood: "night", set: "D", flashIn: true, cam0: [0.35, 2.15, 6.7], cam1: [0.02, 2.24, 5.95], look0: [0, 2.38, -3.0], look1: [0, 2.52, -3.15], fov0: 52, fov1: 49, focus: [0, 2.2, -2.9], blur: 0.75 },
  // 19. "They almost fired the rebel engineer." — MUSIC DEAD-STOP + ironic flashback!
  { kind: "3d", id: "twist_stop", a: 1281, b: 1341, mood: "cold", set: "C", flashIn: true, board: "fired_stamp", cam0: [-0.25, 2.02, 4.9], cam1: [-0.5, 2.12, 3.95], look0: [-0.55, 2.12, -2.9], look1: [-0.6, 2.28, -3.1], fov0: 48, fov1: 44, roll0: 0, roll1: -2.0, focus: [-0.65, 2.4, -3.3], blur: 0.85 },
  // 20. "Instead, he changed gaming forever." — Dutch roll payoff!
  { kind: "3d", id: "twist", a: 1342, b: 1403, mood: "night", set: "D", flashIn: true, cam0: [0.42, 2.12, 6.35], cam1: [0.04, 1.98, 5.3], look0: [0, 2.26, -2.85], look1: [0, 2.38, -2.95], fov0: 51, fov1: 46, roll0: 0, roll1: -3.5, focus: [0, 1.7, -1.0], blur: 1.0, exposure: 0.05 },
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
const THINK_R = { armL: [8, 10] as [number, number], armR: [52, 135] as [number, number], armRFwd: 30 };
const waveR = (t: number) => ({ armL: [8, 10] as [number, number], armR: [148, 26 + Math.sin(t * 10) * 18] as [number, number], armRFwd: 22 });

const F = {
  calm: { eyes: "open" as const, mouth: "smile" as const, brows: "neutral" as const },
  grin: { eyes: "open" as const, mouth: "grin" as const, brows: "raised" as const },
  smug: { eyes: "half" as const, mouth: "smirk" as const, brows: "neutral" as const },
  shock: { eyes: "wide" as const, mouth: "o" as const, brows: "raised" as const },
  angry: { eyes: "squint" as const, mouth: "frown" as const, brows: "angry" as const },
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
    case "secret_lab":
      return <Char spec={KEN} pos={[-0.75, 0, -1.5]} yaw={0.42} face={F.smug} pose={{ ...POINT_R, headTilt: -5, bob: talkBob * 0.8 }} t={t} camPos={camPos} moodName={shot.mood} />;
    case "eighties":
    case "sound_cheap":
      return (<>
        <Char spec={KEN} pos={[-0.95, 0, -1.35]} yaw={0.45} face={shot.id === "sound_cheap" ? F.smug : F.calm} pose={shot.id === "sound_cheap" ? THINK_R : HANG} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={DAUGHTER} pos={[0.25, 0, -0.5]} yaw={-0.2} face={F.grin} pose={{ ...UP_BOTH, bob: Math.abs(Math.sin(t * 7.5)) * 3.5 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "just_toys":
      return (<>
        <Char spec={SONY_EXEC} pos={[-0.85, 0, -1.0]} yaw={0.35} face={F.angry} pose={{ ...CROSS, headTilt: -4 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={KEN} pos={[0.45, 0, -1.05]} yaw={-0.45} face={F.calm} pose={HANG} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "exploded":
    case "fire_him":
    case "twist_stop": {
      const hit = f >= 630 || shot.id === "twist_stop";
      return (<>
        <Char spec={SONY_EXEC} pos={[-0.85, 0, -1.0]} yaw={0.4} face={F.angry} pose={{ ...UP_BOTH, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={KEN} pos={[0.45, 0, -1.02]} yaw={-0.45} face={hit ? F.shock : F.calm} pose={hit ? { ...UP_R, headTilt: 6 } : HANG} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    }
    case "ohga":
    case "green_light":
      return (<>
        <Char spec={OHGA} pos={[-0.78 + u * 0.15, 0, -1.0]} yaw={0.36} face={F.grin} pose={{ ...POINT_R, bob: talkBob * 0.7 }} walk={u * Math.PI * 2} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={KEN} pos={[0.42, 0, -1.02]} yaw={-0.38} face={shot.id === "green_light" ? F.grin : F.calm} pose={shot.id === "green_light" ? UP_R : HANG} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "ces_1991":
    case "philips":
    case "quit":
      return (<>
        <Char spec={NINTENDO_EXEC} pos={[-0.82, 0, -1.0]} yaw={0.42} face={F.smug} pose={{ ...CROSS, headTilt: -5 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={KEN} pos={[0.45, 0, -1.02]} yaw={-0.42} face={F.shock} pose={{ ...THINK_R, headTilt: 6 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "hundred_m":
    case "twist":
      return (<>
        <Char spec={KEN} pos={[-0.95, 0, -1.15]} yaw={0.36} face={F.grin} pose={{ ...UP_BOTH, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={OHGA} pos={[0.92, 0, -1.15]} yaw={-0.36} face={F.grin} pose={{ ...waveR(t), bob: talkBob * 0.8 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    default:
      return null;
  }
};

const ASSET_FILES = [
  "backgrounds/loft-office.jpg",
  "backgrounds/tokyo-night.jpg",
  "backgrounds/boardroom.jpg",
  "backgrounds/tokyo-neon.jpg",
  "logos/nintendo.svg",
  "logos/sony.svg",
  "logos/sony_white.svg",
  "logos/playstation_white.svg",
];

export const PlayStationFilm: React.FC<{ from?: number; audio?: boolean }> = ({ from = 0, audio = true }) => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSET_FILES);
  const g = useCurrentFrame() + from;
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#0c1226" }} />;
  const t = g / 30;
  const shot = shotAt(g);
  const flashOpacity = shot.flashIn && g - shot.a < 3 ? (1 - (g - shot.a) / 3) * 0.55 : 0;

  let body: React.ReactNode;
  if (shot.kind === "cut") {
    body = <PhotoCutscene spec={shot.spec} f={g} a={shot.a} b={shot.b} />;
  } else {
    const cam = camFor(shot, g, t);
    const barProg = shot.id === "hundred_m" || shot.id === "twist" ? clamp((g - 1226) / 90) : 0;
    const logoSign = g >= 1226 ? back(ramp(g, 1226, 1246)) : 0;
    const salesSign = g >= 1226 ? back(ramp(g, 1236, 1256)) : 0;
    const boardScreen = shot.board ?? (shot.id === "fire_him" && g >= 630 ? "fired_stamp" : "fired_clean");
    body = (
      <View mood={moodOf(shot.mood)} cam={cam} t={t} focus={shot.focus} blur={shot.blur} exposure={shot.exposure ?? 0} sky={false}>
        {shot.set === "A" ? <TokyoHomeSet /> : null}
        {shot.set === "B" ? <SecretLabSet /> : null}
        {shot.set === "C" ? <SonyBoardroomSet screen={boardScreen} /> : null}
        {shot.set === "D" ? <PlayStationStageSet barProg={barProg} logoSign={logoSign} salesSign={salesSign} /> : null}
        <Actors shot={shot} f={g} t={t} camPos={cam.pos} />
      </View>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#0c1226" }}>
      {body}
      <div style={{ position: "absolute", top: 60, left: 40, padding: "8px 18px", borderRadius: 10, background: "rgba(12,16,34,0.78)", fontFamily: "Poppins, sans-serif", color: "#f7efdc", fontSize: 24, fontWeight: 700, letterSpacing: 3.5 }}>
        STARTUP STORIES <span style={{ color: "#3ba4ff" }}>{"//"}</span> PLAYSTATION
      </div>
      <PlayStationCaptions t={t} />
      {flashOpacity > 0 ? <AbsoluteFill style={{ background: "#ffffff", opacity: flashOpacity, pointerEvents: "none" }} /> : null}
      {audio ? <Audio src={staticFile("narration/playstation_v2.mp3")} /> : null}
    </AbsoluteFill>
  );
};
