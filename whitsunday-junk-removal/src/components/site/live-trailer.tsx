"use client";

import { useId } from "react";
import { TONE_DARK, TONE_LIGHT, TrailerBack, TrailerFront, TrailerWheels, trailerGeom } from "./trailer-art";

/**
 * The logo's cage trailer with a load that animates as it fills. The load is HTML
 * laid between the mesh (behind) and the frame (in front) so widths can transition smoothly.
 */
export type LoadBlock = { key: string; share: number; colour: string; label?: string };

// Scene is 100 × 40 units
const G = trailerGeom({ vw: 100, vh: 40, bx: 19, bw: 72, top: 3.5, bot: 27.5, wheelR: 5 });
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export function LiveTrailer({ blocks, tone = "light", className = "" }: { blocks: LoadBlock[]; tone?: "light" | "dark"; className?: string }) {
  const id = `wjr-live-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const t = tone === "dark" ? TONE_DARK : TONE_LIGHT;
  const used = Math.min(1, blocks.reduce((a, b) => a + b.share, 0));
  // Lay blocks out from the hitch end (left); anything past a full trailer is clipped.
  const placed: (LoadBlock & { start: number; w: number })[] = [];
  let usedSoFar = 0;
  for (const b of blocks) {
    const w = Math.max(0, Math.min(b.share, 1 - usedSoFar));
    placed.push({ ...b, start: usedSoFar, w });
    usedSoFar += w;
  }

  return (
    <div className={`relative w-full ${className}`} style={{ aspectRatio: `${G.vw} / ${G.vh}` }}>
      <TrailerBack g={G} t={t} id={`${id}-mesh`} />

      {/* the load: fills from the hitch end (left) toward the tailgate */}
      <div className="absolute overflow-hidden" style={{ left: pct(G.bx, G.vw), width: pct(G.bw, G.vw), top: pct(G.top, G.vh), height: pct(G.bot - G.top, G.vh) }}>
        {placed.map((b) => (
          <div
            key={b.key}
            className="absolute inset-y-0 transition-all duration-500 ease-out"
            style={{ left: `${b.start * 100}%`, width: `${b.w * 100}%`, background: b.colour, boxShadow: "inset -2px 0 0 rgb(255 255 255 / 0.35)" }}
            title={b.label}
          />
        ))}
      </div>

      <TrailerFront g={G} t={t} />
      <TrailerWheels g={G} t={t} id={`${id}-ground`} />

      <div className="sr-only" aria-live="polite">
        Trailer {Math.round(used * 100)}% full
      </div>
    </div>
  );
}
