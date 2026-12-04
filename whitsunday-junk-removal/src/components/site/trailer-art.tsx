/**
 * The cage trailer from the logo, as layered SVG so a load can sit between the
 * see-through mesh (behind) and the frame (in front). Units are SVG user units in a
 * viewBox `vw × vh`; sizes below assume a scene about 100 units wide.
 */
export type TrailerGeom = {
  vw: number;
  vh: number;
  bx: number; // bed left
  bw: number; // bed width
  top: number; // bed top (y)
  bot: number; // bed floor (y)
  wheelR: number;
  axle: number;
  ground: number;
  tip: number; // front of the drawbar
  wheels: [number, number];
};

const SKIRT = 4.4; // solid lower panel

export function trailerGeom({ vw, vh, bx, bw, top, bot, wheelR }: { vw: number; vh: number; bx: number; bw: number; top: number; bot: number; wheelR: number }): TrailerGeom {
  const axle = bot + SKIRT + wheelR * 0.35;
  const mid = bx + bw / 2;
  const gap = wheelR * 1.12;
  return { vw, vh, bx, bw, top, bot, wheelR, axle, ground: axle + wheelR + 0.1, tip: bx - 12, wheels: [mid - gap, mid + gap] };
}

export type TrailerTone = { ink: string; paper: string; mesh: string; meshFill: string; ground: string };
export const TONE_LIGHT: TrailerTone = { ink: "#0b0d10", paper: "#ffffff", mesh: "rgb(11 37 69 / 0.18)", meshFill: "rgb(255 255 255 / 0.6)", ground: "#1f7aa3" };
export const TONE_DARK: TrailerTone = { ink: "#f8fafc", paper: "#0e2c4a", mesh: "rgb(255 255 255 / 0.16)", meshFill: "rgb(255 255 255 / 0.05)", ground: "#7cc8e8" };

const svgProps = (g: TrailerGeom) => ({ viewBox: `0 0 ${g.vw} ${g.vh}`, "aria-hidden": true as const });

/** Mesh sides — goes behind the load. `id` must be unique on the page. */
export function TrailerBack({ g, t, id }: { g: TrailerGeom; t: TrailerTone; id: string }) {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" {...svgProps(g)}>
      <defs>
        <pattern id={id} width="1.8" height="1.8" patternUnits="userSpaceOnUse">
          <path d="M1.8 0H0V1.8" fill="none" stroke={t.mesh} strokeWidth=".16" />
        </pattern>
      </defs>
      <rect x={g.bx} y={g.top} width={g.bw} height={g.bot - g.top} fill={t.meshFill} />
      <rect x={g.bx} y={g.top} width={g.bw} height={g.bot - g.top} fill={`url(#${id})`} />
    </svg>
  );
}

// Recycle mark (lucide "recycle", 24×24 stroke paths)
const RECYCLE = [
  "M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5",
  "M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12",
  "m14 16-3 3 3 3",
  "M8.293 13.596 7.196 9.5 3.1 10.598",
  "m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843",
  "m13.378 9.633 4.096 1.098 1.097-4.096",
];

/** Frame, skirt, mudguard and drawbar — goes in front of the load. */
export function TrailerFront({ g, t }: { g: TrailerGeom; t: TrailerTone }) {
  const { bx, bw, top, bot, tip, ground, axle, wheelR, wheels } = g;
  const bh = bot - top;
  const ink = t.ink;
  const posts = [0, 1 / 3, 2 / 3, 1].map((f) => bx + bw * f);
  const guardL = wheels[0] - wheelR - 1.6;
  const guardR = wheels[1] + wheelR + 1.6;
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" {...svgProps(g)}>
      {/* drawbar (A-frame, side view), coupling and jack stand */}
      <path d={`M${bx} ${bot + 1.2} L${tip} ${bot + 2.5} L${tip} ${bot + 3.7} L${bx} ${bot + 3.8} Z`} fill={ink} />
      <rect x={tip - 2.6} y={bot + 2.2} width="3" height="1.9" rx=".8" fill={t.paper} stroke={ink} strokeWidth=".7" />
      <rect x={tip + 2.2} y={bot - 1.6} width="1.1" height={ground - bot + 1.2} fill={ink} />
      <rect x={tip + 1.3} y={bot - 2.2} width="2.9" height=".9" rx=".3" fill={ink} />
      <rect x={tip + 0.9} y={ground - 0.8} width="3.7" height=".9" rx=".3" fill={ink} />
      {/* toolbox on the drawbar */}
      <rect x={bx - 5.6} y={bot - 3.6} width="4.6" height="4.6" rx=".5" fill={t.paper} stroke={ink} strokeWidth=".75" />
      <path d={`M${bx - 4.8} ${bot - 1.6}h3`} stroke={ink} strokeWidth=".5" strokeLinecap="round" />

      {/* rear gate latches */}
      {[top + bh * 0.22, top + bh * 0.68].map((y) => (
        <rect key={y} x={bx + bw + 0.4} y={y} width="2" height="1.4" rx=".35" fill={ink} />
      ))}

      {/* corner + panel posts, top rail and a thin middle rail (mesh stays see-through) */}
      <rect x={bx} y={top + bh * 0.5 - 0.25} width={bw} height=".5" fill={ink} fillOpacity=".55" />
      {posts.map((x, i) => {
        const w = i === 0 || i === posts.length - 1 ? 1.7 : 1.1;
        return <rect key={x} x={x - w / 2} y={top} width={w} height={bh} fill={ink} />;
      })}
      <rect x={bx - 1} y={top - 1.3} width={bw + 2} height="2.6" rx=".5" fill={ink} />
      <rect x={bx} y={top - 0.15} width={bw} height=".32" fill={t.paper} fillOpacity=".85" />

      {/* solid lower skirt with a pinstripe and the recycle mark */}
      <rect x={bx - 1} y={bot} width={bw + 2} height={SKIRT} rx=".5" fill={ink} />
      <rect x={bx + 0.6} y={bot + 0.7} width={bw - 1.2} height=".3" fill={t.paper} fillOpacity=".85" />
      <g transform={`translate(${bx + bw * 0.17 - 1.75} ${bot + 1.25}) scale(${3.5 / 24})`} fill="none" stroke={t.paper} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        {RECYCLE.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {/* mudguard arch over the tandem wheels */}
      <path
        d={`M${guardL} ${axle} V${bot + 3} Q${guardL} ${bot + 0.2} ${guardL + 3} ${bot + 0.2} H${guardR - 3} Q${guardR} ${bot + 0.2} ${guardR} ${bot + 3} V${axle} Z`}
        fill={ink}
      />
      <rect x={bx - 1} y={bot + SKIRT - 0.2} width={bw + 2} height=".9" rx=".3" fill={ink} />
    </svg>
  );
}

/** Tandem wheels and the logo's fading ground line. `id` must be unique on the page. */
export function TrailerWheels({ g, t, id }: { g: TrailerGeom; t: TrailerTone; id: string }) {
  const r = g.wheelR;
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" {...svgProps(g)}>
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor={t.ground} stopOpacity="0" />
          <stop offset=".2" stopColor={t.ground} />
          <stop offset=".8" stopColor={t.ground} />
          <stop offset="1" stopColor={t.ground} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="2" y={g.ground} width={g.vw - 4} height=".8" rx=".4" fill={`url(#${id})`} />
      {g.wheels.map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={g.axle} r={r + 0.7} fill={t.paper} />
          <circle cx={cx} cy={g.axle} r={r} fill={t.ink} />
          <circle cx={cx} cy={g.axle} r={r * 0.52} fill="none" stroke={t.paper} strokeWidth=".75" />
          <circle cx={cx} cy={g.axle} r={r * 0.2} fill={t.paper} />
        </g>
      ))}
    </svg>
  );
}
