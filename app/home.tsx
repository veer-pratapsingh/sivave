import type { CSSProperties } from "react";
import { Logo, MarkMeeting } from "./logo";
import { type Lang, projects } from "./projects";

const email = "sivave.studio@gmail.com";

const copy = {
  de: {
    home: "/",
    skip: "Zu unseren Projekten springen",
    logo: "Sivave, Startseite",
    nav: { label: "Hauptnavigation", work: "Projekte", studio: "Studio", contact: "Kontakt" },
    other: { href: "/en", lang: "en", short: "EN", label: "English" },
    title: "Wir schaffen digitale Erlebnisse, mit denen Unternehmen wachsen.",
    intro:
      "Von Hotellerie und Gesundheit bis Industrie und Technologie: Wir verbinden Strategie, Design, Entwicklung und Content und bringen ambitionierte Unternehmen voran.",
    discuss: "Projekt besprechen",
    see: "Projekte ansehen",
    rack: "Ausgewählte Websites",
    workTitle: "Unsere Arbeit im Web",
    workIntro: `${projects.length} Websites aus den Jahren 2024 bis 2026, vom Hotel bis zur Kühlkette. Jedes Projekt führt direkt zur Website.`,
    more: "Weitere Projekte",
    alt: "Startseite von",
    studioTitle: "Zwei Perspektiven. Eine starke Marke.",
    studio:
      "Sivave ist das Studio von Veer Pratap Singh und Inderpreet Singh. Wir arbeiten zwischen Deutschland und Indien für Unternehmen jeder Branche und begleiten Sie von der ersten Idee bis zu Website, Content und Social Media.",
    process: [
      {
        title: "Verstehen",
        text: "Wir klären Zielgruppe, Geschäftsziel und die eine Idee, für die Ihr Auftritt stehen soll.",
      },
      {
        title: "Gestalten",
        text: "Aus dieser Idee entsteht ein Design mit klarer Struktur und einer Sprache, die man wiedererkennt.",
      },
      {
        title: "Umsetzen und verbessern",
        text: "Wir entwickeln sorgfältig, beobachten, was ankommt, und verbessern Ihren Auftritt auf jedem Kanal.",
      },
    ],
    contactTitle: "Sprechen wir über Ihr nächstes Projekt.",
    footer: "Strategie, Design, Entwicklung und Content von Veer Pratap Singh und Inderpreet Singh.",
    footerNav: "Navigation im Footer",
    subject: "Projektanfrage",
  },
  en: {
    home: "/en",
    skip: "Skip to our work",
    logo: "Sivave, home",
    nav: { label: "Primary navigation", work: "Work", studio: "Studio", contact: "Contact" },
    other: { href: "/", lang: "de", short: "DE", label: "Deutsch" },
    title: "We build digital experiences that grow businesses.",
    intro:
      "From hospitality and healthcare to industry and technology, we combine strategy, design, development and content creation to help ambitious businesses grow.",
    discuss: "Discuss a project",
    see: "See our work",
    rack: "Selected websites",
    workTitle: "Our work, on the web",
    workIntro: `${projects.length} websites from 2024 to 2026, from hotels to cold storage. Open any of them to explore the full site.`,
    more: "More projects",
    alt: "Landing page of",
    studioTitle: "Two perspectives. One connected brand.",
    studio:
      "Sivave is the studio of Veer Pratap Singh and Inderpreet Singh. We work between Germany and India for businesses in every industry, from the first idea to the website, content and social media.",
    process: [
      {
        title: "Understand",
        text: "We clarify the audience, the business goal and the one idea your brand should own.",
      },
      {
        title: "Design",
        text: "That idea becomes a design with a clear structure and a voice people recognise.",
      },
      {
        title: "Build and improve",
        text: "We build with care, watch what people respond to and keep improving across every channel.",
      },
    ],
    contactTitle: "Let’s talk about your next project.",
    footer: "Strategy, design, development and content by Veer Pratap Singh and Inderpreet Singh.",
    footerNav: "Footer navigation",
    subject: "Project enquiry",
  },
};

const featured = projects.filter((project) => project.size);
// Back to front. Ambur leads the rack because ElbRivera already opens the grid below it.
const rack = [5, 4, 2, 1, 0, 3].map((index) => featured[index]);
const others = projects.filter((project) => !project.size);

function Preview({ image, alt, sizes }: { image: string; alt: string; sizes: string }) {
  return (
    <div className="landing-preview">
      <img
        className="landing-preview-image"
        src={`/projects/${image}-1280.webp`}
        srcSet={[640, 1280, 2000]
          .map((width) => `/projects/${image}-${width}.webp ${width}w`)
          .join(", ")}
        sizes={sizes}
        alt={alt}
        width="1280"
        height="800"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

export function Home({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const contactHref = `mailto:${email}?subject=${encodeURIComponent(t.subject)}`;

  return (
    <>
      <a className="skip-link" href="#work">{t.skip}</a>

      <header className="site-header">
        <div className="shell">
          <a className="home-link" href={t.home} aria-label={t.logo}>
            <Logo />
          </a>
          <nav aria-label={t.nav.label}>
            <a href="#work">{t.nav.work}</a>
            <a className="nav-studio" href="#studio">{t.nav.studio}</a>
            <a href="#contact">{t.nav.contact}</a>
            <a href={t.other.href} hrefLang={t.other.lang} lang={t.other.lang} aria-label={t.other.label}>
              {t.other.short}
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <h1>{t.title}</h1>
              <p>{t.intro}</p>
              <div className="actions">
                <a className="button" href={contactHref}>{t.discuss}</a>
                <a className="text-link" href="#work">{t.see}</a>
              </div>
            </div>

            {/* A rack of site cards, back to front: hovering one slides those in front down. */}
            <ul className="rack" aria-label={t.rack}>
              {rack.map((project, index) => (
                <li
                  key={project.url}
                  style={{ "--i": rack.length - 1 - index } as CSSProperties}
                >
                  <a href={project.url} target="_blank" rel="noreferrer">
                    <span className="rack-tab">
                      <strong>{project.title}</strong>
                      <span>{project.type[lang]}</span>
                    </span>
                    <img
                      src={`/projects/${project.image}-1280.webp`}
                      alt=""
                      width="1280"
                      height="800"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="work" id="work">
          <div className="shell">
            <div className="section-head">
              <h2>{t.workTitle}</h2>
              <p>{t.workIntro}</p>
            </div>

            <div className="featured">
              {featured.map((project) => (
                <article className={`project-card ${project.size}`} key={project.url}>
                  <Preview
                    image={project.image}
                    alt={`${t.alt} ${project.title}`}
                    sizes={
                      project.size === "is-short"
                        ? "(max-width: 720px) 92vw, 40vw"
                        : "(max-width: 720px) 92vw, 60vw"
                    }
                  />
                  <div className="project-text">
                    <h3>
                      <a href={project.url} target="_blank" rel="noreferrer">{project.title}</a>
                    </h3>
                    <p className="project-type">{project.type[lang]}</p>
                    <p>{project.description[lang]}</p>
                  </div>
                </article>
              ))}
            </div>

            <h3 className="others-title">{t.more}</h3>
            <div className="others">
              {others.map((project) => (
                <article className="project-card" key={project.url}>
                  <Preview
                    image={project.image}
                    alt={`${t.alt} ${project.title}`}
                    sizes="(max-width: 720px) 34vw, 15rem"
                  />
                  <div className="project-name">
                    <h4>
                      <a href={project.url} target="_blank" rel="noreferrer">{project.title}</a>
                    </h4>
                    <p className="project-type">{project.type[lang]}</p>
                  </div>
                  <p>{project.description[lang]}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="studio" id="studio">
          <div className="shell">
            <h2>{t.studioTitle}</h2>
            <div className="partners">
              <MarkMeeting />
              <h3>Veer Pratap Singh</h3>
              <h3>Inderpreet Singh</h3>
            </div>
            <div className="studio-body">
              <p>{t.studio}</p>
              <ol className="process">
                {t.process.map((step) => (
                  <li key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="shell">
            <h2>{t.contactTitle}</h2>
            <div className="actions">
              <a className="button" href={contactHref}>{t.discuss}</a>
              <a className="text-link" href={contactHref}>{email}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell">
          <div className="footer-brand">
            <a className="home-link" href={t.home} aria-label={t.logo}>
              <Logo />
            </a>
            <p>{t.footer}</p>
          </div>
          <nav aria-label={t.footerNav}>
            <a href="#work">{t.nav.work}</a>
            <a href="#studio">{t.nav.studio}</a>
            <a href={contactHref}>{lang === "de" ? "E-Mail" : "Email"}</a>
            <a href="https://github.com/veer-pratapsingh" target="_blank" rel="noreferrer">GitHub</a>
            <a href={t.other.href} hrefLang={t.other.lang} lang={t.other.lang}>{t.other.label}</a>
          </nav>
          <p className="footer-legal">© 2026 Sivave, Meerut, India</p>
        </div>
      </footer>
    </>
  );
}
