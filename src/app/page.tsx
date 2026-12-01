import Chrome from "@/components/Chrome";
import ProjectIndex from "@/components/ProjectIndex";
import Journey from "@/components/Journey";
import SkillsOrbit from "@/components/SkillsOrbit";
import Principles from "@/components/Principles";
import { AuroraBackdrop, DarkBackdrop, HeroBackdrop, WaveBackdrop } from "@/components/Backdrops";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { LinkedInMark } from "@/components/socialIcons";
import {
  about,
  education,
  experience,
  freelanceRole,
  projects,
  profile,
  testimonials,
} from "@/data/content";

function SectionHead({ kicker, title, lede, id }: { kicker: string; title: string; lede?: string; id: string }) {
  return (
    <div className="section-head" data-reveal>
      <div>
        <span className="kicker">{kicker}</span>
        <h2 className="section-title" id={`${id}-title`}>
          {title}
        </h2>
      </div>
      {lede && <p className="section-lede">{lede}</p>}
    </div>
  );
}



const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .filter((_, i, a) => i === 0 || i === a.length - 1)
    .join("")
    .toUpperCase();

export default function Home() {
  const quotes = testimonials.filter((t) => t.quote.trim());
  const showQuotes = quotes.length > 0;

  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Chrome />

      <main id="main">
        {/* ── Hero ── */}
        <section className="hero" id="top">
          <HeroBackdrop />
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <h1>
                  {profile.name}. <span className="muted">{profile.headline}</span>
                </h1>
                <p className="hero-intro">{profile.intro}</p>
                <div className="cta-row">
                  <a href="#contact" className="btn btn-primary">
                    Start a project
                  </a>
                  <a href="#projects" className="btn">
                    See my work
                  </a>
                </div>
                <p className="hero-offers">
                  {profile.offers.map((o) => (
                    <span key={o}>{o}</span>
                  ))}
                </p>
              </div>

              <div className="idea-card" aria-label="From idea to launch">
                <p className="idea-head">From idea to launch</p>
                <ol className="idea-steps">
                  {profile.process.map((step, i) => (
                    <li key={step.title}>
                      <span className="idea-n num">{i + 1}</span>
                      <div>
                        <strong>{step.title}</strong>
                        <p>{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* ── Projects ── */}
        <section className="section" id="projects" aria-labelledby="projects-title">
          <WaveBackdrop />
          <div className="wrap">
            <SectionHead
              id="projects"
              kicker="Projects"
              title="Projects I've developed"
              lede="Freelance work for my own clients, and products I've built at Prismberry. Open a case study to see the problem, my contribution, the architecture and the stack."
            />
            <ProjectIndex />
          </div>
        </section>

        {/* ── Experience ── */}
        <section className="section" id="experience" aria-labelledby="experience-title">
          <div className="wrap">
            <SectionHead
              id="experience"
              kicker="Experience"
              title="Education & experience"
              lede="Where I studied, and where I work today: my role at Prismberry and my own client work, running in parallel."
            />
            <Journey />
          </div>
        </section>

        {/* ── Testimonials ── */}
        {showQuotes && (
          <section className="section" id="testimonials" aria-labelledby="testimonials-title">
            <DarkBackdrop />
            <div className="wrap">
              <SectionHead
                id="testimonials"
                kicker="Testimonials"
                title="What people I've worked with say"
              />
              <div className="quotes">
                {quotes.map((t, i) => (
                  <figure
                    className="quote"
                    key={t.context}
                    data-reveal
                    data-tone={i === 1 ? "dark" : "light"}
                    style={{ "--d": i } as React.CSSProperties}
                  >
                    <span className="quote-big" aria-hidden>
                      &ldquo;
                    </span>
                    <blockquote>{t.quote}</blockquote>
                    <figcaption>
                      <span className="quote-avatar" aria-hidden>
                        {initials(t.name)}
                      </span>
                      <span className="quote-who">
                        <strong>{t.name}</strong>
                        <span>{t.role ? `${t.role} · ${t.company}` : t.company}</span>
                      </span>
                      {t.linkedin && (
                        <a
                          className="quote-in"
                          href={t.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t.name} on LinkedIn`}
                          title={`${t.name} on LinkedIn`}
                        >
                          <LinkedInMark size={26} />
                        </a>
                      )}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Skills ── */}
        <section className="section" id="skills" aria-labelledby="skills-title">
          <div className="wrap">
            <SectionHead
              id="skills"
              kicker="Skills"
              title="Tech stack"
              lede="The core technologies I use to build products, from the interface to the AI behind it."
            />
            <SkillsOrbit />
          </div>
        </section>

        {/* ── About ── */}
        <section className="section" id="about" aria-labelledby="about-title">
          <AuroraBackdrop />
          <div className="wrap">
            <div className="center-head" data-reveal>
              <span className="kicker">About</span>
              <h2 className="section-title" id="about-title">
                How I work
              </h2>
              <p className="section-lede">{about}</p>
            </div>
            <Principles />
          </div>
        </section>

      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
