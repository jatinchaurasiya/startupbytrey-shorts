// World Wide Web / Tim Berners-Lee cast: inkbeat Character3D family (stylized caricatures).
import { CAST } from "../../inkbeat/char/cast";
import { CLOTH, HAIR, SKIN } from "../../inkbeat/char/family";
import type { CharacterSpec } from "../../inkbeat/char/Character3D";

/** Tim Berners-Lee: tweed-blue scientist sweater, neat brown hair, glasses, calm genius grin. */
export const TIM: CharacterSpec = {
  height: 1.76,
  build: CAST.adult.build,
  look: {
    ...CAST.adult.look,
    skin: SKIN.fair,
    outfit: "sweater",
    colors: { top: "#24599c", inner: CLOTH.cream, bottom: "#363b48", shoes: "#241e1a", accent: "#00c2ff" },
    hair: "sides",
    hairColor: "#5c4838",
    glasses: true,
    seed: 18,
  },
};

/** CERN director/colleague (e.g. Robert Cailliau / leadership): elder build, grey blazer, beard. */
export const DIRECTOR: CharacterSpec = {
  height: 1.74,
  build: CAST.elder.build,
  look: {
    ...CAST.elder.look,
    skin: SKIN.fair,
    outfit: "jacket",
    colors: { top: "#384252", inner: "#f7f4ec", bottom: "#242830", shoes: "#1a181c", accent: "#ffd166" },
    hair: "sides",
    hairColor: HAIR.silver,
    beard: HAIR.silver,
    seed: 42,
  },
};

/** Corporate lawyer / patent shark: dark suit, red tie accent, glasses. */
export const LAWYER: CharacterSpec = {
  height: 1.73,
  build: CAST.adult.build,
  look: {
    ...CAST.adult.look,
    skin: SKIN.tan,
    outfit: "jacket",
    colors: { top: "#222630", inner: "#f5f2ea", bottom: "#1a1d24", shoes: "#141218", accent: "#d42c2c" },
    hair: "swoop",
    hairColor: HAIR.black,
    glasses: true,
    seed: 61,
  },
};
