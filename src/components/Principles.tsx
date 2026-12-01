import { principles } from "@/data/content";

// Simple line icons (stroke uses currentColor), keyed by principle.icon.
const icons: Record<string, React.ReactNode> = {
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 12h.01" />
    </>
  ),
  chat: (
    <>
      <path d="M5 5h14v10H10l-5 4z" />
      <path d="M9 9.5h6M9 12h4" />
    </>
  ),
  steps: <path d="M4 19h5v-5h5V9h6M16 5l4 4-4 4" />,
  check: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 12.3l2.3 2.3 4.7-4.7" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 13l9 5 9-5" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2" />
    </>
  ),
};

export default function Principles() {
  return (
    <ul className="habits">
      {principles.map((p, i) => (
        <li className="habit" key={p.title} data-reveal style={{ "--d": i } as React.CSSProperties}>
          <span className="habit-icon" aria-hidden>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              {icons[p.icon]}
            </svg>
          </span>
          <h3>{p.title}</h3>
          <p>{p.body}</p>
        </li>
      ))}
    </ul>
  );
}
