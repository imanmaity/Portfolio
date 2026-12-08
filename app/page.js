import { PROFILE, ABOUT, STATS, SKILLS, CERTS, PROJECTS, HIDDEN_REPOS, JOURNEY, isReal } from "./data";
import Nav from "./components/Nav";
import Reveal from "./components/Reveal";
import Counter from "./components/Counter";
import SpotGrid from "./components/SpotGrid";
import GitHubRepos from "./components/GitHubRepos";
import GhostHero from "./components/GhostHero";
import ScrollFX from "./components/ScrollFX";
import SmoothScroll from "./components/SmoothScroll";
import CursorFX from "./components/CursorFX";
import ResumeActions from "./components/ResumeActions";

function Head({ eyebrow, title, sub }) {
  return (
    <Reveal className="head">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {sub && <p className="head__sub">{sub}</p>}
    </Reveal>
  );
}

export default function Home() {
  const links = [
    { label: "GitHub", href: PROFILE.github },
    { label: "LinkedIn", href: PROFILE.linkedin },
    { label: "Email", href: PROFILE.email ? `mailto:${PROFILE.email}` : "" },
  ].filter((l) => isReal(l.href));

  const marquee = SKILLS.flatMap((g) => g.items);

  return (
    <>
      <Nav initials={PROFILE.initials} />

      {/* ───────────── HERO ───────────── */}
      <SmoothScroll />
      <CursorFX />
      <ScrollFX />
      <GhostHero profile={PROFILE} links={links} />

      {/* ───────────── ABOUT ───────────── */}
      <section id="about" className="section">
        <Head eyebrow="01 · About" title="Two worlds, one builder." />
        <div className="about">
          <div className="about__text">
            {ABOUT.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 90}>
                {p}
              </Reveal>
            ))}
          </div>
          <div className="stats">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 110} className="stat">
                <strong>
                  <Counter to={s.value} suffix={s.suffix} />
                </strong>
                <span>{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── SKILLS ───────────── */}
      <section id="skills" className="section">
        <Head eyebrow="02 · Skills" title="What I bring to the table." />
        <div className="skills">
          {SKILLS.map((g, i) => (
            <Reveal key={g.group} delay={i * 110} className="skillgroup">
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal className="certs">
          <h3>Certifications &amp; recognition</h3>
          <ul>
            {CERTS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Reveal>
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[...marquee, ...marquee].map((s, i) => (
              <span key={i}>
                {s}
                <b>×</b>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── PROJECTS ───────────── */}
      <section id="projects" className="section">
        <Head
          eyebrow="03 · Projects"
          title="Things I've built and shipped."
          sub="Featured work first. Every public repository from my GitHub loads below it automatically."
        />
        <SpotGrid className="grid grid--feat">
          {PROJECTS.map((p, i) => (
            <Reveal as="article" key={p.title} delay={(i % 3) * 100} className="card card--feat">
              <div className="card__top">
                <span className="kind">{p.kind}</span>
                <span className="year">{p.year}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="chips">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="card__links">
                {isReal(p.live) && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer">
                    Live site <i>↗</i>
                  </a>
                )}
                {isReal(p.code) && (
                  <a href={p.code} target="_blank" rel="noopener noreferrer">
                    Code <i>↗</i>
                  </a>
                )}
                {!isReal(p.live) && !isReal(p.code) && <span className="soon">Link coming soon</span>}
              </div>
            </Reveal>
          ))}
        </SpotGrid>

        <Reveal>
          <GitHubRepos user={PROFILE.githubUser} skip={PROJECTS.flatMap((p) => [p.repo, ...(p.alsoRepos || [])]).concat(HIDDEN_REPOS).filter(Boolean)} />
        </Reveal>
      </section>

      {/* ───────────── JOURNEY ───────────── */}
      <section id="journey" className="section">
        <Head eyebrow="04 · Journey" title="Education & experience." />
        <ol className="timeline">
          {JOURNEY.map((j, i) => (
            <Reveal as="li" key={j.title} delay={i * 100} className="tl">
              <span className="tl__when">{j.when}</span>
              <h3>{j.title}</h3>
              <p className="tl__where">{j.where}</p>
              <p>{j.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* ───────────── RESUME ───────────── */}
      <section id="resume" className="section">
        <Head eyebrow="05 · Resume" title="The short version." />
        <Reveal className="sheet">
          <div className="sheet__top">
            <div>
              <h3>{PROFILE.name}</h3>
              <p className="muted">
                {PROFILE.tagline[0]} × {PROFILE.tagline[1]} · {PROFILE.location}
                {isReal(PROFILE.email) && <> · {PROFILE.email}</>}
              </p>
            </div>
            <ResumeActions file={PROFILE.resumeFile} />
          </div>

          <div className="sheet__cols">
            <div>
              <h4>Summary</h4>
              <p>{PROFILE.summary || PROFILE.bio}</p>

              <h4>Certifications</h4>
              {CERTS.map((c) => (
                <p key={c} className="sheet__skill">{c}</p>
              ))}

              <h4>Skills</h4>
              {SKILLS.map((g) => (
                <p key={g.group} className="sheet__skill">
                  <b>{g.group}:</b> {g.items.join(", ")}
                </p>
              ))}

              <h4>Selected projects</h4>
              {PROJECTS.map((p) => (
                <div key={p.title} className="sheet__item">
                  <b>{p.title}</b>
                  <span>
                    {p.kind} · {p.year}
                  </span>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
            <div>
              <h4>Experience & education</h4>
              {JOURNEY.map((j) => (
                <div key={j.title} className="sheet__item">
                  <b>{j.title}</b>
                  <span>
                    {j.where} · {j.when}
                  </span>
                  <p>{j.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────────── CONTACT ───────────── */}
      <section id="contact" className="section contact">
        <Head
          eyebrow="06 · Contact"
          title="Let's build something."
          sub="Open to product and analyst roles, internships and interesting projects."
        />
        <Reveal className="contact__row">
          {isReal(PROFILE.email) ? (
            <a className="btn btn--solid btn--lg" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email} <i>↗</i>
            </a>
          ) : (
            <a className="btn btn--solid btn--lg" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              Find me on GitHub <i>↗</i>
            </a>
          )}
          {links
            .filter((l) => l.label !== "Email")
            .map((l) => (
              <a key={l.label} className="btn btn--lg" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label} <i>↗</i>
              </a>
            ))}
        </Reveal>
      </section>

      <footer className="footer">
        <span>
          © {new Date().getFullYear()} {PROFILE.name}
        </span>
        <span>Built with Next.js · Hosted on Vercel</span>
      </footer>
    </>
  );
}
