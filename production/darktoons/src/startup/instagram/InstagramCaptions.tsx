// Crisp mobile-safe-zone kinetic word captions for Instagram (#12).
// Bottom >= 380 px, right 140 px icon rail clear, yellow active-word pop.
import React from "react";
import { WORDS_IG } from "./words_ig";

const CHUNK = 3;

export const InstagramCaptions: React.FC<{ t: number }> = ({ t }) => {
  const idx = WORDS_IG.findIndex((w, i) => {
    const nextS = WORDS_IG[i + 1]?.s ?? w.e + 0.35;
    return t >= w.s - 0.04 && t < Math.max(w.e + 0.12, nextS - 0.02);
  });
  if (idx < 0) return null;

  const groupStart = Math.floor(idx / CHUNK) * CHUNK;
  const group = WORDS_IG.slice(groupStart, groupStart + CHUNK);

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
              color: active ? "#ffe047" : "#ffffff",
              textTransform: "uppercase",
              WebkitTextStroke: "5px #14081a",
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
