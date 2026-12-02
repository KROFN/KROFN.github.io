import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { manualCases, type ManualCase } from "./content";
import "./ManualCases.css";

function CaseMedia({ item }: { item: ManualCase }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`preview preview-${item.id} is-visible`} data-testid="current-case-media">
      {failed ? <span className="media-error" role="status">Изображение недоступно</span> : (
        <img src={item.media.src} srcSet={item.media.srcSet} sizes={item.media.sizes}
          alt={item.mediaAlt} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export default function CaseStage({ active, setActive }: { active: number; setActive: (next: number) => void }) {
  const item = manualCases[active];
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const controlRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [imageOpen, setImageOpen] = useState(false);

  function pick(index: number) {
    setActive((index + manualCases.length) % manualCases.length);
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    const next = ({ ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: manualCases.length - 1 } as Record<string, number>)[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const index = (next + manualCases.length) % manualCases.length;
    pick(index);
    controlRefs.current[index]?.focus();
  }

  function onTouchEnd(event: TouchEvent<HTMLElement>) {
    const point = event.changedTouches[0];
    const initial = start.current;
    start.current = null;
    if (!initial || !point) return;
    const dx = point.clientX - initial.x;
    const dy = point.clientY - initial.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) pick(active + (dx < 0 ? 1 : -1));
  }

  return (
    <section aria-labelledby="selected-work-title" className="section scene scene-cases projects" id="cases">
      <div className="section-rail shell">
        <span className="rail-number">§ 02</span>
        <h2 className="rail-heading" id="selected-work-title">Избранные проекты</h2>
        <span className="rail-end">ДОСЬЕ / 01—03</span>
      </div>
      <div className="case-picker shell" role="tablist" aria-label="Избранные проекты">
        {manualCases.map((entry, index) => (
          <button key={entry.id} ref={node => { controlRefs.current[index] = node; }}
            type="button" role="tab" id={`tab-${entry.id}`} aria-controls={`panel-${entry.id}`}
            aria-selected={index === active} tabIndex={index === active ? 0 : -1}
            onClick={() => pick(index)} onKeyDown={onTabKey}>
            <span aria-hidden="true">0{index + 1}</span> {entry.name}
          </button>
        ))}
      </div>
      {manualCases.map((entry, index) => index === active
        ? <article role="tabpanel" key={entry.id} id={`panel-${entry.id}`} aria-labelledby={`tab-${entry.id}`}
            className={`case-dossier case-dossier-${item.id} shell`}>
            <header className="case-dossier-head">
              <div className="case-dossier-title">
                <h3 id="case-name">{item.name}</h3>
              </div>
              <dl className="case-facts">
                <div><dt>Тип</dt><dd>{item.type}</dd></div>
                <div><dt>Роль</dt><dd>{item.role}</dd></div>
              </dl>
            </header>
            <div className="case-dossier-stage">
              <figure className="case-dossier-media">
                <div className="project-viewport"
                  onTouchStart={event => {
                    const point = event.changedTouches[0];
                    start.current = point ? { x: point.clientX, y: point.clientY } : null;
                  }}
                  onTouchCancel={() => { start.current = null; }} onTouchEnd={onTouchEnd}>
                  <CaseMedia key={item.id} item={item} />
                </div>
                <figcaption className="project-bar project-bar-bottom">
                  <span>{item.status}</span>
                  <button type="button" ref={opener} aria-haspopup="dialog"
                    onClick={() => { setImageOpen(true); dialog.current?.showModal(); }}>Полный кадр <span aria-hidden="true">↗</span></button>
                </figcaption>
              </figure>
              <aside className="case-dossier-rail" aria-label="Технический разбор">
                <h4>Технический разбор</h4>
                <ul>
                  {item.lines.map(line => (
                    <li key={line}>
                      <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="2" /><path d="m6 12 4 4 8-8" /></svg>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <p className="case-margin-note">{item.annotation}</p>
              </aside>
            </div>
            {(item.demo || item.source) && <div className="case-dossier-actions">
              {item.demo && <a className="button button-dark" href={item.demo.url} target="_blank" rel="noreferrer">{item.demo.label} <span aria-hidden="true">↗</span></a>}
              {item.source && <a className="button button-light" href={item.source.url} target="_blank" rel="noreferrer">{item.source.label} <span aria-hidden="true">↗</span></a>}
            </div>}
          </article>
        : <div key={entry.id} id={`panel-${entry.id}`} hidden role="tabpanel" aria-labelledby={`tab-${entry.id}`} />
      )}
      <dialog className="media-dialog" ref={dialog} aria-labelledby="case-dialog-title"
        onClose={() => { setImageOpen(false); opener.current?.focus(); }}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        <div className="media-dialog-bar">
          <strong id="case-dialog-title">{item.name} / Полный кадр</strong>
          <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Закрыть просмотр">× Закрыть</button>
        </div>
        {imageOpen && <div className="media-dialog-scroll"><img src={item.media.full} alt={item.mediaAlt} decoding="async" /></div>}
        <div className="media-dialog-foot"><a href={item.media.full} target="_blank" rel="noreferrer">Открыть файл ↗</a></div>
      </dialog>
    </section>
  );
}
