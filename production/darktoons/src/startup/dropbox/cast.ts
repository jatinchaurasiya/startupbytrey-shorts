// Dropbox cast: inkbeat Character3D family (stylized caricatures, never photorealistic).
import { CAST } from "../../inkbeat/char/cast";
import { CLOTH, HAIR, SKIN } from "../../inkbeat/char/family";
import type { CharacterSpec } from "../../inkbeat/char/Character3D";

/** Drew Houston (Dropbox co-founder): royal Dropbox-blue sweater, dark swoop hair, energetic grin. */
export const DREW: CharacterSpec = {
  height: 1.77,
  build: CAST.adult.build,
  look: {
    ...CAST.adult.look,
    skin: SKIN.fair,
    outfit: "sweater",
    colors: { top: "#0061ff", inner: "#f5f8ff", bottom: "#262b38", shoes: "#1a1b22", accent: "#00e5ff" },
    hair: "swoop",
    hairColor: HAIR.espresso,
    seed: 22,
  },
};

/** Arash Ferdowsi (Dropbox co-founder): charcoal jacket, dark curly hair, glasses. */
export const ARASH: CharacterSpec = {
  height: 1.73,
  build: { torso: "block", torsoWidth: 0.96 },
  look: {
    ...CAST.adult.look,
    skin: SKIN.tan,
    outfit: "jacket",
    colors: { top: "#2c3446", inner: CLOTH.cream, bottom: "#20242e", shoes: "#18181d", accent: "#0061ff" },
    hair: "curly",
    hairColor: HAIR.black,
    glasses: true,
    seed: 38,
  },
};

/** Skeptical VC / Digg commenter: dark blazer, elder build, silver hair. */
export const SKEPTIC: CharacterSpec = {
  height: 1.74,
  build: CAST.elder.build,
  look: {
    ...CAST.elder.look,
    skin: SKIN.fair,
    outfit: "jacket",
    colors: { top: "#383f4f", inner: "#f5f2ea", bottom: "#222630", shoes: "#18171c", accent: "#ff6b35" },
    hair: "sides",
    hairColor: HAIR.silver,
    glasses: true,
    seed: 64,
  },
};
