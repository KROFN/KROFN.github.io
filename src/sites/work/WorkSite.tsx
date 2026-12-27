import { useLang } from "../../context/LangContext";
import { contacts, getWorkProject, workContent } from "../../content/workContent";

export default function WorkSite() {
  const { lang } = useLang();
  const copy = workContent[lang];
  const heroProject = getWorkProject("sirius");

  return (
    <main className="work-page">
      <section className="hero-band">
        <div className="work-container hero-inner">
          <div className="hero-header">
            <h1>{copy.hero.headline}</h1>
            <p className="hero-subtext">{copy.hero.subtext}</p>
            <div className="hero-action-block">
              <a
                href={contacts.telegram}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                {copy.hero.cta}
              </a>
              <p className="hero-availability">{copy.hero.availability}</p>
            </div>
          </div>

          {heroProject ? (
            <div className="hero-stage">
              <div className="hero-stage-frame">
                <img
                  src={heroProject.image}
                  alt={`${copy.hero.showcaseTitle} interface preview`}
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="hero-stage-bar">
                <div className="hero-stage-meta">
                  <strong>{copy.hero.showcaseTitle}</strong>
                  <span>{copy.hero.showcaseNote}</span>
                </div>
                {heroProject.demoUrl ? (
                  <a
                    href={heroProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-link"
                  >
                    {copy.hero.showcaseLink} ↗
                  </a>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section id="cases" className="work-section">
        <div className="work-container">
          <div className="section-head">
            <h2>{copy.cases.title}</h2>
            <p>{copy.cases.intro}</p>
          </div>

          <div className="cases-grid">
            {copy.cases.items.map((item) => {
              const project = getWorkProject(item.id);
              return (
                <article key={item.id} className="case-item">
                  <div className="case-media">
                    {project ? (
                      <img
                        src={project.image}
                        alt={`${item.title} preview`}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : null}
                  </div>
                  <div className="case-body">
                    <div className="case-top">
                      <h3>{item.title}</h3>
                      <span className="case-meta">{item.meta}</span>
                    </div>
                    <p className="case-summary">{item.summary}</p>
                    <div className="case-foot">
                      <span className="case-stack">{item.stack}</span>
                      <div className="case-links">
                        {project?.demoUrl ? (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-link"
                          >
                            {copy.cases.demoLabel} ↗
                          </a>
                        ) : null}
                        {project?.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-link is-muted"
                          >
                            {copy.cases.codeLabel}
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="cases-archive">
            <span className="cases-archive-label">{copy.cases.archiveLabel}</span>
            <div className="cases-archive-links">
              {copy.cases.archive.map((entry) => {
                const project = getWorkProject(entry.id);
                if (!project?.demoUrl) {
                  return null;
                }
                return (
                  <a
                    key={entry.id}
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="archive-link"
                  >
                    <strong>{entry.title}</strong>
                    <span>({entry.note})</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="agencies" className="work-section">
        <div className="work-container">
          <div className="section-head">
            <h2>{copy.agencies.title}</h2>
            <p>{copy.agencies.intro}</p>
          </div>

          <div className="bento-surface">
            <div className="bento-row-top">
              <div className="bento-cell is-featured">
                <h3>{copy.agencies.primaryTitle}</h3>
                <p>{copy.agencies.primaryText}</p>
                <ul className="plain-list">
                  {copy.agencies.primaryPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <div className="bento-cell">
                <h3>{copy.agencies.secondaryTitle}</h3>
                <p>{copy.agencies.secondaryText}</p>
                <ul className="plain-list">
                  {copy.agencies.secondaryPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bento-row-bottom">
              {copy.agencies.formats.map((format) => (
                <div key={format.title} className="bento-cell">
                  <h3>{format.title}</h3>
                  <p>{format.description}</p>
                  <p className="bento-deliverable">{format.deliverable}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="work-section">
        <div className="work-container">
          <div className="section-head">
            <h2>{copy.process.title}</h2>
            <p>{copy.process.intro}</p>
          </div>

          <ol className="process-timeline">
            {copy.process.steps.map((step) => (
              <li key={step.number} className="process-step">
                <span className="process-num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className="work-section contact-section">
        <div className="work-container">
          <div className="contact-grid">
            <div className="contact-main">
              <h2>{copy.contact.title}</h2>
              <p className="contact-text">{copy.contact.text}</p>
              <a
                href={contacts.telegram}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                {copy.contact.cta}
              </a>
            </div>

            <div className="contact-side">
              <h3>{copy.contact.checklistTitle}</h3>
              <ul className="plain-list">
                {copy.contact.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="contact-secondary-links">
                <a
                  href={contacts.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-link"
                >
                  {copy.contact.githubLabel} ↗
                </a>
                <a href="/creative" className="inline-link is-muted">
                  {copy.contact.labLabel}
                </a>
              </div>
            </div>
          </div>

          <footer className="work-footer">
            <span className="work-footer-brand">KROFN</span>
            <span className="work-footer-meta">
              {copy.footer.author} · {copy.footer.rights}
            </span>
          </footer>
        </div>
      </section>
    </main>
  );
}
