// Hand-drawn 2D SVG cartoon cast for FedEx Las Vegas Blackjack (#13) — ZERO Character3D!
import type { Char2DSpec } from "../motion";

/** Fred Smith (1973): FedEx founder, sharp dark side-part, crisp navy suit w/ FedEx orange tie accent */
export const FRED: Char2DSpec = {
  hair: "side",
  hairColor: "#2d211b",
  outfit: { type: "suit", color: "#2b1d4a", accent: "#ff6200", pants: "#1c182c" },
  prop: "cash",
};

/** Roger Frock (1973): FedEx SVP of Operations, glasses, warm grey suit */
export const ROGER: Char2DSpec = {
  hair: "short",
  hairColor: "#4b4340",
  glasses: true,
  outfit: { type: "suit", color: "#3d4659", accent: "#4d148c", pants: "#262b36" },
  prop: "paper",
};

/** General Dynamics Exec (1973): stern banker/board member, moustache, charcoal double-breasted suit */
export const EXEC: Char2DSpec = {
  hair: "sides",
  hairColor: "#6e6c73",
  facial: "moustache",
  outfit: { type: "suit", color: "#20242e", accent: "#b8293d", db: true },
  prop: "paper",
};

/** Las Vegas Blackjack Dealer (1973): classic casino cap/visor, crimson vest uniform */
export const DEALER: Char2DSpec = {
  hair: "short",
  hairColor: "#1f1c20",
  hat: "cap",
  hatColor: "#145c36",
  outfit: { type: "uniform", color: "#8f1d2c", accent: "#ffd24a", pants: "#181a20" },
  prop: "paper",
};
