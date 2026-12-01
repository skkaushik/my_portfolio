"use client";

import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/content";

const source = (p: Project) => (p.kind === "freelance" ? "Freelance" : `Company · ${p.client}`);

const groups = [
  {
    kind: "freelance" as const,
    title: "Freelance projects",
    note: "Built and delivered directly for clients",
  },
  {
    kind: "company" as const,
    title: "Company projects",
    note: "Built as a Software Engineer at Prismberry Technologies",
  },
];

export default function ProjectIndex() {
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => setOpenId((e as CustomEvent<string>).detail);
    window.addEventListener("open-project", onOpen);
    return () => window.removeEventListener("open-project", onOpen);
  }, []);

  const current = projects.find((p) => p.id === openId);

  return (
    <>
      {groups.map((g) => {
        const list = projects.filter((p) => p.kind === g.kind);
        return (
          <div className="pgroup" key={g.kind} data-kind={g.kind}>
            <div className="pgroup-head" data-reveal>
              <h3>{g.title}</h3>
              <span>{g.note}</span>
            </div>
            <ul className="showcase">
              {list.map((p, i) => (
                <li key={p.id} id={`p-${p.id}`} data-reveal style={{ "--d": i + 1 } as React.CSSProperties}>
                  <Showcase p={p} onOpen={() => setOpenId(p.id)} />
                </li>
              ))}
            </ul>
          </div>
        );
      })}
      {current && <ProjectSheet p={current} onClose={() => setOpenId(null)} />}
    </>
  );
}

function Showcase({ p, onOpen }: { p: Project; onOpen: () => void }) {
  return (
    <article className="show">
      <button className="show-cover" onClick={onOpen} aria-label={`Open ${p.name} case study`} tabIndex={-1}>
        {p.image && <img src={p.image.src} width={p.image.width} height={p.image.height} alt={p.image.alt} loading="lazy" />}
      </button>
      <div className="show-body">
        <span className="eyebrow-sm">{p.kind === "freelance" ? `Freelance · ${p.domain}` : p.domain}</span>
        <h4>{p.name}</h4>
        <p className="show-tagline">{p.tagline}</p>
        <p className="show-role">
          {p.kind === "company" ? `${p.client.replace(" (in-house)", "")} · ${p.role}` : p.role}
        </p>
        <div className="show-actions">
          <button className="link-btn primary" onClick={onOpen} aria-haspopup="dialog">
            Case study
          </button>
          {p.url && (
            <a className="link-btn" href={p.url.href} target="_blank" rel="noopener noreferrer">
              {p.url.label} ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Meta({ p }: { p: Project }) {
  return (
    <dl className="meta">
      <div>
        <dt>Client</dt>
        <dd>{p.client}</dd>
      </div>
      <div>
        <dt>Role</dt>
        <dd>{p.role}</dd>
      </div>
      <div>
        <dt>Domain</dt>
        <dd>{p.domain}</dd>
      </div>
      {p.partners && (
        <div>
          <dt>Partners</dt>
          <dd>{p.partners}</dd>
        </div>
      )}
    </dl>
  );
}

function ProjectSheet({ p, onClose }: { p: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    ref.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="sheet-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="sheet-head">
        <div>
          <span className="eyebrow-sm">{source(p)}</span>
          <h2 id="sheet-title">{p.name}</h2>
          <p>{p.tagline}</p>
        </div>
        <button className="ghost-btn square" onClick={onClose} aria-label="Close" autoFocus>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      <div className="sheet-body">
        {p.image && (
          <img className="sheet-shot" src={p.image.src} width={p.image.width} height={p.image.height} alt={p.image.alt} />
        )}
        {(p.url || p.links) && (
          <div className="feature-actions" style={{ marginTop: 0 }}>
            {p.url && (
              <a className="link-btn primary" href={p.url.href} target="_blank" rel="noopener noreferrer">
                Visit {p.url.label} ↗
              </a>
            )}
            {p.links?.map((l) => (
              <a className="link-btn" key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label} ↗
              </a>
            ))}
          </div>
        )}
        <Meta p={p} />
        <section>
          <span className="sheet-label">The problem</span>
          <p className="problem">{p.problem}</p>
        </section>
        {p.contribution && (
          <section className="mine">
            <span className="sheet-label">My contribution</span>
            <ul className="points">
              {p.contribution.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </section>
        )}
        <section>
          <span className="sheet-label">What the product does</span>
          <ul className="points">
            {p.built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
        <section>
          <span className="sheet-label">Architecture</span>
          <p className="arch">{p.architecture}</p>
        </section>
        {p.stack.length > 0 && (
          <section>
            <span className="sheet-label">Stack</span>
            <div className="tags">
              {p.stack.map((s) => (
                <span className="tag" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}
        {p.repos && (
          <section>
            <span className="sheet-label">Codebases</span>
            <p className="repos">{p.repos.join("  ·  ")}</p>
          </section>
        )}
      </div>
    </dialog>
  );
}
