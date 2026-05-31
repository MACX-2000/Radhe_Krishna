import { useMemo } from "react";

const COLORS = [
  "oklch(0.85 0.14 25)",
  "oklch(0.88 0.12 350)",
  "oklch(0.9 0.15 80)",
  "oklch(0.82 0.13 15)",
];

export function FloatingPetals({ count = 18 }: { count?: number }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 18,
        delay: Math.random() * 14,
        duration: 14 + Math.random() * 14,
        color: COLORS[i % COLORS.length],
        rotate: Math.random() * 360,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {petals.map((p) => (
        <svg
          key={p.id}
          width={p.size}
          height={p.size}
          viewBox="0 0 24 24"
          className="absolute opacity-70"
          style={{
            left: `${p.left}%`,
            top: `-10vh`,
            transform: `rotate(${p.rotate}deg)`,
            animation: `drift ${p.duration}s linear ${p.delay}s infinite`,
            filter: "drop-shadow(0 2px 6px rgba(255,180,120,0.3))",
          }}
        >
          <path
            d="M12 2C8 6 6 10 6 14c0 4 3 8 6 8s6-4 6-8c0-4-2-8-6-12z"
            fill={p.color}
            opacity="0.85"
          />
        </svg>
      ))}
    </div>
  );
}
