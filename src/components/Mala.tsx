/**
 * Circular flower mala visualization.
 * Renders 108 bead slots around a ring; filled ones show colorful flower beads.
 */
const TOTAL = 108;
const FLOWER_COLORS = [
  ["oklch(0.78 0.18 50)", "oklch(0.62 0.2 35)"], // marigold
  ["oklch(0.85 0.13 20)", "oklch(0.65 0.18 10)"], // rose
  ["oklch(0.92 0.08 350)", "oklch(0.78 0.12 340)"], // lotus pink
  ["oklch(0.9 0.15 85)", "oklch(0.72 0.18 70)"], // gold
];

function Flower({ cx, cy, r, idx, filled, justAdded }: {
  cx: number; cy: number; r: number; idx: number; filled: boolean; justAdded: boolean;
}) {
  const [c1, c2] = FLOWER_COLORS[idx % FLOWER_COLORS.length];
  if (!filled) {
    return <circle cx={cx} cy={cy} r={r * 0.45} fill="oklch(0.9 0.02 60 / 0.4)" stroke="oklch(0.85 0.05 60 / 0.5)" strokeWidth="0.4" />;
  }
  return (
    <g
      style={{
        transformOrigin: `${cx}px ${cy}px`,
        animation: justAdded ? "bloom 0.7s cubic-bezier(0.22,1,0.36,1) both" : undefined,
      }}
    >
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse
          key={a}
          cx={cx}
          cy={cy - r * 0.55}
          rx={r * 0.35}
          ry={r * 0.7}
          fill={c1}
          opacity="0.95"
          transform={`rotate(${a} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.4} fill={c2} />
      <circle cx={cx} cy={cy} r={r * 0.18} fill="oklch(0.95 0.12 85)" />
    </g>
  );
}

export function Mala({ count, justAdded }: { count: number; justAdded: boolean }) {
  const size = 520;
  const cx = size / 2;
  const cy = size / 2;
  const ringR = 220;
  const beadR = 10;

  return (
    <div className="relative mx-auto w-full max-w-[min(90vw,520px)] aspect-square">
      {/* outer glowing aura */}
      <div className="absolute inset-0 rounded-full aura blur-2xl opacity-70" />
      <svg viewBox={`0 0 ${size} ${size}`} className="relative w-full h-full">
        <defs>
          <radialGradient id="malaCenter" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="oklch(0.95 0.1 80)" stopOpacity="0.9" />
            <stop offset="60%" stopColor="oklch(0.88 0.12 60)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="oklch(0.85 0.14 50)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={ringR + 25} fill="url(#malaCenter)" />
        <circle
          cx={cx}
          cy={cy}
          r={ringR}
          fill="none"
          stroke="oklch(0.85 0.14 88 / 0.4)"
          strokeWidth="1"
          strokeDasharray="2 4"
          className="animate-spin-slow"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
        {Array.from({ length: TOTAL }).map((_, i) => {
          const angle = (i / TOTAL) * Math.PI * 2 - Math.PI / 2;
          const x = cx + ringR * Math.cos(angle);
          const y = cy + ringR * Math.sin(angle);
          const filled = i < count;
          const just = justAdded && i === count - 1;
          return (
            <Flower
              key={i}
              cx={x}
              cy={y}
              r={beadR}
              idx={i}
              filled={filled}
              justAdded={just}
            />
          );
        })}
        {/* center tassel/lotus */}
        <g transform={`translate(${cx} ${cy + ringR + 6})`}>
          <circle r="14" fill="oklch(0.78 0.18 50)" opacity="0.9" />
          <circle r="6" fill="oklch(0.95 0.12 85)" />
        </g>
      </svg>
    </div>
  );
}
