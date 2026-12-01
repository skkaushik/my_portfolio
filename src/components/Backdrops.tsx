"use client";

import { useEffect, useRef } from "react";

/* Decorative section backgrounds (all aria-hidden, pointer-events: none).
   Positions come from a seeded generator so server and client render identically. */

function seeded(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function Particles({ count = 22, seed = 1, tone = "sky" }: { count?: number; seed?: number; tone?: "sky" | "light" }) {
  const rnd = seeded(seed);
  const dots = Array.from({ length: count }, () => ({
    left: rnd() * 100,
    top: rnd() * 100,
    size: 2 + rnd() * 4,
    dur: 7 + rnd() * 9,
    delay: -rnd() * 16,
    dx: (rnd() - 0.5) * 40,
    dy: -(20 + rnd() * 50),
  }));
  return (
    <div className={`bd-particles bd-particles-${tone}`} aria-hidden>
      {dots.map((d, i) => (
        <span
          key={i}
          style={
            {
              left: `${d.left.toFixed(2)}%`,
              top: `${d.top.toFixed(2)}%`,
              width: `${d.size.toFixed(1)}px`,
              height: `${d.size.toFixed(1)}px`,
              animationDuration: `${d.dur.toFixed(1)}s`,
              animationDelay: `${d.delay.toFixed(1)}s`,
              "--dx": `${d.dx.toFixed(0)}px`,
              "--dy": `${d.dy.toFixed(0)}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Hero: layered sky glows, drifting blobs, floating particles and a grid that lights up around the pointer. */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    let raf = 0;
    let x = -999;
    let y = -999;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = host.getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const leave = () => {
      x = -999;
      y = -999;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="backdrop bd-hero" ref={ref} aria-hidden>
      <div className="bd-glow" />
      <div className="bd-blob bd-blob-a" />
      <div className="bd-blob bd-blob-b" />
      <div className="bd-blob bd-blob-c" />
      <div className="bd-grid" />
      <Particles count={26} seed={11} />
      <div className="bd-hairline" />
    </div>
  );
}

// One wave period is 1440 units; the path holds two periods so a -50% slide loops seamlessly.
const WAVE = "M0 80 C240 30 480 30 720 80 C960 130 1200 130 1440 80 C1680 30 1920 30 2160 80 C2400 130 2640 130 2880 80 V160 H0 Z";

/** Projects: ocean-to-sky gradient with three flowing wave layers; the last one matches the next section. */
export function WaveBackdrop() {
  return (
    <div className="backdrop bd-waves" aria-hidden>
      <div className="bd-wave-glow" />
      {[1, 2, 3].map((n) => (
        <svg key={n} className={`bd-wave bd-wave-${n}`} viewBox="0 0 2880 160" preserveAspectRatio="none">
          <path d={WAVE} />
        </svg>
      ))}
    </div>
  );
}

/** Testimonials: blue band with a dotted field, sky glow and floating particles. */
export function DarkBackdrop() {
  return (
    <div className="backdrop bd-dark" aria-hidden>
      <div className="bd-dots" />
      <div className="bd-sky" />
      <Particles count={20} seed={29} tone="light" />
    </div>
  );
}

/** Small stars that twinkle in place (opacity only, nothing moves). */
function Stars({ count = 48, seed = 7 }: { count?: number; seed?: number }) {
  const rnd = seeded(seed);
  const stars = Array.from({ length: count }, () => ({
    left: rnd() * 100,
    top: rnd() * 100,
    size: 1 + rnd() * 2,
    dur: 3 + rnd() * 5,
    delay: -rnd() * 8,
  }));
  return (
    <div className="bd-stars">
      {stars.map((s, i) => (
        <span
          key={i}
          style={{
            left: `${s.left.toFixed(2)}%`,
            top: `${s.top.toFixed(2)}%`,
            width: `${s.size.toFixed(1)}px`,
            height: `${s.size.toFixed(1)}px`,
            animationDuration: `${s.dur.toFixed(1)}s`,
            animationDelay: `${s.delay.toFixed(1)}s`,
          }}
        />
      ))}
    </div>
  );
}

/** How I work: deep night navy with drifting aurora ribbons and a field of twinkling stars. */
export function AuroraBackdrop() {
  return (
    <div className="backdrop bd-aurora" aria-hidden>
      <div className="bd-aurora-band bd-aurora-a" />
      <div className="bd-aurora-band bd-aurora-b" />
      <div className="bd-aurora-band bd-aurora-c" />
      <Stars />
      <div className="bd-aurora-fade" />
    </div>
  );
}
