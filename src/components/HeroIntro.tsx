import { profile } from "@/data/content";

export default function HeroIntro() {
  return (
    <div className="hi">
      <h1 className="hi-title">
        <span className="hi-line">Got an idea? I&rsquo;ll turn it into a</span>{" "}
        <span className="hi-line hi-accent">real, working product.</span>
      </h1>

      <p className="hi-sub">
        I&rsquo;m <strong>{profile.name}</strong>, a full-stack &amp; AI engineer. I build websites, apps and AI tools for
        startups, businesses and first-time founders, end to end and explained in plain language.
      </p>

      <div className="hi-cta">
        <a href="#contact" className="btn btn-primary">
          Start a project
        </a>
        <a href="#projects" className="btn">
          View my work
        </a>
      </div>

      <div className="hi-proof">
        <span>Trusted by teams at</span>
        <ul>
          {profile.trustedBy.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
