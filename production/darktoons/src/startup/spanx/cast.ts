// Spanx cast: inkbeat Character3D family (stylized caricatures, never photorealistic).
import { CAST } from "../../inkbeat/char/cast";
import { CLOTH, HAIR, SKIN } from "../../inkbeat/char/family";
import type { CharacterSpec } from "../../inkbeat/char/Character3D";

/** Sara Blakely: bold red founder jacket, golden-blonde/light-brown hair, huge energetic grin. */
export const SARA: CharacterSpec = {
  height: 1.66,
  build: { torso: "block", torsoWidth: 0.94 },
  look: {
    ...CAST.adult.look,
    skin: SKIN.fair,
    outfit: "jacket",
    colors: { top: "#d91e2e", inner: "#fffaf0", bottom: "#f2efe9", shoes: "#b51828", accent: "#ffd166" },
    hair: "bob",
    hairColor: "#b88a44",
    seed: 17,
  },
};

/** Neiman Marcus buyer: sleek navy blazer, dark bob hair, glasses. */
export const BUYER: CharacterSpec = {
  height: 1.7,
  build: { torso: "block", torsoWidth: 0.96 },
  look: {
    ...CAST.adult.look,
    skin: SKIN.tan,
    outfit: "jacket",
    colors: { top: "#1e2738", inner: CLOTH.cream, bottom: "#181d29", shoes: "#121016", accent: "#e8b34a" },
    hair: "bob",
    hairColor: HAIR.black,
    glasses: true,
    seed: 35,
  },
};

/** Skeptical door-to-door boss / investor: charcoal suit, elder build, silver hair. */
export const SKEPTIC: CharacterSpec = {
  height: 1.74,
  build: CAST.elder.build,
  look: {
    ...CAST.elder.look,
    skin: SKIN.fair,
    outfit: "jacket",
    colors: { top: "#383e4a", inner: "#f5f2ea", bottom: "#242830", shoes: "#18161a", accent: "#7a8499" },
    hair: "sides",
    hairColor: HAIR.silver,
    glasses: true,
    seed: 52,
  },
};
