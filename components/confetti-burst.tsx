"use client";

import { useEffect, useMemo, useState } from "react";

const COLORS = ["#D2F279", "#A7D75B", "#FFAA78", "#F5F7F1"];

type Particle = { id: number; left: number; delay: number; duration: number; rotation: number; color: string; size: number };

/**
 * Brief, CSS-only confetti burst. Fires once on mount, runs under ~1.4s,
 * and is skipped entirely for prefers-reduced-motion.
 */
export function ConfettiBurst() {
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: 26 }, (_, index) => ({
        id: index,
        left: Math.random() * 100,
        delay: Math.random() * 0.25,
        duration: 0.9 + Math.random() * 0.5,
        rotation: Math.random() * 360,
        color: COLORS[index % COLORS.length],
        size: 5 + Math.random() * 5,
      })),
    []
  );

  if (reducedMotion) return null;

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden" aria-hidden="true">
      <style>{`
        @keyframes confetti-fall {
          0% { transform: translateY(-12px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(220px) rotate(var(--rot)); opacity: 0; }
        }
      `}</style>
      {particles.map((particle) => (
        <span
          key={particle.id}
          style={{
            position: "absolute",
            left: `${particle.left}%`,
            top: 0,
            width: particle.size,
            height: particle.size * 0.4,
            backgroundColor: particle.color,
            borderRadius: 1,
            // @ts-expect-error -- custom property used only by the keyframes above
            "--rot": `${particle.rotation}deg`,
            animation: `confetti-fall ${particle.duration}s ease-in ${particle.delay}s 1 forwards`,
          }}
        />
      ))}
    </div>
  );
}
