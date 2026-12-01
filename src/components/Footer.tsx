import { profile, testimonials } from "@/data/content";
import Contact from "./Contact";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  ...(testimonials.some((t) => t.quote.trim()) ? [{ href: "#testimonials", label: "Testimonials" }] : []),
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
];

/** Grey footer: centred contact block (heading, email + socials, message form) and a single bottom bar. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <Contact />

        <div className="foot-bar">
          <a href="#top" className="brand" aria-label="Back to top">
            <span className="brand-mark">SK</span>
            <span>{profile.name}</span>
          </a>
          <nav aria-label="Footer">
            <ul className="foot-nav">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <span className="foot-copy">
            © {year} {profile.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
