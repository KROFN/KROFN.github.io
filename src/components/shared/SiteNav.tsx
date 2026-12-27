import { useEffect, useState } from "react";
import { useLang } from "../../context/LangContext";
import { contacts } from "../../content/workContent";

interface SiteNavProps {
  active: "creative" | "work" | "unknown";
}

export default function SiteNav({ active }: SiteNavProps) {
  const { lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems =
    lang === "ru"
      ? [
          { href: active === "work" ? "#cases" : "/#cases", label: "Проекты" },
          {
            href: active === "work" ? "#agencies" : "/#agencies",
            label: "Агентствам",
          },
          {
            href: active === "work" ? "#process" : "/#process",
            label: "Процесс",
          },
          {
            href: active === "work" ? "#contact" : "/#contact",
            label: "Контакт",
          },
        ]
      : [
          { href: active === "work" ? "#cases" : "/#cases", label: "Work" },
          {
            href: active === "work" ? "#agencies" : "/#agencies",
            label: "Agencies",
          },
          {
            href: active === "work" ? "#process" : "/#process",
            label: "Process",
          },
          {
            href: active === "work" ? "#contact" : "/#contact",
            label: "Contact",
          },
        ];

  return (
    <header id="top" className={`topbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="topbar-inner">
        <a className="topbar-brand" href={active === "work" ? "#top" : "/"}>
          {active === "work"
            ? lang === "ru"
              ? "Сергей Красковский"
              : "Sergey Kraskovsky"
            : "KROFN"}
        </a>

        <nav
          className="topbar-links"
          aria-label={lang === "ru" ? "Навигация" : "Main navigation"}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={active === "work" ? undefined : "_self"}
              className="topbar-link"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="topbar-controls">
          <div
            className="lang-segment"
            role="radiogroup"
            aria-label={lang === "ru" ? "Выбор языка" : "Language"}
          >
            <button
              type="button"
              role="radio"
              aria-checked={lang === "ru"}
              className={`lang-option ${lang === "ru" ? "is-active" : ""}`}
              onClick={() => setLang("ru")}
            >
              RU
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={lang === "en"}
              className={`lang-option ${lang === "en" ? "is-active" : ""}`}
              onClick={() => setLang("en")}
            >
              EN
            </button>
          </div>

          <a
            href={contacts.telegram}
            target="_blank"
            rel="noreferrer"
            className="topbar-tg"
          >
            @krofn_dev
          </a>
        </div>
      </div>
    </header>
  );
}
