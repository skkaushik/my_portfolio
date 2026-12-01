"use client";

import { useEffect, useRef } from "react";
import { education, experience, freelanceRole, projects, schooling } from "@/data/content";

function ProjectLinks({ ids }: { ids: string[] }) {
  return (
    <p className="tl-projects">
      <span>Projects</span>
      {ids.map((id) => {
        const p = projects.find((x) => x.id === id);
        return p ? (
          <a key={id} href={`#p-${id}`}>
            {p.name}
          </a>
        ) : null;
      })}
    </p>
  );
}

/**
 * Two columns: Education (narrow, stays in view) on the left and Experience (wide) on the right.
 * Each column has its own timeline; lines draw and cards fade in on scroll (opacity/transform only).
 */
export default function Journey() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("animate");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("on");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    el.querySelectorAll("[data-j]").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const job = experience[0];

  return (
    <div className="journey jx" ref={root}>
      {/* Education — chronological, narrow column */}
      <div className="jx-col jx-edu">
        <h3 className="jx-head">Education</h3>
        <ol className="jx-line" data-j>
          <li className="jx-item" data-j>
            <span className="jx-dot" />
            <div className="j-card">
              <span className="eyebrow-sm">School</span>
              <h4>{schooling.degree}</h4>
              <p className="tl-where">{schooling.school}</p>
            </div>
          </li>
          <li className="jx-item" data-j>
            <span className="jx-dot" />
            <div className="j-card">
              <span className="eyebrow-sm num">Graduation · {education.period}</span>
              <h4>{education.degree}</h4>
              <p className="tl-where">{education.school}</p>
            </div>
          </li>
        </ol>
      </div>

      {/* Experience — wide column; both roles run in parallel */}
      <div className="jx-col jx-exp">
        <h3 className="jx-head">Experience</h3>
        <ol className="jx-line" data-j>
          <li className="jx-item" data-j>
            <span className="jx-dot jx-dot-live" />
            <div className="j-card">
              <span className="eyebrow-sm num">Company · {job.period}</span>
              <h4>{job.title}</h4>
              <p className="tl-where">
                {job.company} <span>· {job.place}</span>
              </p>
              <p className="tl-about">{job.about}</p>
              <ul className="points">
                {job.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <ProjectLinks ids={job.projects} />
            </div>
          </li>

          <li className="jx-parallel" data-j>
            <span>In parallel</span>
          </li>

          <li className="jx-item" data-j>
            <span className="jx-dot jx-dot-live" />
            <div className="j-card">
              <span className="eyebrow-sm">
                {freelanceRole.label} · {freelanceRole.period}
              </span>
              <h4>{freelanceRole.title}</h4>
              <p className="tl-where">Self-employed</p>
              <p className="tl-about">{freelanceRole.about}</p>
              <ul className="points fl-points">
                {freelanceRole.projects.map((id) => {
                  const p = projects.find((x) => x.id === id);
                  return p ? (
                    <li key={id}>
                      <strong>{p.name}</strong>: {p.tagline}
                    </li>
                  ) : null;
                })}
              </ul>
              <ProjectLinks ids={freelanceRole.projects} />
            </div>
          </li>
        </ol>
      </div>
    </div>
  );
}
