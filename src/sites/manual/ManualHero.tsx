/** Vector figure and captions occupy their own layout column at every width. */
function StackFigure() {
  return (
    <figure className="ed-figure">
      <svg className="ed-stack" aria-hidden="true" focusable="false" viewBox="0 0 300 180" fill="none">
        <g stroke="currentColor" strokeLinejoin="round" strokeWidth="1.25">
          <path fill="#d9d4c9" d="m8 115 83-42 85 42-85 43z" />
          <path fill="#e7e2d7" d="m8 88 83-42 85 42-85 43z" />
          <path fill="#f3efe7" d="m8 61 83-42 85 42-85 43z" />
          <g opacity=".42"><path d="m29 61 62-31 63 31-63 32z"/><path d="m31 87 60 31 62-31m-122 28 60 30 62-31"/></g>
          <g strokeWidth="1" strokeDasharray="2 3"><path d="M179 61h27m-27 27h27m-27 27h27"/></g>
        </g>
        <g fill="#a82e26"><circle cx="207" cy="61" r="2.6"/><circle cx="207" cy="88" r="2.6"/><circle cx="207" cy="115" r="2.6"/></g>
        <g fill="currentColor" fontFamily="Arial,sans-serif" fontSize="13"><text x="217" y="65">Figma</text><text x="217" y="92">React</text><text x="217" y="119">TypeScript</text></g>
      </svg>
      <img className="ed-note" alt="" width="239" height="137" src="/media/manual/vector/hero-note.svg" />
      <figcaption className="ed-sr">Рабочие слои: макет в Figma, интерфейс на React и код на TypeScript.</figcaption>
    </figure>
  );
}

export default function ManualHero() {
  return (
    <section aria-labelledby="intro-title" className="section scene scene-intro ed-intro">
      <div className="section-rail shell ed-rail"><span className="rail-number">§ 01</span><span className="rail-heading">Введение</span><span className="rail-end">ПРОФИЛЬ / WEB DEVELOPMENT</span></div>
      <div className="shell ed-hero-grid">
        <aside className="ed-index" aria-label="Профиль разработчика">
          <dl><div><dt>Направление</dt><dd>Вёрстка <br/>и фронтенд</dd></div><div><dt>Инструменты</dt><dd>React <br/>TypeScript</dd></div><div><dt>Формат</dt><dd>Подряд <br/>для студий</dd></div></dl>
        </aside>
        <div className="ed-copy">
          <h1 id="intro-title" tabIndex={-1}>Забираю вёрстку и&nbsp;фронтенд <br className="ed-wide-break"/>у&nbsp;веб‑студий <span className="ed-inkmark">на&nbsp;субподряд<svg viewBox="0 0 284 12" preserveAspectRatio="none" focusable="false" aria-hidden="true"><path d="M2 9C67 3 127 4 175 4s67-1 105-2M165 8c34-3 72-4 94-4" /></svg></span></h1>
          <p>Превращаю макеты в адаптивные сайты и интерфейсы на React и TypeScript. Можно передать один экран или целый проект.</p>
          <div className="ed-actions"><a className="ed-primary" href="#cases">Смотреть кейсы <span aria-hidden="true">↓</span></a><a href="https://t.me/krofn_dev" rel="noreferrer" target="_blank">Написать в Telegram <svg className="ed-glyph" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 13 13 3M5 3h8v8"/></svg></a></div>
        </div>
        <StackFigure />
      </div>
      <div className="shell ed-ledger"><div><b>На входе</b><span>Макет или существующий сайт</span></div><div><b>На выходе</b><span>Адаптивный интерфейс и исходники</span></div><div><b>Связь</b><span>Напрямую с разработчиком</span></div></div>
    </section>
  );
}
