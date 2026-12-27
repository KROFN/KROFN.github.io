import { useState } from "react";
import { useLang } from "../../context/LangContext";
import {
  contacts,
  getWorkProject,
  workContent,
} from "../../content/workContent";

// Elliptical sections twist along a diagonal spine.
const sculpture = (
  <svg
    className="coil"
    viewBox="-270 -220 540 440"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="copper" x1="0" x2="1" y1="0" y2="1">
        <stop stopColor="#713929" />
        <stop offset=".32" stopColor="#ffa276" />
        <stop offset=".53" stopColor="#ffe7ca" />
        <stop offset=".79" stopColor="#dc6338" />
        <stop offset="1" stopColor="#54241a" />
      </linearGradient>
    </defs>
    <g stroke="url(#copper)" strokeWidth="1.25">
      {Array.from({ length: 92 }, (_, i) => {
        const t = i / 91 - 0.5;
        return (
          <ellipse
            key={i}
            rx="151"
            ry="78"
            transform={`translate(${218 * t} ${-128 * t}) rotate(${55 + 188 * t})`}
          />
        );
      })}
    </g>
  </svg>
);

export default function WorkSite() {
  const { lang } = useLang();
  const copy = workContent[lang];
  const [selected, select] = useState(0);
  const ru = lang === "ru";

  return (
    <main className="work-page">
      <section className="hero-band">
        <div className="work-container hero-inner">
          {sculpture}
          <div className="hero-header">
            <span className="edition">White-label / NDA</span>
            <h1>
              {ru ? "Фронтенд" : "Frontend"}
              <br />
              {ru ? "для агентств" : "for agencies"}
              <br />
              <em>{ru ? "и бизнеса" : "and businesses"}</em>
            </h1>
            <p>{copy.hero.subtext}</p>
            <a
              href={contacts.telegram}
              className="btn-primary"
              target="_blank"
              rel="noreferrer"
            >
              {copy.hero.cta} ↗
            </a>
          </div>
        </div>
      </section>

      <section id="cases" className="work-container">
        <h2 className="edition">{copy.cases.title}</h2>
        <div className="selector">
          {copy.cases.items.map((item, index) => (
            <button
              type="button"
              key={item.id}
              aria-pressed={selected === index}
              aria-controls="showroom"
              onClick={() => select(index)}
            >
              <small>0{index + 1}</small>
              {item.title}
            </button>
          ))}
        </div>
        <div id="showroom" aria-live="polite">
          {copy.cases.items.map((item, index) => {
            const project = getWorkProject(item.id);
            return (
              <article
                hidden={selected !== index}
                key={item.id}
                className="case-item"
              >
                <div className="case-media">
                  {project ? (
                    <img
                      src={project.image}
                      alt={`${item.title} preview`}
                      fetchPriority={index === selected ? "high" : "low"}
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
                          {project.repoUrl === contacts.github
                            ? "GitHub"
                            : copy.cases.codeLabel}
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
