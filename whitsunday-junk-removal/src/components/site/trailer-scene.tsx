"use client";

import { useId } from "react";
import type { Sprite } from "@/lib/junk-pricing";
import { SPRITE_ASPECT, SpriteArt } from "./item-sprites";
import { TONE_LIGHT, TrailerBack, TrailerFront, TrailerWheels, trailerGeom } from "./trailer-art";

export type Piece = { key: string; sprite: Sprite; m3: number; label: string };

type Placed = Piece & { x: number; y: number; w: number; h: number; rotated: boolean };

const COLS = 72;

/**
 * Packs item drawings into a side view of the trailer (bottom-up, from the hitch
 * end on the left). Each item's side area = its volume ÷ trailer width, so a full trailer
 * of items roughly fills the cage. Anything that doesn't fit is heaped on top.
 */
function pack(pieces: Piece[], lengthM: number, widthM: number, heightM: number): Placed[] {
  const sky = new Array<number>(COLS).fill(0);
  const colW = lengthM / COLS;
  const fit = (w: number) => {
    const span = Math.max(1, Math.ceil(w / colW));
    // lowest spot; ties go to the hitch end (left, like the logo)
    let col = 0;
    let y = Infinity;
    for (let c = 0; c <= COLS - span; c++) {
      let top = 0;
      for (let k = c; k < c + span; k++) top = Math.max(top, sky[k]);
      if (top < y - 1e-6) {
        y = top;
        col = c;
      }
    }
    return { span, col, y };
  };
  return pieces.map((p) => {
    const area = (p.m3 / widthM) * 0.9;
    const aspect = SPRITE_ASPECT[p.sprite];
    let w = Math.min(lengthM * 0.95, Math.sqrt(area * aspect));
    let h = area / w;
    if (h > heightM * 0.95) {
      h = heightM * 0.95;
      w = Math.min(lengthM * 0.95, area / h);
    }
    // Stand it up as drawn, or lay it down if that sits lower in the cage
    const upright = fit(w);
    const laidDown = h > w && h <= lengthM * 0.95 ? fit(h) : null;
    let spot = upright;
    let rotated = false;
    if (laidDown && laidDown.y + w < upright.y + h - 1e-6) {
      spot = laidDown;
      rotated = true;
    }
    const [pw, ph] = rotated ? [h, w] : [w, h];
    for (let k = spot.col; k < spot.col + spot.span; k++) sky[k] = spot.y + ph;
    return { ...p, x: spot.col * colW, y: spot.y, w: pw, h: ph, rotated };
  });
}

export function TrailerScene({
  pieces,
  trailer,
  kg,
  payloadKg,
  fillPct,
  loadNo,
  loads,
}: {
  pieces: Piece[];
  trailer: { lengthM: number; widthM: number; heightM: number };
  kg: number;
  payloadKg: number | null;
  fillPct: number;
  loadNo: number;
  loads: number;
}) {
  const placed = pack(pieces, trailer.lengthM, trailer.widthM, trailer.heightM);
  const weightRatio = payloadKg ? kg / payloadKg : 0;
  const sag = Math.min(1.15, weightRatio) * 2.2; // % of scene height
  const gaugeTone = weightRatio > 1 ? "#dc2626" : weightRatio > 0.85 ? "#f59e0b" : "#1a6a8f";

  const mesh = `wjr-mesh-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <div
      role="img"
      aria-label={
        pieces.length
          ? `Trailer${loads > 1 ? ` load ${loadNo} of ${loads}` : ""}: ${Math.round(fillPct)}% full, about ${Math.round(kg)} kg${payloadKg ? ` of ${payloadKg} kg payload` : ""}.`
          : "Empty trailer. Add items to load it."
      }
      className="relative w-full overflow-hidden rounded-[1.25rem] bg-gradient-to-b from-sky-50 to-white"
      style={{ aspectRatio: "100 / 56" }}
    >
      {/* trailer body (sags with weight) */}
      <div className="absolute inset-0 transition-transform duration-700 ease-out" style={{ transform: `translateY(${sag}%)` }}>
        {/* see-through mesh sides, behind the load */}
        <TrailerBack g={G} t={TONE_LIGHT} id={mesh} />

        {/* items: positioned with the `translate` property in container units, so re-packing slides on the
            GPU (no layout per frame); one shared shadow instead of one filter per item */}
        <div
          className="absolute"
          style={{
            left: `${BED.left}%`,
            width: `${BED.width}%`,
            bottom: `${BED.bottom}%`,
            height: `${BED.height}%`,
            containerType: "size",
            filter: "drop-shadow(0 2px 2px rgb(11 37 69 / 0.25))",
          }}
        >
          {placed.map((p) => (
            <div
              key={p.key}
              title={p.label}
              className="wjr-drop absolute bottom-0 left-0 transition-[translate] duration-500 ease-out motion-reduce:transition-none"
              style={{
                width: `${(p.w / trailer.lengthM) * 100}%`,
                height: `${(p.h / trailer.heightM) * 100}%`,
                translate: `${(p.x / trailer.lengthM) * 100}cqw ${-(p.y / trailer.heightM) * 100}cqh`,
              }}
            >
              {p.rotated ? (
                // Drawn upright, then tipped onto its side to fill the wide, short box
                <div className="absolute left-1/2 top-1/2" style={{ width: `${(p.h / p.w) * 100}%`, height: `${(p.w / p.h) * 100}%`, transform: "translate(-50%, -50%) rotate(-90deg)" }}>
                  <SpriteArt sprite={p.sprite} />
                </div>
              ) : (
                <SpriteArt sprite={p.sprite} />
              )}
            </div>
          ))}
        </div>

        {/* frame, skirt, mudguard and drawbar: drawn over the load, in the logo's style */}
        <TrailerFront g={G} t={TONE_LIGHT} />

        {/* fill line */}
        {fillPct > 0 && (
          <div className="pointer-events-none absolute" style={{ left: `${BED.left}%`, width: `${BED.width}%`, bottom: `${BED.bottom}%`, height: `${BED.height}%` }}>
            <div className="absolute inset-x-0 border-t-2 border-dashed border-sun transition-all duration-700" style={{ bottom: `${Math.min(100, fillPct)}%` }}>
              <span className="absolute -top-[1.35em] right-1 rounded bg-sun px-1.5 text-[clamp(9px,1.5vw,12px)] font-extrabold text-sun-ink">{Math.round(fillPct)}%</span>
            </div>
          </div>
        )}
      </div>

      {/* wheels + ground line: these don't sag */}
      <TrailerWheels g={G} t={TONE_LIGHT} id={`${mesh}-ground`} />

      {/* payload gauge */}
      <div className="absolute right-[3%] top-[5%] w-[34%] rounded-xl bg-white/95 p-[1.6%] shadow-sm">
        <div className="flex items-baseline justify-between text-[clamp(9px,1.5vw,12px)] font-bold text-ocean">
          <span>Weight</span>
          <span className="tabular-nums">
            {Math.round(kg).toLocaleString()} kg{payloadKg ? <span className="font-medium text-ink-soft"> / {payloadKg.toLocaleString()}</span> : null}
          </span>
        </div>
        {payloadKg && (
          <div className="mt-1 h-[clamp(5px,1vw,8px)] overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full origin-left rounded-full transition-[transform,background-color] duration-700 ease-out"
              style={{ transform: `scaleX(${Math.min(1, weightRatio)})`, background: gaugeTone }}
            />
          </div>
        )}
      </div>
      {loads > 1 && (
        <div className="absolute bottom-[3%] right-[3%] rounded-full bg-ocean px-3 py-1 text-[clamp(9px,1.5vw,12px)] font-bold text-white">
          Load {loadNo} of {loads}
        </div>
      )}
      {pieces.length === 0 && (
        <div className="absolute left-[17%] top-[45%] flex w-[60%] justify-center">
          <span className="rounded-full bg-white/95 px-3 py-1 text-center text-[clamp(11px,1.8vw,15px)] font-semibold text-ink-soft shadow-sm">Tap + on your items to load the trailer</span>
        </div>
      )}
    </div>
  );
}

// Scene is 100 × 56 units; the bed percentages match the trailer drawing.
const BED = { left: 17, width: 60, bottom: 30, height: 36 }; // % of the scene (top band left clear for the price badge)
const G = trailerGeom({
  vw: 100,
  vh: 56,
  bx: BED.left,
  bw: BED.width,
  top: 56 * (1 - (BED.bottom + BED.height) / 100),
  bot: 56 * (1 - BED.bottom / 100),
  wheelR: 4.3,
});
