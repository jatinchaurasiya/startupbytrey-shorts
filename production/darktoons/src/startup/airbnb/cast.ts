// Hand-drawn 2D SVG cartoon cast for Airbnb Cereal Boxes (#11, Season 2 opener) — ZERO Character3D!
import type { Char2DSpec } from "../motion";

/** Brian Chesky (2008): broke designer founder, dark short hair, Airbnb coral hoodie */
export const BRIAN: Char2DSpec = {
  hair: "short",
  hairColor: "#2e2420",
  outfit: { type: "hoodie", color: "#ff5a5f", accent: "#ffffff", pants: "#28303e" },
  prop: "cash",
};

/** Joe Gebbia (2008): co-founder, brown side-part hair, teal hoodie */
export const JOE: Char2DSpec = {
  hair: "side",
  hairColor: "#5c3f2a",
  outfit: { type: "hoodie", color: "#008489", accent: "#ffe047", pants: "#2b303c" },
  prop: "paper",
};

/** Paul Graham (Y Combinator 2008): greying side-part hair, glasses, classic jacket w/ YC orange accent */
export const PG: Char2DSpec = {
  hair: "side",
  hairColor: "#8c8885",
  glasses: true,
  outfit: { type: "suit", color: "#2d303c", accent: "#ff6600" },
  prop: "cash",
};
