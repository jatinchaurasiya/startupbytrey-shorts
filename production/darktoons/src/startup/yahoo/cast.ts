// Hand-drawn 2D SVG cartoon cast for Yahoo vs Excite / Google (#14) — ZERO Character3D!
import type { Char2DSpec } from "../motion";

/** Larry Page (1999/2002): dark short hair, Google-blue hoodie/jacket */
export const LARRY: Char2DSpec = {
  hair: "short",
  hairColor: "#262326",
  outfit: { type: "hoodie", color: "#4285f4", accent: "#fbbc05", pants: "#242936" },
  prop: "paper",
};

/** Sergey Brin (1999/2002): curly brown hair, Google-green/red accent jacket */
export const SERGEY: Char2DSpec = {
  hair: "curly",
  hairColor: "#3a2920",
  outfit: { type: "hoodie", color: "#34a853", accent: "#ea4335", pants: "#242936" },
  prop: "usb",
};

/** George Bell (Excite CEO, 1999): silver side-part, moustache, slate suit */
export const BELL: Char2DSpec = {
  hair: "sides",
  hairColor: "#6d7078",
  facial: "moustache",
  outfit: { type: "suit", color: "#2b3240", accent: "#f05a28", db: true },
  prop: "paper",
};

/** Terry Semel (Yahoo CEO, 2002): slick short grey-brown hair, glasses, Yahoo-purple tie */
export const TERRY: Char2DSpec = {
  hair: "side",
  hairColor: "#504a46",
  glasses: true,
  outfit: { type: "suit", color: "#3d1273", accent: "#ffcf33", pants: "#1c122e" },
  prop: "cash",
};
