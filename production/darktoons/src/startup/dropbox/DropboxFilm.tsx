// DropboxFilm: "Founders Who Sold A Video, Not A Product" (pick #4, Drew Houston / Dropbox).
// Built with viral-shortform-storytelling + vyralcontent/content-skills (viral-hooks, viral-youtube-shorts):
//   - 3-layer frame-0 stun hook (visual + verbal + top sticker "FAKE DEMO? / 75K OVERNIGHT")
//   - 18 rapid camera-following cuts (~2.04s avg), 5 real-photo Ken-Burns B-roll cutscenes
//   - Mobile safe-zone captions (right 140px rail clear), 0.25s dead-air music drop before "5,000 → 75,000"
//   - Seamless loop-back closing line into Sentence 1.
// Strictly locked to production/darktoons/work/dropbox/phrases.json (36.70 s = 1101 f @ 30 fps).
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
import { ARASH, DREW, SKEPTIC } from "./cast";
import { DropboxCaptions } from "./DropboxCaptions";
import { DebugRoomSet, DropboxAptSet, DropboxStageSet } from "./Sets";

export const DB_FRAMES = 1101;
export const DB_PART = Math.ceil(DB_FRAMES / 24);

type Shot3D = {
  kind: "3d"; id: string; a: number; b: number; mood: string; set: "A" | "B" | "C";
  cam0: V3; cam1: V3; look0: V3; look1: V3; fov0: number; fov1: number;
  roll0?: number; roll1?: number; focus: V3; blur: number; exposure?: number;
  flashIn?: boolean; shakeAt?: number;
  screen?: "waitlist_5k" | "waitlist_75k" | "buggy" | "demo_rec";
};
type ShotCut = { kind: "cut"; id: string; a: number; b: number; spec: CutsceneSpec; flashIn?: boolean };
type Shot = Shot3D | ShotCut;

const SHOTS: Shot[] = [
  // 1. 3-Layer Stun Hook — electric stage already lit with 75,000 + Drew pointing!
  { kind: "3d", id: "hook", a: 0, b: 95, mood: "night", set: "C", screen: "waitlist_75k", cam0: [0.55, 2.1, 6.1], cam1: [0.06, 1.98, 5.0], look0: [0, 2.25, -2.85], look1: [0, 2.36, -2.95], fov0: 51, fov1: 47, focus: [0, 1.75, -1.0], blur: 0.9 },
  // 2. "In 2007, MIT grad Drew Houston..." — B-ROLL real MIT Great Dome
  { kind: "cut", id: "mit", a: 96, b: 158, flashIn: true, spec: { src: "backgrounds/mit-dome.jpg", zoom0: 1.06, zoom1: 1.24, panX0: -3, panX1: 3, panY0: 1, panY1: -1, rot0: -0.8, rot1: 0.6, tint: "#0a366b", accent: "#00e5ff", kicker: "CAMBRIDGE · 2007", headline: "MIT GRAD", sub: "DREW HOUSTON" } },
  // 3. "...forgot his USB drive on a bus..." — B-ROLL real USB flash drive
  { kind: "cut", id: "usb", a: 159, b: 235, spec: { src: "backgrounds/usb-drive.jpg", zoom0: 1.08, zoom1: 1.28, panX0: 4, panX1: -4, panY0: 2, panY1: -2, rot0: 0.9, rot1: -0.9, tint: "#1d3d6e", accent: "#ffe047", kicker: "BOSTON → NYC BUS", headline: "FORGOT USB", sub: "NO FILES TO WORK ON" } },
  // 4. "So he started coding a folder that synced itself." — B-ROLL laptop code
  { kind: "cut", id: "coding", a: 236, b: 315, spec: { src: "backgrounds/laptop-code.jpg", zoom0: 1.08, zoom1: 1.26, panX0: -3, panX1: 3, panY0: 2, panY1: -2, rot0: -0.7, rot1: 0.6, tint: "#0b2c5c", accent: "#36f5c9", kicker: "BUILDING FROM SCRATCH", headline: "AUTO-SYNC", sub: "MAGIC SHARED FOLDER" } },
  // 5. "One problem. The real app was buggy." — cold debug room
  { kind: "3d", id: "buggy", a: 316, b: 386, mood: "cold", set: "B", flashIn: true, screen: "buggy", cam0: [0.55, 1.98, 5.2], cam1: [0.05, 1.9, 4.35], look0: [-0.35, 1.95, -2.0], look1: [-0.48, 2.1, -2.35], fov0: 50, fov1: 46, focus: [-0.35, 1.65, -1.0], blur: 0.9 },
  // 6. "It crashed." — SLAM SHAKE!
  { kind: "3d", id: "crash", a: 387, b: 407, mood: "cold", set: "B", screen: "buggy", shakeAt: 389, cam0: [-0.15, 2.0, 4.6], cam1: [-0.45, 2.12, 3.6], look0: [-0.55, 2.15, -2.9], look1: [-0.62, 2.32, -3.15], fov0: 48, fov1: 43, roll0: 0, roll1: -2.4, focus: [-0.65, 2.35, -3.3], blur: 0.8 },
  // 7. "Nobody could safely download it." — tight follow Drew + Arash
  { kind: "3d", id: "nodown", a: 408, b: 447, mood: "cold", set: "B", screen: "buggy", cam0: [-0.55, 1.88, 4.5], cam1: [0.15, 1.84, 3.95], look0: [-0.3, 1.72, -1.4], look1: [0.05, 1.7, -1.35], fov0: 48, fov1: 45, focus: [-0.15, 1.6, -1.0], blur: 0.95 },
  // 8. "So he didn't ship software. He shot a three-minute screen demo." — bright day SF apt!
  { kind: "3d", id: "demo_shot", a: 448, b: 531, mood: "day", set: "A", flashIn: true, screen: "demo_rec", cam0: [0.42, 1.9, 5.1], cam1: [0.05, 1.78, 4.15], look0: [-0.2, 1.68, -1.35], look1: [0.0, 1.58, -1.15], fov0: 52, fov1: 46, focus: [0.15, 1.5, -0.95], blur: 0.9 },
  // 9. "Packed it with geeky in-jokes..." — macro zoom on REC demo screen
  { kind: "3d", id: "injokes", a: 532, b: 590, mood: "day", set: "A", screen: "demo_rec", cam0: [0.46, 1.56, 2.45], cam1: [0.22, 1.48, 1.92], look0: [0.16, 1.44, -0.88], look1: [0.16, 1.44, -0.88], fov0: 43, fov1: 38, focus: [0.16, 1.44, -0.85], blur: 1.4 },
  // 10. "...for early adopters on Digg." — B-ROLL macro coding
  { kind: "cut", id: "digg_cut", a: 591, b: 630, spec: { src: "backgrounds/macro-code.jpg", zoom0: 1.08, zoom1: 1.28, panX0: -4, panX1: 4, panY0: 1, panY1: -1, rot0: 0.8, rot1: -0.7, tint: "#103a8c", accent: "#ffe047", kicker: "POSTED TO DIGG", headline: "IN-JOKES", sub: "BUILT FOR EARLY GEEKS" } },
  // 11. "Wait for the jump." — tense punch-in onto 5,000 before dead-air drop!
  { kind: "3d", id: "wait", a: 631, b: 649, mood: "night", set: "C", flashIn: true, screen: "waitlist_5k", cam0: [0.42, 2.05, 5.5], cam1: [0.05, 2.15, 4.75], look0: [0, 2.3, -2.9], look1: [0, 2.45, -3.1], fov0: 50, fov1: 46, focus: [0, 2.2, -2.8], blur: 0.85 },
  // 12. "Overnight, Dropbox's beta waitlist exploded." — B-ROLL glowing Earth lights!
  { kind: "cut", id: "explode", a: 650, b: 724, flashIn: true, spec: { src: "backgrounds/earth-lights.jpg", zoom0: 1.08, zoom1: 1.3, panX0: -3, panX1: 3, panY0: 2, panY1: -2, rot0: -0.9, rot1: 0.8, tint: "#0a3670", accent: "#00e5ff", kicker: "OVERNIGHT VIRAL", headline: "WAITLIST", sub: "EXPLODED ON DIGG" } },
  // 13. "Five thousand." — MUSIC DEAD-AIR DROP -> 5,000 board
  { kind: "3d", id: "five_k", a: 725, b: 749, mood: "night", set: "C", screen: "waitlist_5k", cam0: [-0.35, 2.08, 5.8], cam1: [-0.05, 2.15, 5.2], look0: [0, 2.35, -3.0], look1: [0, 2.45, -3.1], fov0: 50, fov1: 48, focus: [0, 2.2, -2.9], blur: 0.8 },
  // 14. "To seventy-five thousand people." — SLAM 75,000 + rising green bar!
  { kind: "3d", id: "sev_five", a: 750, b: 804, mood: "night", set: "C", flashIn: true, screen: "waitlist_75k", shakeAt: 752, cam0: [0.35, 2.15, 6.6], cam1: [0.02, 2.24, 5.75], look0: [0, 2.38, -3.0], look1: [0, 2.52, -3.15], fov0: 52, fov1: 49, focus: [0, 2.2, -2.9], blur: 0.75 },
  // 15. "No finished launch. No giant ad budget." — energetic apt snap
  { kind: "3d", id: "nobudget", a: 805, b: 886, mood: "day", set: "A", flashIn: true, screen: "waitlist_75k", cam0: [-0.5, 1.88, 4.75], cam1: [0.18, 1.82, 4.05], look0: [-0.15, 1.62, -1.3], look1: [0.1, 1.56, -1.1], fov0: 50, fov1: 46, focus: [-0.1, 1.5, -1.0], blur: 0.95 },
  // 16. "You see, people didn't wait for a file tool. They signed up for the feeling."
  { kind: "3d", id: "feeling", a: 887, b: 969, mood: "day", set: "A", screen: "demo_rec", cam0: [0.45, 1.84, 4.35], cam1: [-0.1, 1.76, 3.6], look0: [0.1, 1.58, -1.15], look1: [-0.15, 1.54, -1.1], fov0: 48, fov1: 44, focus: [-0.15, 1.52, -1.05], blur: 1.0 },
  // 17. "Which is how Dropbox got 75,000 users overnight — with a fake demo video." — SEAMLESS LOOP + Dutch roll!
  { kind: "3d", id: "loop_end", a: 970, b: 1100, mood: "night", set: "C", flashIn: true, screen: "waitlist_75k", cam0: [0.42, 2.12, 6.25], cam1: [0.55, 2.1, 6.1], look0: [0, 2.26, -2.85], look1: [0, 2.25, -2.85], fov0: 51, fov1: 51, roll0: -3.2, roll1: 0, focus: [0, 1.75, -1.0], blur: 0.9, exposure: 0.05 },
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
    case "hook":
    case "wait":
    case "five_k":
    case "sev_five":
    case "loop_end":
      return (<>
        <Char spec={DREW} pos={[-0.95, 0, -1.15]} yaw={0.36} face={shot.id === "five_k" ? F.smug : F.grin} pose={{ ...UP_BOTH, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={ARASH} pos={[0.82, 0, -1.22]} yaw={-0.36} face={shot.id === "sev_five" ? F.shock : F.grin} pose={{ ...waveR(t), bob: talkBob * 0.8 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "buggy":
    case "crash":
    case "nodown":
      return (<>
        <Char spec={SKEPTIC} pos={[-0.82, 0, -1.0]} yaw={0.4} face={shot.id === "crash" ? F.shock : F.smug} pose={{ ...CROSS, headTilt: -4 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={DREW} pos={[0.45, 0, -1.02]} yaw={-0.42} face={F.shock} pose={shot.id === "crash" ? UP_BOTH : POINT_R} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "demo_shot":
    case "injokes":
    case "nobudget":
    case "feeling":
      return (<>
        <Char spec={DREW} pos={[-0.96, 0, -1.35]} yaw={0.44} face={F.grin} pose={{ ...POINT_R, bob: talkBob * 0.8 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={ARASH} pos={[1.38 - u * 0.14, 0, -1.25]} yaw={-0.38} face={F.calm} pose={{ ...UP_R, bob: talkBob }} walk={u * Math.PI * 2.5} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    default:
      return null;
  }
};

const ASSET_FILES = ["backgrounds/sf-office.jpg", "backgrounds/boardroom.jpg", "backgrounds/sf-night.jpg", "logos/dropbox.svg", "logos/dropbox_white.svg"];

export const DropboxFilm: React.FC<{ from?: number; audio?: boolean }> = ({ from = 0, audio = true }) => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSET_FILES);
  const g = useCurrentFrame() + from;
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#08132b" }} />;
  const t = g / 30;
  const shot = shotAt(g);
  const flashOpacity = shot.flashIn && g - shot.a < 3 ? (1 - (g - shot.a) / 3) * 0.55 : 0;
  // Layer 3 of the 3-layer hook (0-2.8s only, pops in frame 0!)
  const hookAlpha = g < 84 ? (g < 74 ? 1 : (84 - g) / 10) : 0;

  let body: React.ReactNode;
  if (shot.kind === "cut") {
    body = <PhotoCutscene spec={shot.spec} f={g} a={shot.a} b={shot.b} />;
  } else {
    const cam = camFor(shot, g, t);
    const barProg = shot.id === "hook" || shot.id === "loop_end" ? 1 : shot.id === "sev_five" ? clamp((g - 750) / 42) : 0.2;
    const logoSign = shot.id === "hook" || shot.id === "loop_end" || shot.id === "sev_five" ? 1 : shot.id === "five_k" ? back(ramp(g, 725, 742)) : 0.9;
    const valSign = shot.id === "hook" || shot.id === "loop_end" || shot.id === "sev_five" ? 1 : 0.95;
    body = (
      <View mood={moodOf(shot.mood)} cam={cam} t={t} focus={shot.focus} blur={shot.blur} exposure={shot.exposure ?? 0} sky={false}>
        {shot.set === "A" ? <DropboxAptSet screen={shot.screen ?? "demo_rec"} /> : null}
        {shot.set === "B" ? <DebugRoomSet screen={shot.screen ?? "buggy"} /> : null}
        {shot.set === "C" ? <DropboxStageSet barProg={barProg} logoSign={logoSign} valSign={valSign} kind={shot.screen ?? "waitlist_75k"} /> : null}
        <Actors shot={shot} f={g} t={t} camPos={cam.pos} />
      </View>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#08132b" }}>
      {body}
      <div style={{ position: "absolute", top: 60, left: 40, padding: "8px 18px", borderRadius: 10, background: "rgba(8,19,43,0.78)", fontFamily: "Poppins, sans-serif", color: "#f7efdc", fontSize: 24, fontWeight: 700, letterSpacing: 3.5 }}>
        STARTUP STORIES <span style={{ color: "#00e5ff" }}>{"//"}</span> DROPBOX
      </div>
      {hookAlpha > 0 ? (
        <div style={{ position: "absolute", top: 152, left: 44, right: 44, display: "flex", flexDirection: "column", alignItems: "center", opacity: hookAlpha, pointerEvents: "none" }}>
          <div style={{ background: "#ffe047", color: "#061530", fontFamily: "Poppins, Arial Black, sans-serif", fontWeight: 900, fontSize: 32, letterSpacing: 3, padding: "7px 22px", borderRadius: 10, boxShadow: "0 8px 24px rgba(0,0,0,0.55)", transform: "rotate(-1.5deg)" }}>
            FAKE DEMO VIDEO?
          </div>
          <div style={{ marginTop: 8, fontFamily: "Poppins, Arial Black, sans-serif", fontWeight: 900, fontSize: 66, color: "#75f5a0", WebkitTextStroke: "6px #061530", paintOrder: "stroke fill", textShadow: "0 8px 24px rgba(0,0,0,0.85)" }}>
            75K OVERNIGHT
          </div>
        </div>
      ) : null}
      <DropboxCaptions t={t} />
      {flashOpacity > 0 ? <AbsoluteFill style={{ background: "#ffffff", opacity: flashOpacity, pointerEvents: "none" }} /> : null}
      {audio ? <Audio src={staticFile("narration/dropbox_v2.mp3")} /> : null}
    </AbsoluteFill>
  );
};
