"use client";

import { useId } from "react";
import type { Sprite } from "@/lib/junk-pricing";
import { SPRITE_ASPECT, SpriteArt } from "./item-sprites";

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
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 56" aria-hidden="true">
          <defs>
            <pattern id={mesh} width="1.8" height="1.8" patternUnits="userSpaceOnUse">
              <path d="M1.8 0H0V1.8" fill="none" stroke="#0b2545" strokeOpacity=".18" strokeWidth=".16" />
            </pattern>
          </defs>
          <rect x={BX} y={TOP} width={BW} height={BH} fill="#fff" fillOpacity=".6" />
          <rect x={BX} y={TOP} width={BW} height={BH} fill={`url(#${mesh})`} />
        </svg>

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
        <TrailerFrame />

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
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 56" aria-hidden="true">
        <defs>
          <linearGradient id={`${mesh}-ground`} x1="0" x2="1">
            <stop offset="0" stopColor="#1f7aa3" stopOpacity="0" />
            <stop offset=".2" stopColor="#1f7aa3" />
            <stop offset=".8" stopColor="#1f7aa3" />
            <stop offset="1" stopColor="#1f7aa3" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="2" y={GROUND} width="94" height=".8" rx=".4" fill={`url(#${mesh}-ground)`} />
        {WHEELS.map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy={AXLE} r={WHEEL_R + 0.7} fill="#fff" />
            <circle cx={cx} cy={AXLE} r={WHEEL_R} fill={INK} />
            <circle cx={cx} cy={AXLE} r={WHEEL_R * 0.52} fill="none" stroke="#fff" strokeWidth=".75" />
            <circle cx={cx} cy={AXLE} r={WHEEL_R * 0.2} fill="#fff" />
          </g>
        ))}
      </svg>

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

// ---- Trailer drawing (scene is 100 × 56 units; the bed percentages below match it) ----
const INK = "#0b0d10";
const BED = { left: 17, width: 60, bottom: 30, height: 36 }; // % of the scene (top band left clear for the price badge)
const BX = BED.left;
const BW = BED.width;
const BOT = 56 * (1 - BED.bottom / 100); // bed floor (y, units)
const TOP = 56 * (1 - (BED.bottom + BED.height) / 100);
const BH = BOT - TOP;
const SKIRT = 4.4; // solid lower panel
const WHEEL_R = 4.3;
const AXLE = 45.2;
const GROUND = AXLE + WHEEL_R + 0.1;
const MID = BX + BW / 2;
const TIP = BX - 12; // front of the drawbar
const WHEELS = [MID - 4.8, MID + 4.8];

// Recycle mark (lucide "recycle", 24×24 stroke paths)
const RECYCLE = [
  "M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5",
  "M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12",
  "m14 16-3 3 3 3",
  "M8.293 13.596 7.196 9.5 3.1 10.598",
  "m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843",
  "m13.378 9.633 4.096 1.098 1.097-4.096",
];

function TrailerFrame() {
  const posts = [0, 1 / 3, 2 / 3, 1].map((f) => BX + BW * f);
  const guardL = WHEELS[0] - WHEEL_R - 1.6;
  const guardR = WHEELS[1] + WHEEL_R + 1.6;
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 56" aria-hidden="true">
      {/* drawbar (A-frame, side view), coupling and jack stand */}
      <path d={`M${BX} ${BOT + 1.2} L${TIP} ${BOT + 2.5} L${TIP} ${BOT + 3.7} L${BX} ${BOT + 3.8} Z`} fill={INK} />
      <rect x={TIP - 2.6} y={BOT + 2.2} width="3" height="1.9" rx=".8" fill="#fff" stroke={INK} strokeWidth=".7" />
      <rect x={TIP + 2.2} y={BOT - 1.6} width="1.1" height={GROUND - BOT + 1.2} fill={INK} />
      <rect x={TIP + 1.3} y={BOT - 2.2} width="2.9" height=".9" rx=".3" fill={INK} />
      <rect x={TIP + 0.9} y={GROUND - 0.8} width="3.7" height=".9" rx=".3" fill={INK} />
      {/* toolbox on the drawbar */}
      <rect x={BX - 5.6} y={BOT - 3.6} width="4.6" height="4.6" rx=".5" fill="#fff" stroke={INK} strokeWidth=".75" />
      <path d={`M${BX - 4.8} ${BOT - 1.6}h3`} stroke={INK} strokeWidth=".5" strokeLinecap="round" />

      {/* rear gate latches */}
      {[TOP + BH * 0.22, TOP + BH * 0.68].map((y) => (
        <rect key={y} x={BX + BW + 0.4} y={y} width="2" height="1.4" rx=".35" fill={INK} />
      ))}

      {/* corner + panel posts, top rail and a thin middle rail (mesh stays see-through) */}
      <rect x={BX} y={TOP + BH * 0.5 - 0.25} width={BW} height=".5" fill={INK} fillOpacity=".55" />
      {posts.map((x, i) => {
        const w = i === 0 || i === posts.length - 1 ? 1.7 : 1.1;
        return <rect key={x} x={x - w / 2} y={TOP} width={w} height={BH} fill={INK} />;
      })}
      <rect x={BX - 1} y={TOP - 1.3} width={BW + 2} height="2.6" rx=".5" fill={INK} />
      <rect x={BX} y={TOP - 0.15} width={BW} height=".32" fill="#fff" fillOpacity=".85" />

      {/* solid lower skirt with a white pinstripe and the recycle mark */}
      <rect x={BX - 1} y={BOT} width={BW + 2} height={SKIRT} rx=".5" fill={INK} />
      <rect x={BX + 0.6} y={BOT + 0.7} width={BW - 1.2} height=".3" fill="#fff" fillOpacity=".85" />
      <g transform={`translate(${BX + BW * 0.17 - 1.75} ${BOT + 1.25}) scale(${3.5 / 24})`} fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        {RECYCLE.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {/* mudguard arch over the tandem wheels */}
      <path
        d={`M${guardL} ${AXLE} V${BOT + 3} Q${guardL} ${BOT + 0.2} ${guardL + 3} ${BOT + 0.2} H${guardR - 3} Q${guardR} ${BOT + 0.2} ${guardR} ${BOT + 3} V${AXLE} Z`}
        fill={INK}
      />
      <rect x={BX - 1} y={BOT + SKIRT - 0.2} width={BW + 2} height=".9" rx=".3" fill={INK} />
    </svg>
  );
}
