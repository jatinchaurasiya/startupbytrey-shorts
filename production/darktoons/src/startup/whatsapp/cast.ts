// WhatsApp / Jan Koum cast: inkbeat Character3D family (stylized caricatures).
import { CAST } from "../../inkbeat/char/cast";
import { CLOTH, HAIR, SKIN } from "../../inkbeat/char/family";
import type { CharacterSpec } from "../../inkbeat/char/Character3D";

/** Jan Koum: casual dark green/charcoal hoodie vibe, neat short hair, calm determination. */
export const JAN: CharacterSpec = {
  height: 1.79,
  build: CAST.adult.build,
  look: {
    ...CAST.adult.look,
    skin: SKIN.fair,
    outfit: "sweater",
    colors: { top: "#22573d", inner: CLOTH.cream, bottom: "#272c36", shoes: "#1e1b20", accent: "#25d366" },
    hair: "sides",
    hairColor: "#544032",
    beard: "#544032",
    seed: 16,
  },
};

/** Brian Acton: WhatsApp co-founder, clean blue shirt/jacket, friendly smile. */
export const BRIAN: CharacterSpec = {
  height: 1.76,
  build: { torso: "block", torsoWidth: 1.0 },
  look: {
    ...CAST.adult.look,
    skin: SKIN.fair,
    outfit: "jacket",
    colors: { top: "#2c3d5e", inner: "#f7f4ec", bottom: "#222630", shoes: "#1b181d", accent: "#25d366" },
    hair: "swoop",
    hairColor: HAIR.espresso,
    glasses: true,
    seed: 33,
  },
};

/** Mark Zuckerberg / Facebook exec (stylized caricature): grey-blue shirt, short brown hair. */
export const FB_EXEC: CharacterSpec = {
  height: 1.71,
  build: { torso: "block", torsoWidth: 0.94 },
  look: {
    ...CAST.adult.look,
    skin: SKIN.fair,
    outfit: "sweater",
    colors: { top: "#3b5998", inner: "#f7f4ec", bottom: "#242c3c", shoes: "#1e1c22", accent: "#1877f2" },
    hair: "curly",
    hairColor: "#6e4e35",
    seed: 55,
  },
};
