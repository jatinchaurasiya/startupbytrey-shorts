// Startup cast: one inkbeat family (adult builds), differentiated by hair, glasses, beard and outfit colours.
// No stick figures: full Character3D bodies with clothes, hands and faces (see inkbeat/char/Character3D).
import { CAST } from "../inkbeat/char/cast";
import { CLOTH, HAIR, SKIN } from "../inkbeat/char/family";
import type { CharacterSpec } from "../inkbeat/char/Character3D";

/** Founder (garage hoodie energy): teal sweater, swoop hair. */
export const FOUNDER_A: CharacterSpec = {
  height: 1.74,
  build: CAST.adult.build,
  look: {
    ...CAST.adult.look,
    skin: SKIN.medium,
    outfit: "sweater",
    colors: { top: "#2e7f8c", inner: CLOTH.cream, bottom: "#33304a", shoes: CLOTH.cream, accent: HAIR.espresso },
    hair: "swoop",
    hairColor: HAIR.espresso,
    seed: 3,
  },
};

/** Co-founder/engineer: red jacket, curly hair, round glasses. */
export const FOUNDER_B: CharacterSpec = {
  height: 1.7,
  build: { torso: "block", torsoWidth: 0.96 },
  look: {
    ...CAST.adult.look,
    skin: SKIN.brown,
    outfit: "jacket",
    colors: { top: "#c44b3b", inner: CLOTH.cream, bottom: "#2e3340", shoes: CLOTH.brick, accent: "#2a201c" },
    hair: "curly",
    hairColor: HAIR.black,
    glasses: true,
    seed: 7,
  },
};

/** Co-founder/designer: green sweater, beard, side hair. */
export const FOUNDER_C: CharacterSpec = {
  height: 1.76,
  build: { torso: "block", torsoWidth: 1.06 },
  look: {
    ...CAST.adult.look,
    skin: SKIN.tan,
    outfit: "sweater",
    colors: { top: "#3d7a5a", inner: CLOTH.cream, bottom: "#33394a", shoes: CLOTH.cream, accent: "#241d18" },
    hair: "sides",
    hairColor: "#241d18",
    beard: "#241d18",
    seed: 11,
  },
};

/** Investor/board: elder build, dark suit, silver side hair, glasses. */
export const INVESTOR: CharacterSpec = {
  height: 1.7,
  build: CAST.elder.build,
  look: {
    ...CAST.elder.look,
    skin: SKIN.fair,
    outfit: "jacket",
    colors: { top: "#2b3242", inner: "#f5f2ea", bottom: "#23262e", shoes: "#1a171c", accent: "#8a1f2d" },
    hair: "sides",
    hairColor: HAIR.silver,
    glasses: true,
    seed: 21,
  },
};
