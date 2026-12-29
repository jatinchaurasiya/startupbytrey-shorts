// PlayStation story cast: inkbeat Character3D family characters (stylized caricatures, never photorealistic).
import { CAST } from "../../inkbeat/char/cast";
import { CLOTH, HAIR, SKIN } from "../../inkbeat/char/family";
import type { CharacterSpec } from "../../inkbeat/char/Character3D";

/** Ken Kutaragi: rebel Sony engineer, sharp dark swoop hair, royal-blue Sony engineer jacket. */
export const KEN: CharacterSpec = {
  height: 1.73,
  build: CAST.adult.build,
  look: {
    ...CAST.adult.look,
    skin: SKIN.fair,
    outfit: "jacket",
    colors: { top: "#1e4fa3", inner: "#f5f7fc", bottom: "#242936", shoes: "#1a191f", accent: "#00a8e8" },
    hair: "swoop",
    hairColor: HAIR.black,
    seed: 19,
  },
};

/** Ken's daughter: smaller kid build, bright coral-pink sweater, joyful gamer vibe. */
export const DAUGHTER: CharacterSpec = {
  height: 1.24,
  build: { torso: "block", torsoWidth: 0.92 },
  look: {
    ...CAST.adult.look,
    skin: SKIN.fair,
    outfit: "sweater",
    colors: { top: "#e8546d", inner: CLOTH.cream, bottom: "#2f406b", shoes: CLOTH.cream, accent: "#ffd166" },
    hair: "bob",
    hairColor: HAIR.espresso,
    seed: 31,
  },
};

/** Norio Ohga: Sony President, distinguished elder build, dark charcoal suit, silver side hair. */
export const OHGA: CharacterSpec = {
  height: 1.76,
  build: CAST.elder.build,
  look: {
    ...CAST.elder.look,
    skin: SKIN.fair,
    outfit: "jacket",
    colors: { top: "#282e3d", inner: "#f7f4ec", bottom: "#1d2028", shoes: "#151418", accent: "#e8b34a" },
    hair: "sides",
    hairColor: HAIR.silver,
    seed: 44,
  },
};

/** Furious Sony executive: dark suit, glasses, stern look. */
export const SONY_EXEC: CharacterSpec = {
  height: 1.72,
  build: CAST.adult.build,
  look: {
    ...CAST.adult.look,
    skin: SKIN.fair,
    outfit: "jacket",
    colors: { top: "#383e4a", inner: "#f2f2f2", bottom: "#22252e", shoes: "#18181b", accent: "#c42828" },
    hair: "sides",
    hairColor: HAIR.espresso,
    glasses: true,
    seed: 57,
  },
};

/** Nintendo executive: iconic red jacket accent, slick dark hair, confident grin. */
export const NINTENDO_EXEC: CharacterSpec = {
  height: 1.71,
  build: { torso: "block", torsoWidth: 1.02 },
  look: {
    ...CAST.adult.look,
    skin: SKIN.fair,
    outfit: "jacket",
    colors: { top: "#b81f24", inner: "#ffffff", bottom: "#2a2830", shoes: "#1c191d", accent: "#ffd166" },
    hair: "swoop",
    hairColor: HAIR.black,
    seed: 68,
  },
};
