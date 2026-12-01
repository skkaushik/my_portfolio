"use client";

import { useState } from "react";
import { profile } from "@/data/content";
import { copyText } from "./Chrome";
import { SocialIcon, activeSocials, socialIcons } from "./socialIcons";

const Tile = ({ children }: { children: React.ReactNode }) => (
  <span className="cx-tile" aria-hidden>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  </span>
);

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const name = get("name");
    const subject = `Message from ${name}`;
    // sent from the visitor's own email app, so their address arrives with it
    const body = `${get("message")}\n\n— ${name}`;
    // Opens the visitor's email app, addressed to me.
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="contact-c">
      <div className="center-head" data-reveal>
        <span className="kicker">Contact</span>
        <h2 className="section-title" id="contact-title">
          Let&rsquo;s build something together
        </h2>
        <p className="section-lede">Have a project or a role in mind? Send me a message or reach me directly.</p>
      </div>

      <div className="cx">
        <div className="cx-info" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
          <span className="cx-pattern" aria-hidden />
          <h3 className="cx-title">Start a conversation</h3>
          <p className="cx-sub">Share your idea, even if it&rsquo;s still rough. I&rsquo;ll help you shape it into something real.</p>
          <ul className="cx-list">
            <li>
              <Tile>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3.5 7l8.5 6 8.5-6" />
              </Tile>
              <span className="cx-text">
                <small>Email</small>
                <span className="cx-mail">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  <button
                    type="button"
                    className="icon-only"
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    title={copied ? "Copied" : "Copy"}
                    onClick={() =>
                      copyText(profile.email, () => {
                        setCopied(true);
                        window.setTimeout(() => setCopied(false), 1600);
                      })
                    }
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      {copied ? (
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      ) : (
                        <>
                          <rect x="8" y="8" width="13" height="13" rx="2" />
                          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
                        </>
                      )}
                    </svg>
                  </button>
                </span>
              </span>
            </li>
          </ul>

          <div className="cx-follow">
          <p className="cx-label">Follow me</p>
          <ul className="cx-socials" aria-label="Social profiles">
            {activeSocials.map((k) => (
              <li key={k}>
                <a href={profile.socials[k]} target="_blank" rel="noopener noreferrer" aria-label={socialIcons[k].label} title={socialIcons[k].label}>
                  <SocialIcon name={k} />
                </a>
              </li>
            ))}
          </ul>
          </div>
        </div>

        <form className="cx-form" onSubmit={onSubmit} data-reveal style={{ "--d": 2 } as React.CSSProperties}>
          <h3>Send a message</h3>
          <label className="field">
            <span>Your name</span>
            <input name="name" required autoComplete="name" placeholder="Jane Doe" />
          </label>
          <label className="field">
            <span>Message</span>
            <textarea name="message" required rows={3} placeholder="Tell me about your project or idea…" />
          </label>
          <button type="submit" className="btn btn-primary cx-send">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" />
            </svg>
            Send message
          </button>
        </form>
      </div>
    </div>
  );
}
