// Crisp mobile-safe-zone kinetic word captions for Yahoo/Google (#14).
// Bottom >= 380 px, right 140 px icon rail clear, Google-yellow active-word pop.
import React from "react";
import { WORDS_YH } from "./words_yh";

const CLEAN_WORDS = WORDS_YH.filter((w) => /[a-zA-Z0-9]/.test(w.w));
const CHUNK = 3;

export const YahooCaptions: React.FC<{ t: number }> = ({ t }) => {
  const idx = CLEAN_WORDS.findIndex((w, i) => {
    const nextS = CLEAN_WORDS[i + 1]?.s ?? w.e + 0.35;
    return t >= w.s - 0.04 && t < Math.max(w.e + 0.12, nextS - 0.02);
  });
  if (idx < 0) return null;

  const groupStart = Math.floor(idx / CHUNK) * CHUNK;
  const group = CLEAN_WORDS.slice(groupStart, groupStart + CHUNK);

  return (
    <div
      style={{
        position: "absolute",
        left: 48,
        right: 140,
        bottom: 382,
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "8px 16px",
        pointerEvents: "none",
      }}
    >
      {group.map((w, j) => {
        const active = groupStart + j === idx;
        return (
          <span
            key={`${groupStart}-${j}`}
            style={{
              fontFamily: "Poppins, Arial Black, sans-serif",
              fontWeight: 900,
              fontSize: active ? 58 : 50,
              lineHeight: 1.06,
              color: active ? "#fbbc05" : "#ffffff",
              textTransform: "uppercase",
              WebkitTextStroke: "5px #140822",
              paintOrder: "stroke fill",
              textShadow: "0 6px 18px rgba(0,0,0,0.85)",
              transform: active ? "scale(1.06)" : "scale(1)",
            }}
          >
            {w.w}
          </span>
        );
      })}
    </div>
  );
};
