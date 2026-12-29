// Craigslist cast: inkbeat Character3D family characters (stylized caricatures, never photorealistic).
import { CAST } from "../../inkbeat/char/cast";
import { CLOTH, HAIR, SKIN } from "../../inkbeat/char/family";
import type { CharacterSpec } from "../../inkbeat/char/Character3D";

/** Founder Craig Newmark: calm everyman look, navy sweater, brown side hair, beard, glasses. */
export const CRAIG: CharacterSpec = {
  height: 1.72,
  build: CAST.adult.build,
  look: {
    ...CAST.adult.look,
    skin: SKIN.fair,
    outfit: "sweater",
    colors: { top: "#2e4b7c", inner: CLOTH.cream, bottom: "#323640", shoes: "#2c2420", accent: "#551a8b" },
    hair: "sides",
    hairColor: "#5a4638",
    beard: "#5a4638",
    glasses: true,
    seed: 14,
  },
};

/** CEO Jim Buckmaster: lean minimalist look, slate jacket, dark swoop hair. */
export const JIM: CharacterSpec = {
  height: 1.78,
  build: { torso: "block", torsoWidth: 0.96 },
  look: {
    ...CAST.adult.look,
    skin: SKIN.fair,
    outfit: "jacket",
    colors: { top: "#384152", inner: "#e8ecf2", bottom: "#262b36", shoes: "#1e1b20", accent: "#551a8b" },
    hair: "swoop",
    hairColor: HAIR.espresso,
    seed: 29,
  },
};

/** Flashy dot-com rival CEO: bright magenta-coral jacket, slick dark hair. */
export const RIVAL: CharacterSpec = {
  height: 1.75,
  build: { torso: "block", torsoWidth: 1.04 },
  look: {
    ...CAST.adult.look,
    skin: SKIN.medium,
    outfit: "jacket",
    colors: { top: "#c7356e", inner: "#ffdf6b", bottom: "#2d2542", shoes: CLOTH.cream, accent: "#ffd166" },
    hair: "swoop",
    hairColor: HAIR.black,
    seed: 41,
  },
};

/** Advertiser executive pitching banner ads: elder build, charcoal suit, silver hair, red accent. */
export const AD_EXEC: CharacterSpec = {
  height: 1.71,
  build: CAST.elder.build,
  look: {
    ...CAST.elder.look,
    skin: SKIN.tan,
    outfit: "jacket",
    colors: { top: "#283040", inner: "#f6f2e9", bottom: "#20242c", shoes: "#18151a", accent: "#d42c2c" },
    hair: "sides",
    hairColor: HAIR.silver,
    glasses: true,
    seed: 53,
  },
};
