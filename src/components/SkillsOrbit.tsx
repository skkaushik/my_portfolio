import { skills } from "@/data/content";

const RADII = [112, 200, 292]; // px, inner → outer ring (orbit box is 640px)
const SPEEDS = [46, 70, 96]; // seconds per revolution
const START = [-90, -60, -75]; // starting angle offset per ring, in degrees

/** Tech stack as an orbit: one ring per category, items circle the centre and stay upright. Hover pauses it. */
export default function SkillsOrbit() {
  return (
    <div className="stack" data-reveal>
      <div className="orbit-wrap">
        <div className="orbit" aria-hidden>
          {skills.map((g, ri) => (
            <div
              key={g.key}
              className={`ring ring-${g.key}`}
              style={
                {
                  "--r": `${RADII[ri]}px`,
                  "--dur": `${SPEEDS[ri]}s`,
                  "--dir": ri % 2 ? "reverse" : "normal",
                  "--cdir": ri % 2 ? "normal" : "reverse",
                } as React.CSSProperties
              }
            >
              {g.items.map((item, i) => {
                const angle = START[ri] + (360 / g.items.length) * i;
                return (
                  <span key={item} className="orbit-pos" style={{ "--a": `${angle}deg` } as React.CSSProperties}>
                    <span className="orbit-counter">
                      <span className="orbit-pill">{item}</span>
                    </span>
                  </span>
                );
              })}
            </div>
          ))}
          <div className="orbit-core">
            <strong>My stack</strong>
            <span>full-stack · AI</span>
          </div>
        </div>
      </div>

      {/* phones: the same stack as readable chips (orbit text would be too small) */}
      <ul className="stack-chips" aria-label="Tech stack">
        {skills.flatMap((g) =>
          g.items.map((item) => (
            <li key={item} className={`ring-${g.key}`}>
              {item}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
