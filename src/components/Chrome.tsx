"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { profile, projects, testimonials } from "@/data/content";

const hasQuotes = testimonials.some((t) => t.quote.trim());

const allSections = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "testimonials", label: "Testimonials" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];
export const sections = allSections.filter((s) => s.id !== "testimonials" || hasQuotes);

type Item = { group: string; label: string; hint?: string; run: () => void };

function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
}

export function copyText(text: string, done: () => void) {
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, done);
  else done();
}

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

export default function Chrome() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  // close the mobile menu on Escape or when the viewport grows past the breakpoint
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    const mq = window.matchMedia("(min-width: 1001px)");
    const onMq = () => mq.matches && setMenu(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [menu]);
  const [toast, setToast] = useState("");

  const flash = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 1800);
  }, []);

  // highlight the section in view (color-only change, no layout impact)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // reveal-on-scroll for [data-reveal] (opacity/transform only — layout never moves)
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    if (!document.documentElement.classList.contains("motion")) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // scroll progress bar
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onCopy = () => flash("Email copied");
    window.addEventListener("keydown", onKey);
    window.addEventListener("email-copied", onCopy);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("email-copied", onCopy);
    };
  }, [flash]);

  const items: Item[] = useMemo(
    () => [
      ...sections.map((s) => ({ group: "Go to", label: s.label, run: () => go(s.id) })),
      ...projects.map((p) => ({
        group: "Projects",
        label: p.name,
        hint: p.client,
        run: () => window.dispatchEvent(new CustomEvent("open-project", { detail: p.id })),
      })),
      { group: "Actions", label: "Switch light/dark theme", run: toggleTheme },
      { group: "Actions", label: "Copy email address", run: () => copyText(profile.email, () => flash("Email copied")) },
      { group: "Links", label: "GitHub", hint: "↗", run: () => window.open(profile.github, "_blank", "noopener") },
      { group: "Links", label: "LinkedIn", hint: "↗", run: () => window.open(profile.linkedin, "_blank", "noopener") },
    ],
    [flash]
  );

  return (
    <>
      <div className="scroll-progress" ref={barRef} aria-hidden />
      <header className="header">
        <div className="wrap header-inner">
          <a href="#top" className="brand" aria-label="Back to top">
            <span className="brand-mark">SK</span>
            <span className="brand-name">{profile.name}</span>
          </a>
          <nav className="nav" aria-label="Sections">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} data-active={active === s.id}>
                {s.label}
              </a>
            ))}
          </nav>
          <div className="tools">
            <button className="ghost-btn" onClick={() => setOpen(true)} aria-label="Open command menu">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <span className="label">Search</span>
              <kbd>Ctrl K</kbd>
            </button>
            <button className="ghost-btn square" onClick={toggleTheme} aria-label="Switch light/dark theme">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <circle cx="12" cy="12" r="8.5" />
                <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
              </svg>
            </button>
            <button
              className="ghost-btn square menu-btn"
              onClick={() => setMenu((m) => !m)}
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              aria-controls="mobile-nav"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                {menu ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
        <nav id="mobile-nav" className="mobile-nav" data-open={menu} aria-label="Sections" aria-hidden={!menu}>
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              data-active={active === s.id}
              tabIndex={menu ? 0 : -1}
              onClick={() => setMenu(false)}
            >
              {s.label}
            </a>
          ))}
        </nav>
      </header>
      {menu && <div className="menu-scrim" onClick={() => setMenu(false)} aria-hidden />}

      {open && <Palette items={items} onClose={() => setOpen(false)} />}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </>
  );
}

function Palette({ items, onClose }: { items: Item[]; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const ref = useRef<HTMLDialogElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? items.filter((i) => `${i.label} ${i.group} ${i.hint ?? ""}`.toLowerCase().includes(s)) : items;
  }, [q, items]);

  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => setIdx(0), [q]);
  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: "nearest" });
  }, [idx]);

  const choose = (i: Item) => {
    onClose();
    window.setTimeout(i.run, 20);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIdx((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && filtered[idx]) {
      e.preventDefault();
      choose(filtered[idx]);
    }
  };

  let lastGroup = "";
  return (
    <dialog
      ref={ref}
      className="palette"
      aria-label="Command menu"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      onKeyDown={onKey}
    >
      <input
        autoFocus
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Jump to a section, project or action…"
        aria-label="Search commands"
      />
      <div className="palette-list" ref={listRef}>
        {filtered.length === 0 && <div className="palette-empty">Nothing matches “{q}”.</div>}
        {filtered.map((item, i) => {
          const header = item.group !== lastGroup ? item.group : null;
          lastGroup = item.group;
          return (
            <div key={item.group + item.label}>
              {header && <div className="palette-group">{header}</div>}
              <button
                className="palette-item"
                data-active={i === idx}
                onMouseMove={() => idx !== i && setIdx(i)}
                onClick={() => choose(item)}
              >
                <span>{item.label}</span>
                {item.hint && <small>{item.hint}</small>}
              </button>
            </div>
          );
        })}
      </div>
      <div className="palette-foot">
        <span>↑↓ move</span>
        <span>↵ open</span>
        <span>esc close</span>
      </div>
    </dialog>
  );
}
