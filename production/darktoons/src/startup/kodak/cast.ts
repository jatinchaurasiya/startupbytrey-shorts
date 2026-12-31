// Hand-drawn 2D SVG cartoon cast for Kodak (#3) — ZERO 3D Character3D models!
// Uses Char2DSpec from src/startup/motion/actor2d.tsx (powered by rig2d.gen.js).
import type { Char2DSpec } from "../motion";

/** Steve Sasson (1975): young 24-year-old electrical engineer with glasses, brown side-part hair, warm cardigan/hoodie */
export const STEVE: Char2DSpec = {
  hair: "side",
  hairColor: "#5a3b26",
  glasses: true,
  outfit: { type: "hoodie", color: "#2b5fa8", accent: "#ffb700", pants: "#2b303d" },
  prop: "camera",
};

/** Kodak VP / Film Executive: classic 1970s charcoal double-breasted suit, greying sides hair, walrus moustache */
export const EXEC: Char2DSpec = {
  hair: "sides",
  hairColor: "#8c8b90",
  facial: "walrus",
  outfit: { type: "suit", color: "#2e2b36", accent: "#e31837", db: true },
  prop: "paper",
};

/** Junior Lab Engineer / Modern Analyst: dark curly hair, yellow/slate suit jacket */
export const ANALYST: Char2DSpec = {
  hair: "curly",
  hairColor: "#261d1a",
  glasses: true,
  outfit: { type: "suit", color: "#3b4256", accent: "#ffb700" },
  prop: "cash",
};
