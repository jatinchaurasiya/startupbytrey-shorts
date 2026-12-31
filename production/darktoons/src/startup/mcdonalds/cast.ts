// Hand-drawn 2D SVG cartoon cast for McDonald's Hot Coffee (#8) — ZERO Character3D models!
import type { Char2DSpec } from "../motion";

/** Stella Liebeck (1992): warm 79-year-old grandmother, silver bun hair, glasses, soft teal cardigan/hoodie */
export const STELLA: Char2DSpec = {
  hair: "bun",
  hairColor: "#d6d4dc",
  glasses: true,
  outfit: { type: "hoodie", color: "#3d7a80", accent: "#f4ede0", pants: "#384152" },
  prop: "coffee",
};

/** McDonald's Corporate Exec / Defense Attorney: red tie, dark charcoal double-breasted suit, side-part hair */
export const EXEC: Char2DSpec = {
  hair: "side",
  hairColor: "#463930",
  outfit: { type: "suit", color: "#2b2833", accent: "#da291c", db: true },
  prop: "cash",
};

/** Trial Judge: grey hair sides, dark judicial robe with gold trim */
export const JUDGE: Char2DSpec = {
  hair: "sides",
  hairColor: "#a8a8b0",
  glasses: true,
  outfit: { type: "robe", color: "#1c1a24", accent: "#ffc72c", plain: true },
  prop: "paper",
};
