
export default function ManualHeader() {
  return (
    <>
      <div id="top" tabIndex={-1} aria-label="Начало страницы" className="manual-top-anchor" />
      <a className="manual-skip" href="#intro-title">К содержанию</a>
      <header className="mast shell ed-mast">
        <a aria-label="KROFN — в начало страницы" className="ed-wordmark" href="#top">
          <strong>KROFN</strong><span>Сергей Красковский</span>
        </a>
        <nav className="ed-links" aria-label="Основная навигация">
          <a href="#cases"><small aria-hidden="true">02</small> Кейсы</a>
          <a href="#collab"><small aria-hidden="true">03</small> Условия</a>
          <a className="ed-contact" href="https://t.me/krofn_dev" rel="noreferrer" target="_blank">Telegram <svg className="ed-glyph" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 13 13 3M5 3h8v8"/></svg></a>
        </nav>
      </header>
    </>
  );
}
