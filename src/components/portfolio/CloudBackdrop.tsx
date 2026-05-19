import { useEffect, useState } from "react";

/**
 * Ambient cloud-engineering backdrop:
 *   - faint world-map glow
 *   - infrastructure grid overlay
 *   - floating data particles (rising, orange)
 *   - soft drifting cloud blobs
 * All decorative (aria-hidden), pointer-events disabled.
 */
const CloudBackdrop = () => {
  const [particles, setParticles] = useState<{ left: number; delay: number; dur: number; size: number }[]>([]);

  useEffect(() => {
    // Respect reduced-motion users and lighten particle load for smoother scroll.
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const count = window.innerWidth < 768 ? 8 : 14;
    const arr = Array.from({ length: count }).map(() => ({
      left: Math.random() * 100,
      delay: Math.random() * 12,
      dur: 14 + Math.random() * 14,
      size: 1 + Math.random() * 2,
    }));
    setParticles(arr);
  }, []);

  return (
    <div aria-hidden className="scroll-layer pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* world map faint glow */}
      <div
        className="absolute inset-x-0 top-1/4 h-[80vh] opacity-[0.12] mix-blend-screen"
        style={{
          backgroundImage: "url(/world-map.svg)",
        }}
      />
      {/* infra grid */}
      <div className="absolute inset-0 grid-overlay opacity-40" />

      {/* drifting cloud blobs */}
      <div className="absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-accent/20 blur-3xl animate-float-cloud" />
      <div className="absolute top-1/3 -right-32 h-[480px] w-[480px] rounded-full bg-primary/10 blur-3xl animate-float-cloud-rev" />
      <div className="absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-accent/15 blur-3xl animate-float-cloud" />

      {/* rising data particles */}
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute bottom-0 rounded-full bg-primary/70 shadow-glow-soft"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animation: `particle-rise ${p.dur}s linear ${p.delay}s infinite`,
          }}
        />
      ))}

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,hsl(var(--background))_85%)]" />
    </div>
  );
};

export default CloudBackdrop;