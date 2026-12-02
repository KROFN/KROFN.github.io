const stages = [
  ["01", "Вход", "Пришли макет", "Ссылка на Figma или на существующий сайт. Укажи экран, который нужно собрать или доработать."],
  ["02", "Согласование", "Определим границы", "Сверим состояния и адаптивы, договоримся о результате и о том, как будешь его принимать."],
  ["03", "Передача", "Забери исходники", "Передам код и инструкции по запуску. Если это часть твоего проекта, уложу её в существующую структуру."],
] as const;

export default function ManualCollaboration() {
  return (
    <section aria-labelledby="collab-title" className="section scene scene-collab collaboration ed-collab" id="collab">
      <div className="section-rail shell ed-rail"><span className="rail-number">§ 03</span><span className="rail-heading">Сотрудничество / B2B</span><span className="rail-end">КАК НАЧАТЬ РАБОТУ</span></div>
      <div className="shell ed-workorder">
        <header className="ed-order-head"><h2 id="collab-title">Можно начать<br/>с одного экрана<span>.</span></h2><p>Необязательно отдавать весь проект. Начнём с конкретного участка: так проще оценить результат и понять, удобно ли нам работать вместе.</p></header>
        <ol className="ed-steps">{stages.map(([n, tag, title, copy])=><li key={n}><div className="ed-step-meta"><span>{n}</span> / {tag}</div><h3>{title}</h3><p>{copy}</p></li>)}</ol>
        <div className="ed-ticket"><div><small>ПРЯМАЯ СВЯЗЬ</small><strong>Есть макет или задача?</strong></div><a href="https://t.me/krofn_dev" target="_blank" rel="noreferrer">Написать в Telegram <svg className="ed-glyph" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 13 13 3M5 3h8v8"/></svg></a></div>
      </div>
      <footer className="shell ed-footer"><strong>KROFN</strong><span className="ed-credit">Сергей Красковский</span><nav aria-label="Дополнительные ссылки"><a href="https://github.com/KROFN" rel="noreferrer" target="_blank">GitHub <svg className="ed-glyph" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 13 13 3M5 3h8v8"/></svg></a><a href="/work">Work</a><a href="/creative">Creative</a><a href="#top">Наверх ↑</a></nav></footer>
    </section>
  );
}
