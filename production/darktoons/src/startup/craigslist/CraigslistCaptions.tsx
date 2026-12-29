// High-retention Shorts word-by-word captions (Poppins bold, yellow active pop, heavy dark stroke).
// Chunked into crisp 2-4 word phrases breaking on punctuation or natural gaps > 0.25s.
import React, { useMemo } from "react";
import { WORDS_V2 } from "./words_v2";
import type { WordTiming } from "./words_v2";

type Chunk = { words: WordTiming[]; start: number; end: number };

const buildChunks = (words: WordTiming[]): Chunk[] => {
  const chunks: Chunk[] = [];
  let cur: WordTiming[] = [];
  const flush = () => {
    if (!cur.length) return;
    chunks.push({ words: cur, start: cur[0].s, end: cur[cur.length - 1].e });
    cur = [];
  };
  for (let i = 0; i < words.length; i++) {
    const wd = words[i];
    if (cur.length > 0 && wd.s - cur[cur.length - 1].e > 0.25) flush();
    cur.push(wd);
    const endsPunct = /[.!?,;:]$/.test(wd.w);
    if (endsPunct || cur.length >= 3) flush();
  }
  flush();
  // hold each chunk seamlessly slightly past last word up to next chunk start (max 0.35s)
  for (let i = 0; i < chunks.length - 1; i++) {
    const gap = chunks[i + 1].start - chunks[i].end;
    if (gap > 0 && gap < 0.35) chunks[i].end = chunks[i + 1].start;
  }
  return chunks;
};

export const CraigslistCaptions: React.FC<{ t: number }> = ({ t }) => {
  const chunks = useMemo(() => buildChunks(WORDS_V2), []);
  const chunk = chunks.find((c) => t >= c.start && t < c.end);
  if (!chunk) return null;

  const activeIdx = chunk.words.findIndex((w, i) => {
    const next = chunk.words[i + 1]?.s ?? chunk.end;
    return t >= w.s && t < next;
  });

  // gentle chunk pop on entry
  const age = Math.max(0, t - chunk.start);
  const entryScale = age < 0.08 ? 0.92 + (age / 0.08) * 0.1 : age < 0.14 ? 1.02 - ((age - 0.08) / 0.06) * 0.02 : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: 44,
        right: 44,
        bottom: 300,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        gap: "14px 28px",
        pointerEvents: "none",
        transform: `scale(${entryScale})`,
      }}
    >
      {chunk.words.map((wd, idx) => {
        const active = idx === activeIdx;
        const wordAge = active ? Math.max(0, t - wd.s) : 0;
        const pop = active ? (wordAge < 0.07 ? 1.0 + (wordAge / 0.07) * 0.09 : 1.07) : 1;
        return (
          <span
            key={`${wd.w}-${wd.s}`}
            style={{
              display: "inline-block",
              padding: "0 6px",
              fontFamily: "Poppins, Arial Black, sans-serif",
              fontWeight: 900,
              fontSize: 58,
              lineHeight: 1.08,
              textTransform: "uppercase",
              letterSpacing: 1.4,
              color: active ? "#ffe047" : "#ffffff",
              WebkitTextStroke: active ? "5px #0b0714" : "4px #0b0714",
              paintOrder: "stroke fill",
              textShadow: "0 6px 20px rgba(0,0,0,0.88)",
              transform: `scale(${pop})`,
            }}
          >
            {wd.w.replace(/[,.;:]+$/, (m) => (m === "?" ? "?" : ""))}
          </span>
        );
      })}
    </div>
  );
};
