/** Facts and media provenance, separately reviewable before release. */
export type CaseId = "sirius" | "laniakea" | "karataeva";
export interface ManualCase {
  id: CaseId;
  name: string;
  type: string;
  role: string;
  status: string;
  source?: { label: string; url: string };
  demo?: { label: string; url: string };
  lines: readonly string[];
  annotation: string;
  mediaAlt: string;
  media: {
    src: string;
    srcSet?: string;
    sizes?: string;
    full: string;
  };
}
const mediaRoot = "/media/manual/projects/";
export const manualCases: readonly ManualCase[] = [
  {
    id: "sirius",
    name: "SIRIUS", type: "Сайт фотостудии", role: "Структура, UI, frontend",
    status: "На кадре: арт-концепт Dark Editorial",
    annotation: "Контрастный свет и крупная типографика держат кадр.",
    source: { label: "Исходники сайта", url: "https://github.com/KROFN/sirius-test" },
    demo: { label: "Открыть текущий сайт", url: "https://krofn.ru/sirius-test/" },
    lines: ["Адаптивный сайт фотостудии", "Разделы услуг и портфолио", "Интерфейс выбора услуг и записи"],
    mediaAlt: "Визуальный арт-концепт Dark Editorial: крупная надпись SIRIUS и модель в студийном свете.",
    media: {src: "/media/manual/assets/sirius-art-clean.webp",srcSet: "/media/manual/assets/sirius-art-clean.webp 1382w, /media/manual/assets/sirius-art-2x-sharp.webp 2764w",sizes:"(max-width: 900px) 94vw, (max-width: 1680px) 69vw, 1200px",full: "/media/manual/assets/sirius-art-2x-sharp.webp"}
  },
  {
    id: "laniakea",
    name: "Ланиакея", type: "API-платформа", role: "Frontend, API и инфраструктура",
    status: "Скриншот локальной сборки",
    annotation: "Золотое световое поле отличает публичный экран от консоли.",
    lines: ["Публичная часть и отдельный интерфейс Console", "Cloudflare Workers / D1 и API gateway"],
    mediaAlt: "Настоящий скриншот страницы Laniakea из локальной сборки Node2: тёмная сцена и золотой световой рисунок.",
    media: {src: mediaRoot+"laniakea-1600-3f76b82322.webp",srcSet: mediaRoot+"laniakea-960-040d6de810.webp 960w, "+mediaRoot+"laniakea-1600-3f76b82322.webp 1600w, "+mediaRoot+"laniakea-2400-b4cda4d4a8.webp 2400w",sizes:"(max-width: 900px) 94vw, (max-width: 1680px) 69vw, 1200px",full: mediaRoot+"laniakea-3200-1b7550238d.webp"}
  },
  {
    id: "karataeva",
    name: "Karataeva", type: "Сайт фотографа", role: "Дизайн и frontend",
    status: "Скриншот сборки из исходников",
    annotation: "Галерея задаёт темп: текст оставляет снимкам место.",
    source: {label: "Репозиторий проекта", url: "https://github.com/KROFN/karataeva-site"},
    lines: ["Персональный лендинг для фотографа", "React, TypeScript, Vite, Tailwind и GSAP", "Галерея, адаптивная структура и взаимодействия"],
    mediaAlt: "Настоящий скриншот лендинга фотографа «Тёплые Кадры», собранного из исходников GitHub: заголовок и портрет.",
    media: {src: mediaRoot+"karataeva-1600-58a579d0c5.webp",srcSet: mediaRoot+"karataeva-960-b5e7bf958e.webp 960w, "+mediaRoot+"karataeva-1600-58a579d0c5.webp 1600w, "+mediaRoot+"karataeva-2400-d10e27eb4a.webp 2400w",sizes:"(max-width: 900px) 94vw, (max-width: 1680px) 69vw, 1200px",full: mediaRoot+"karataeva-3200-2e5c7c61fe.webp"}
  }
] as const;
