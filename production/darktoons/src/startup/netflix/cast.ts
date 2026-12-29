// Blockbuster vs Netflix cast: inkbeat Character3D family (stylized caricatures, never photorealistic).
import { CAST } from "../../inkbeat/char/cast";
import { CLOTH, HAIR, SKIN } from "../../inkbeat/char/family";
import type { CharacterSpec } from "../../inkbeat/char/Character3D";

/** Reed Hastings (Netflix co-founder): sharp casual crimson-trimmed sweater, brown hair. */
export const REED: CharacterSpec = {
  height: 1.78,
  build: CAST.adult.build,
  look: {
    ...CAST.adult.look,
    skin: SKIN.fair,
    outfit: "sweater",
    colors: { top: "#b81d24", inner: CLOTH.cream, bottom: "#272b36", shoes: "#1e1a20", accent: "#e50914" },
    hair: "sides",
    hairColor: "#544032",
    beard: "#544032",
    seed: 12,
  },
};

/** Marc Randolph (Netflix co-founder): energetic jacket, dark swoop hair, smile. */
export const MARC: CharacterSpec = {
  height: 1.73,
  build: { torso: "block", torsoWidth: 0.98 },
  look: {
    ...CAST.adult.look,
    skin: SKIN.fair,
    outfit: "jacket",
    colors: { top: "#2e3545", inner: "#f7f4ec", bottom: "#22252e", shoes: "#1a181c", accent: "#e50914" },
    hair: "swoop",
    hairColor: HAIR.espresso,
    seed: 26,
  },
};

/** John Antioco (Blockbuster CEO): royal-blue suit, gold accent, elder build. */
export const ANTIOCO: CharacterSpec = {
  height: 1.75,
  build: CAST.elder.build,
  look: {
    ...CAST.elder.look,
    skin: SKIN.tan,
    outfit: "jacket",
    colors: { top: "#103a8c", inner: "#f7f4ec", bottom: "#0e2352", shoes: "#16141a", accent: "#ffa900" },
    hair: "sides",
    hairColor: HAIR.silver,
    seed: 47,
  },
};

/** Blockbuster board executive: navy suit, glasses, yellow accent. */
export const BB_EXEC: CharacterSpec = {
  height: 1.71,
  build: CAST.adult.build,
  look: {
    ...CAST.adult.look,
    skin: SKIN.fair,
    outfit: "jacket",
    colors: { top: "#1c2d54", inner: "#f5f2ea", bottom: "#182238", shoes: "#16141a", accent: "#ffd100" },
    hair: "sides",
    hairColor: HAIR.black,
    glasses: true,
    seed: 63,
  },
};
