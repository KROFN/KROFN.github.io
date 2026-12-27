import WorkMotion from "./WorkMotion";
import { useRef } from "react";
import { useLang } from "../../context/LangContext";
import {
  contacts,
  workContent,
  features,
  archive,
  getWorkProject,
} from "../../content/workContent";

function Wordmark() {
  return (
    <svg
      role="img"
      aria-label="KROFN"
      viewBox="0 0 488 104"
      fill="currentColor"
    >
      <path d="M0 2H27V42L61 2H94L54 47L95 102H61L36 66L27 76V102H0Z" />
      <path
        fillRule="evenodd"
        d="M98 2H147Q186 2 186 36Q186 57 167 66L190 102H158L139 71H125V102H98ZM125 24V49H144Q158 49 158 36Q158 24 144 24Z"
      />
      <path
        fillRule="evenodd"
        d="M241 0C173 0 173 104 241 104S309 0 241 0ZM241 24C211 24 211 80 241 80S271 24 241 24Z"
      />
      <path d="M298 2H380V25H325V44H372V66H325V102H298ZM388 2H415L461 60V2H488V102H462L415 44V102H388Z" />
    </svg>
  );
}

function Project({ feature }: { feature: (typeof features)[number] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { lang } = useLang();
  const c = workContent[lang];
  const project = getWorkProject(feature.id);
  if (!project) return null;
  const title = feature.title[lang];
  return (
    <article data-project={feature.id}>
      <button
        className="print"
        aria-label={c.zoom + " · " + title}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <img
          src={project.image}
          alt={title}
          fetchPriority={feature.id === "sirius" ? "high" : "auto"}
        />
        <span aria-hidden="true">+</span>
      </button>
      <div className="caption">
        <h2>{title}</h2>
        {project.demoUrl && (
          <a href={project.demoUrl} target="_blank" rel="noreferrer">
            {c.demo} ↗
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noreferrer">
            {project.repoUrl === contacts.github ? "GitHub" : c.code} ↗
          </a>
        )}
      </div>
      <p>{feature.description[lang]}</p>
      <dialog
        aria-label={title}
        ref={dialog}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button onClick={() => dialog.current?.close()}>{c.close} ×</button>
        <img src={project.image} alt={title} />
      </dialog>
    </article>
  );
}

export default function WorkSite() {
  const { lang } = useLang();
  const c = workContent[lang];
  return (
    <main className="work-page">
      <div className="mast">
        <Wordmark />
        <div>
          <h1>{c.headline}</h1>
          <p>{c.pitch}</p>
          <a
            className="estimate"
            href={contacts.telegram}
            target="_blank"
            rel="noreferrer"
          >
            {c.quote} ↗
          </a>
        </div>
      </div>
      <section id="cases" aria-label={lang === "ru" ? "Проекты" : "Projects"}>
        {features.map((feature) => (
          <Project key={feature.id} feature={feature} />
        ))}
      </section>
      <div className="more">
        <b>{c.more}</b>
        {archive.map(({ id, title }) => (
          <a
            key={id}
            href={getWorkProject(id)?.demoUrl}
            target="_blank"
            rel="noreferrer"
          >
            {title[lang]} ↗
          </a>
        ))}
      </div>
      <section id="agencies">
        <h2>{c.agency}</h2>
        <dl>
          {[
            [c.terms, c.privacy],
            [c.scope, c.delivery],
            [c.process, c.handoff],
          ].map(([label, body], i) => (
            <div id={i === 2 ? "process" : undefined} key={label}>
              <dt>{label}</dt>
              <dd>{body}</dd>
            </div>
          ))}
        </dl>
      </section>
      <footer id="contact">
        <div>
          <h2>{c.contact}</h2>
          <p>{c.brief}</p>
        </div>
        <a
          className="handle"
          href={contacts.telegram}
          target="_blank"
          rel="noreferrer"
        >
          {contacts.telegramHandle} ↗
        </a>
        <div className="credits">
          <span>{c.author}</span>
          <a href={contacts.github}>GitHub</a>
          <a href="/creative/">{c.creative}</a>
          <a href="#top">{c.up} ↑</a>
        </div>
      </footer>
      <WorkMotion />
    </main>
  );
}
