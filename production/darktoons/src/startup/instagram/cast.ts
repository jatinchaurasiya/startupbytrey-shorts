// Hand-drawn 2D SVG cartoon cast for Instagram Burbn Pivot (#12) — ZERO Character3D!
import type { Char2DSpec } from "../motion";

/** Kevin Systrom (2010): Instagram co-founder, dark short hair, vibrant violet/magenta hoodie */
export const KEVIN: Char2DSpec = {
  hair: "short",
  hairColor: "#2d2320",
  outfit: { type: "hoodie", color: "#833ab4", accent: "#ffe047", pants: "#262c3a" },
  prop: "camera",
};

/** Mike Krieger (2010): Instagram co-founder, brown side-part hair, glasses, sleek dark jacket */
export const MIKE: Char2DSpec = {
  hair: "side",
  hairColor: "#4f3626",
  glasses: true,
  outfit: { type: "suit", color: "#272d3d", accent: "#e4405f" },
  prop: "coffee",
};

/** Mark Zuckerberg (2012 acquisition): curly brown hair, signature grey hoodie + FB blue accent */
export const MARK: Char2DSpec = {
  hair: "curly",
  hairColor: "#5c3d28",
  outfit: { type: "hoodie", color: "#525b6b", accent: "#1877f2", pants: "#28364d" },
  prop: "cash",
};
