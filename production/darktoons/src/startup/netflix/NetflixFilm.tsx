// NetflixFilm: "Companies That Laughed At Their Future Killer" (pick #1, script V2).
// 20 rapid camera-following cuts (~2.08s avg), 5 real-photo Ken-Burns B-roll cutscenes,
// official Netflix + Blockbuster logos, word-by-word yellow pop captions, slam shakes, impact flashes,
// Dutch roll payoff. Strictly locked to production/darktoons/work/netflix/phrases.json (41.59 s = 1248 f).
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
import { ANTIOCO, BB_EXEC, MARC, REED } from "./cast";
import { NetflixCaptions } from "./NetflixCaptions";
import { BlockbusterBoardroomSet, DallasNightSet, NetflixLoftSet, NetflixStageSet } from "./Sets";

export const NF_FRAMES = 1248;
export const NF_PART = Math.ceil(NF_FRAMES / 24);

type Shot3D = {
  kind: "3d"; id: string; a: number; b: number; mood: string; set: "A" | "B" | "C" | "D";
  cam0: V3; cam1: V3; look0: V3; look1: V3; fov0: number; fov1: number;
  roll0?: number; roll1?: number; focus: V3; blur: number; exposure?: number;
  flashIn?: boolean; shakeAt?: number;
  board?: "deal_clean" | "deal_rejected" | "bb_stats" | "bb_bankrupt";
};
type ShotCut = { kind: "cut"; id: string; a: number; b: number; spec: CutsceneSpec; flashIn?: boolean };
type Shot = Shot3D | ShotCut;

const SHOTS: Shot[] = [
  // 1. Hook — bold punch-in on Blockbuster boardroom
  { kind: "3d", id: "hook", a: 0, b: 62, mood: "cold", set: "B", board: "deal_clean", cam0: [0.65, 2.02, 5.5], cam1: [0.08, 1.92, 4.3], look0: [-0.35, 2.0, -2.1], look1: [-0.5, 2.15, -2.5], fov0: 51, fov1: 45, focus: [-0.45, 1.75, -1.2], blur: 0.85 },
  // 2. "Ten years later, they were bankrupt." — hard snap to BANKRUPT!
  { kind: "3d", id: "hook_bankrupt", a: 63, b: 117, mood: "cold", set: "B", flashIn: true, board: "bb_bankrupt", shakeAt: 88, cam0: [-0.25, 2.02, 4.85], cam1: [-0.52, 2.15, 3.85], look0: [-0.58, 2.18, -2.9], look1: [-0.62, 2.32, -3.15], fov0: 48, fov1: 44, roll0: 0, roll1: -2.2, focus: [-0.65, 2.35, -3.3], blur: 0.8 },
  // 3. "In 2000, Netflix was bleeding cash..." — bright day startup loft
  { kind: "3d", id: "loft", a: 118, b: 179, mood: "day", set: "A", flashIn: true, cam0: [0.55, 1.92, 4.8], cam1: [0.1, 1.78, 3.9], look0: [-0.15, 1.62, -1.3], look1: [0.1, 1.54, -1.0], fov0: 50, fov1: 45, focus: [0.05, 1.48, -0.9], blur: 0.9 },
  // 4. "...sending DVDs in red envelopes." — B-ROLL real DVD disc zoom
  { kind: "cut", id: "dvd", a: 180, b: 246, spec: { src: "backgrounds/dvd-disc.jpg", zoom0: 1.08, zoom1: 1.28, panX0: -3, panX1: 3, panY0: 2, panY1: -2, rot0: -1.4, rot1: 1.0, tint: "#b81d24", accent: "#ffe047", kicker: "YEAR 2000 STARTUP", headline: "DVD BY MAIL", sub: "ICONIC RED ENVELOPES" } },
  // 5. "So co-founders Reed Hastings and Marc Randolph..." — camera-follow loft wide
  { kind: "3d", id: "founders", a: 247, b: 305, mood: "day", set: "A", cam0: [-0.65, 1.88, 4.6], cam1: [0.15, 1.82, 4.05], look0: [-0.35, 1.65, -1.35], look1: [0.0, 1.6, -1.2], fov0: 49, fov1: 46, focus: [-0.15, 1.52, -1.1], blur: 0.9 },
  // 6. "...flew to Dallas to pitch Blockbuster." — B-ROLL real Dallas night skyline
  { kind: "cut", id: "dallas", a: 306, b: 370, flashIn: true, spec: { src: "backgrounds/dallas-night.jpg", zoom0: 1.08, zoom1: 1.26, panX0: 4, panX1: -4, panY0: 0, panY1: -2, rot0: 0.8, rot1: -0.6, tint: "#103a8c", accent: "#ffd100", kicker: "DALLAS, TEXAS · 2000", headline: "THE BIG PITCH", sub: "DAVID VS GOLIATH" } },
  // 7. "Their offer? Buy Netflix for fifty million dollars..." — night pitch room
  { kind: "3d", id: "offer", a: 371, b: 439, mood: "night", set: "C", flashIn: true, cam0: [0.6, 1.86, 4.45], cam1: [0.18, 1.72, 3.25], look0: [0.0, 1.58, -1.05], look1: [0.22, 1.5, -0.95], fov0: 49, fov1: 43, focus: [0.2, 1.48, -0.92], blur: 1.05 },
  // 8. "...and let us run your online business." — tight follow Reed + Marc
  { kind: "3d", id: "online", a: 440, b: 495, mood: "night", set: "C", cam0: [-0.55, 1.78, 3.85], cam1: [-0.1, 1.74, 3.35], look0: [-0.3, 1.56, -1.1], look1: [-0.05, 1.54, -1.05], fov0: 47, fov1: 44, focus: [-0.15, 1.52, -1.0], blur: 1.1 },
  // 9. "Blockbuster had roughly nine thousand stores..." — B-ROLL real Blockbuster storefront!
  { kind: "cut", id: "bb_front", a: 496, b: 560, flashIn: true, spec: { src: "backgrounds/blockbuster-front.jpg", zoom0: 1.08, zoom1: 1.24, panX0: -3, panX1: 3, panY0: 2, panY1: -1, rot0: -0.8, rot1: 0.6, tint: "#103a8c", accent: "#ffd100", kicker: "RETAIL TITAN", headline: "~9,000 STORES", sub: "EVERYWHERE IN 2000" } },
  // 10. "...and about six billion dollars in revenue." — cold boardroom giant stats
  { kind: "3d", id: "bb_stats", a: 561, b: 621, mood: "cold", set: "B", board: "bb_stats", cam0: [0.55, 2.0, 5.4], cam1: [0.05, 1.94, 4.55], look0: [-0.35, 2.0, -2.2], look1: [-0.48, 2.1, -2.5], fov0: 50, fov1: 47, focus: [-0.45, 1.75, -1.2], blur: 0.85 },
  // 11. "They passed." — SLAM REJECTED! + camera shake at f624
  { kind: "3d", id: "passed", a: 622, b: 642, mood: "cold", set: "B", board: "deal_rejected", shakeAt: 624, cam0: [-0.1, 2.0, 4.6], cam1: [-0.42, 2.12, 3.6], look0: [-0.55, 2.12, -2.9], look1: [-0.62, 2.32, -3.15], fov0: 48, fov1: 43, roll0: 0, roll1: -2.6, focus: [-0.65, 2.35, -3.3], blur: 0.8 },
  // 12. "According to Randolph, executives barely kept from laughing." — smug Antioco & BB exec
  { kind: "3d", id: "laughing", a: 643, b: 729, mood: "cold", set: "B", board: "deal_rejected", cam0: [-0.55, 1.9, 4.85], cam1: [0.15, 1.85, 4.2], look0: [-0.35, 1.75, -1.6], look1: [0.05, 1.72, -1.4], fov0: 48, fov1: 45, focus: [-0.15, 1.6, -1.05], blur: 0.95 },
  // 13. "Blockbuster's CEO later confirmed the offer..." — angle flip
  { kind: "3d", id: "confirmed", a: 730, b: 845, mood: "cold", set: "B", board: "deal_clean", cam0: [0.6, 1.95, 5.2], cam1: [0.12, 1.88, 4.45], look0: [-0.3, 1.9, -2.0], look1: [-0.4, 1.95, -2.1], fov0: 50, fov1: 47, focus: [-0.35, 1.65, -1.05], blur: 0.9 },
  // 14. "Netflix didn't quit. They killed late fees." — crisp crimson switch
  { kind: "3d", id: "no_fees", a: 846, b: 916, mood: "night", set: "D", flashIn: true, cam0: [0.55, 2.0, 5.6], cam1: [0.05, 1.92, 4.6], look0: [0, 2.0, -2.2], look1: [0, 2.05, -2.3], fov0: 51, fov1: 47, focus: [0, 1.65, -1.1], blur: 0.9 },
  // 15. "Built subscriptions. Then bet everything on streaming." — rising bars hero reveal!
  { kind: "3d", id: "streaming", a: 917, b: 1005, mood: "night", set: "D", cam0: [0.35, 2.15, 6.65], cam1: [0.02, 2.24, 5.85], look0: [0, 2.38, -3.0], look1: [0, 2.52, -3.15], fov0: 52, fov1: 49, focus: [0, 2.2, -2.9], blur: 0.75 },
  // 16. "Blockbuster stayed stuck in brick and mortar." — B-ROLL VHS tapes stack!
  { kind: "cut", id: "vhs", a: 1006, b: 1055, flashIn: true, spec: { src: "backgrounds/vhs-tapes.jpg", zoom0: 1.08, zoom1: 1.28, panX0: -2, panX1: 2, panY0: 4, panY1: -3, rot0: 0.8, rot1: -1.0, tint: "#1c2c52", accent: "#ff4b5c", kicker: "STUCK IN THE PAST", headline: "BRICK & MORTAR", sub: "TOO SLOW TO SHIFT" } },
  // 17. "By September 2010..." — B-ROLL VHS shelves (music DEAD-STOP at f1056!)
  { kind: "cut", id: "sept_2010", a: 1056, b: 1092, spec: { src: "backgrounds/vhs-shelves.jpg", zoom0: 1.06, zoom1: 1.22, panX0: 3, panX1: -3, panY0: 0, panY1: -1, rot0: -0.8, rot1: 0.6, tint: "#2b1c36", accent: "#ff3b4a", kicker: "SEPTEMBER 2010", headline: "GAME OVER", sub: "CHAPTER 11 FILING" } },
  // 18. "...Blockbuster filed for bankruptcy." — cold boardroom BANKRUPT stamp!
  { kind: "3d", id: "bankrupt", a: 1093, b: 1142, mood: "cold", set: "B", flashIn: true, board: "bb_bankrupt", shakeAt: 1096, cam0: [-0.25, 2.02, 4.9], cam1: [-0.52, 2.12, 3.9], look0: [-0.58, 2.15, -2.9], look1: [-0.62, 2.3, -3.15], fov0: 48, fov1: 44, roll0: 0, roll1: -2.2, focus: [-0.65, 2.35, -3.3], blur: 0.8 },
  // 19. "Giants judge the future by today's stores, not tomorrow's screen." — Dutch roll payoff!
  { kind: "3d", id: "twist", a: 1143, b: 1247, mood: "night", set: "D", flashIn: true, cam0: [0.42, 2.12, 6.35], cam1: [0.04, 1.98, 5.25], look0: [0, 2.26, -2.85], look1: [0, 2.38, -2.95], fov0: 51, fov1: 46, roll0: 0, roll1: -3.5, focus: [0, 1.7, -1.0], blur: 1.0, exposure: 0.05 },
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
    case "bb_stats":
    case "confirmed":
      return (<>
        <Char spec={ANTIOCO} pos={[-0.85, 0, -1.0]} yaw={0.4} face={F.smug} pose={{ ...CROSS, headTilt: -4 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={REED} pos={[0.45, 0, -1.02]} yaw={-0.44} face={F.calm} pose={{ ...POINT_R, bob: talkBob * 0.7 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "hook_bankrupt":
    case "bankrupt":
      return (<>
        <Char spec={ANTIOCO} pos={[-0.85, 0, -1.0]} yaw={0.4} face={F.shock} pose={{ ...UP_BOTH, headTilt: 6 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={BB_EXEC} pos={[0.45, 0, -1.02]} yaw={-0.45} face={F.angry} pose={HANG} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "loft":
    case "founders":
      return (<>
        <Char spec={REED} pos={[-0.82, 0, -1.45]} yaw={0.4} face={F.grin} pose={{ ...POINT_R, bob: talkBob * 0.8 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={MARC} pos={[1.15 - u * 0.25, 0, -1.35]} yaw={-0.38} face={F.calm} pose={{ ...waveR(t), bob: talkBob }} walk={u * Math.PI * 3} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "offer":
    case "online":
      return (<>
        <Char spec={REED} pos={[-0.82, 0, -1.45]} yaw={0.44} face={F.grin} pose={{ ...POINT_R, headTilt: -4, bob: talkBob * 0.8 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={MARC} pos={[1.0, 0, -1.4]} yaw={-0.4} face={F.smug} pose={CROSS} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "passed":
    case "laughing":
      return (<>
        <Char spec={ANTIOCO} pos={[-0.82, 0, -1.0]} yaw={0.4} face={F.grin} pose={{ ...UP_R, bob: Math.abs(Math.sin(t * 7.5)) * 3.8 }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={BB_EXEC} pos={[0.45, 0, -1.0]} yaw={-0.42} face={F.grin} pose={{ ...UP_BOTH, bob: Math.abs(Math.sin(t * 8.0 + 1)) * 3.2 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    case "no_fees":
    case "streaming":
    case "twist":
      return (<>
        <Char spec={REED} pos={[-0.95, 0, -1.15]} yaw={0.36} face={F.grin} pose={{ ...UP_BOTH, bob: talkBob }} t={t} camPos={camPos} moodName={shot.mood} />
        <Char spec={MARC} pos={[0.92, 0, -1.15]} yaw={-0.36} face={F.grin} pose={{ ...waveR(t), bob: talkBob * 0.8 }} t={t} camPos={camPos} moodName={shot.mood} />
      </>);
    default:
      return null;
  }
};

const ASSET_FILES = [
  "backgrounds/loft-office.jpg",
  "backgrounds/boardroom.jpg",
  "backgrounds/dallas-night.jpg",
  "logos/netflix.svg",
  "logos/blockbuster.svg",
];

export const NetflixFilm: React.FC<{ from?: number; audio?: boolean }> = ({ from = 0, audio = true }) => {
  const ready = useFonts();
  const assetsReady = usePreloadTextures(ASSET_FILES);
  const g = useCurrentFrame() + from;
  if (!ready || !assetsReady) return <AbsoluteFill style={{ background: "#14080b" }} />;
  const t = g / 30;
  const shot = shotAt(g);
  const flashOpacity = shot.flashIn && g - shot.a < 3 ? (1 - (g - shot.a) / 3) * 0.55 : 0;

  let body: React.ReactNode;
  if (shot.kind === "cut") {
    body = <PhotoCutscene spec={shot.spec} f={g} a={shot.a} b={shot.b} />;
  } else {
    const cam = camFor(shot, g, t);
    const barProg = shot.id === "streaming" || shot.id === "twist" ? clamp((g - 917) / 90) : 0;
    const logoSign = g >= 846 ? back(ramp(g, 846, 868)) : 0;
    const growSign = g >= 846 ? back(ramp(g, 858, 882)) : 0;
    body = (
      <View mood={moodOf(shot.mood)} cam={cam} t={t} focus={shot.focus} blur={shot.blur} exposure={shot.exposure ?? 0} sky={false}>
        {shot.set === "A" ? <NetflixLoftSet /> : null}
        {shot.set === "B" ? <BlockbusterBoardroomSet screen={shot.board ?? "deal_clean"} /> : null}
        {shot.set === "C" ? <DallasNightSet /> : null}
        {shot.set === "D" ? <NetflixStageSet barProg={barProg} logoSign={logoSign} growSign={growSign} /> : null}
        <Actors shot={shot} f={g} t={t} camPos={cam.pos} />
      </View>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#14080b" }}>
      {body}
      <div style={{ position: "absolute", top: 60, left: 40, padding: "8px 18px", borderRadius: 10, background: "rgba(20,8,12,0.78)", fontFamily: "Poppins, sans-serif", color: "#f7efdc", fontSize: 24, fontWeight: 700, letterSpacing: 3.5 }}>
        STARTUP STORIES <span style={{ color: "#e50914" }}>{"//"}</span> NETFLIX
      </div>
      <NetflixCaptions t={t} />
      {flashOpacity > 0 ? <AbsoluteFill style={{ background: "#ffffff", opacity: flashOpacity, pointerEvents: "none" }} /> : null}
      {audio ? <Audio src={staticFile("narration/netflix_v2.mp3")} /> : null}
    </AbsoluteFill>
  );
};
