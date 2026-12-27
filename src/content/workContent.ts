import { projects } from "./creativeContent";
import type { Locale, ProjectId, ProjectItem } from "../types/portfolio";

export const contacts = {
  telegram: "https://t.me/krofn_dev",
  telegramHandle: "@krofn_dev",
  github: "https://github.com/KROFN",
};

export type WorkProjectId = ProjectId | "sirius" | "laniakea" | "mitta" | "smart-otdelka";

export interface WorkProjectItem extends Omit<ProjectItem, "id" | "repoUrl"> {
  id: WorkProjectId;
  repoUrl?: string;
}

const workProjects: WorkProjectItem[] = [
  {
    id: "sirius",
    image: "/img/sirius.jpg",
    demoUrl: "https://krofn.ru/sirius-test/",
    repoUrl: "https://github.com/KROFN/sirius-test",
  },
  {
    id: "laniakea",
    image: "/img/laniakea.jpg",
    repoUrl: "https://github.com/KROFN",
  },
  {
    id: "mitta",
    image: "/img/mitta.jpg",
    demoUrl: "https://krofn.ru/mitta-test/",
    repoUrl: "https://github.com/KROFN/mitta-test",
  },
  {
    id: "smart-otdelka",
    image: "/img/smart-otdelka.jpg",
    demoUrl: "https://smart-otdelka.vercel.app/",
    repoUrl: "https://github.com/KROFN/smart-otdelka",
  },
  ...projects,
];

export interface WorkCaseCopy {
  id: WorkProjectId;
  title: string;
  meta: string;
  summary: string;
  stack: string;
}

export interface WorkArchiveLink {
  id: WorkProjectId;
  title: string;
  note: string;
}

export interface WorkFormatItem {
  title: string;
  description: string;
  deliverable: string;
}

export interface WorkStepItem {
  number: string;
  title: string;
  text: string;
}

export interface WorkCopy {
  hero: {
    headline: string;
    subtext: string;
    cta: string;
    availability: string;
    showcaseTitle: string;
    showcaseNote: string;
    showcaseLink: string;
  };
  cases: {
    title: string;
    intro: string;
    demoLabel: string;
    codeLabel: string;
    archiveLabel: string;
    items: WorkCaseCopy[];
    archive: WorkArchiveLink[];
  };
  agencies: {
    title: string;
    intro: string;
    primaryTitle: string;
    primaryText: string;
    primaryPoints: string[];
    secondaryTitle: string;
    secondaryText: string;
    secondaryPoints: string[];
    formats: WorkFormatItem[];
  };
  process: {
    title: string;
    intro: string;
    steps: WorkStepItem[];
  };
  contact: {
    title: string;
    text: string;
    cta: string;
    checklistTitle: string;
    checklist: string[];
    githubLabel: string;
    labLabel: string;
  };
  footer: {
    author: string;
    rights: string;
  };
}

export const workContent: Record<Locale, WorkCopy> = {
  ru: {
    hero: {
      headline: "Сайты и веб-интерфейсы для студий и бизнеса",
      subtext:
        "Верстаю и собираю проекты на React, TypeScript и чистом CSS. Подключаюсь к командам агентств по White-Label или веду запуск целиком.",
      cta: "Написать в Telegram",
      availability: "Открыт к субподряду и новым задачам. Отвечаю в Telegram в течение часа.",
      showcaseTitle: "SIRIUS",
      showcaseNote: "Инициативный концепт, тёмная редакционная вёрстка",
      showcaseLink: "Открыть демо",
    },
    cases: {
      title: "Избранные проекты",
      intro:
        "Четыре показательные работы: от редакционного лендинга и AI-интерфейса до интерактивной веб-игры. В каждом проекте доступны живое демо или код.",
      demoLabel: "Живое демо",
      codeLabel: "Исходный код",
      archiveLabel: "Другие демо:",
      items: [
        {
          id: "sirius",
          title: "SIRIUS",
          meta: "Инициативный концепт, редакционный лендинг",
          summary:
            "Сложная тёмная сетка, выверенная типографика и чистая адаптивная вёрстка под десктоп и мобильные экраны без тяжёлых фреймворков.",
          stack: "HTML, CSS, TypeScript, адаптив 360px+",
        },
        {
          id: "laniakea",
          title: "Ланиакея",
          meta: "Авторский продукт, интерфейс AI-платформы",
          summary:
            "Продуктовый фронтенд с процедурной векторной графикой, переключением языков RU/EN и строгой контрастной дизайн-системой.",
          stack: "JavaScript, SVG, CSS-архитектура, RU/EN",
        },
        {
          id: "p3",
          title: "Fincross",
          meta: "Интерактивное веб-приложение",
          summary:
            "Игровая логика, таймер, проверка ответов и подсчёт очков в лёгком одностраничном интерфейсе с мгновенным откликом.",
          stack: "React, TypeScript, Vite",
        },
        {
          id: "p0",
          title: "Лак и Точка",
          meta: "Посадочная страница с анимацией",
          summary:
            "Коммерческий прототип с GSAP-переходами, структурированным прайс-листом и прямым сценарием записи с мобильных устройств.",
          stack: "React, Vite, GSAP",
        },
      ],
      archive: [
        { id: "mitta", title: "MITTA", note: "инициативный концепт" },
        { id: "smart-otdelka", title: "Смарт-Отделка", note: "калькулятор и лендинг" },
        { id: "p2", title: "IMGIFTED FEST", note: "сайт мероприятия" },
      ],
    },
    agencies: {
      title: "Для агентств и прямых клиентов",
      intro:
        "Работаю напрямую без прослоек-менеджеров: скидываете ссылку на Figma в Telegram и быстро получаете точную оценку сроков и стоимости.",
      primaryTitle: "Субподряд для веб-студий по White-Label и NDA",
      primaryText:
        "Подключаюсь как внешний фронтенд-разработчик в контуре вашей студии. Не выхожу на вашего клиента напрямую и не публикую закрытые проекты.",
      primaryPoints: [
        "Оценка макета в Figma и ТЗ за 15–30 минут в Telegram",
        "Чистый компонентный код в ваш GitHub или GitLab по вашему styleguide",
        "Pixel-perfect вёрстка и проверка адаптива на 360px, 390px и десктопе",
        "Готовность к натяжке на бэкенд, PHP или CMS без переписывания",
      ],
      secondaryTitle: "Стек и инженерная база",
      secondaryText:
        "Беру как точечные фронтенд-задачи, так и полную сборку сайта под ключ с деплоем и передачей исходников.",
      secondaryPoints: [
        "React 19, TypeScript, Vite, чистый HTML5 и современный CSS",
        "Плавные интерфейсные анимации на CSS и GSAP с учётом reduced-motion",
        "Интеграция форм, квизов, калькуляторов и Telegram-уведомлений",
        "Оптимизация скорости загрузки, мета-тегов и OpenGraph",
      ],
      formats: [
        {
          title: "Точечные доработки",
          description: "Исправление вёрстки, адаптива, багов интерфейса или добавление новых секций и форм.",
          deliverable: "Выход: чистый PR или архив с проверкой на мобильных",
        },
        {
          title: "Лендинг под запуск",
          description: "Вёрстка по готовому макету Figma или сборка посадочной страницы с нуля под рекламу.",
          deliverable: "Выход: быстрый сайт, деплой и все исходники",
        },
        {
          title: "Многостраничный сайт",
          description: "Корпоративный сайт, каталог или веб-инструмент со сложной сеткой и интерактивом.",
          deliverable: "Выход: структурированный код под ваш бэкенд или хостинг",
        },
      ],
    },
    process: {
      title: "Как проходит работа",
      intro: "Прозрачный цикл от ссылки на макет до готового кода в вашем репозитории.",
      steps: [
        {
          number: "1",
          title: "Разбор задачи",
          text: "Изучаю Figma, референсы или ТЗ. Сразу фиксирую объём, сроки и стоимость без скрытых доплат.",
        },
        {
          number: "2",
          title: "Сборка и адаптив",
          text: "Собираю интерфейс с чистой семантикой, аккуратной типографикой и проверкой всех брейкпоинтов.",
        },
        {
          number: "3",
          title: "Демо на стенде",
          text: "Присылаю живую тестовую ссылку. Быстро вносим правки до полного совпадения с макетом.",
        },
        {
          number: "4",
          title: "Передача и запуск",
          text: "Заливаю код в ваш Git или выкладываю на хостинг. Все права и исходники остаются у вас.",
        },
      ],
    },
    contact: {
      title: "Начать проект",
      text: "Напишите в Telegram с короткой вводной или ссылкой на Figma. Разберу задачу и предложу конкретный план и сроки.",
      cta: "Написать @krofn_dev в Telegram",
      checklistTitle: "Что удобно прислать сразу",
      checklist: [
        "Ссылку на макет в Figma, текущий сайт или короткое описание задачи",
        "Нужный стек или формат сдачи (React, HTML/CSS, Git-репозиторий)",
        "Желаемые сроки запуска или дедлайн студии",
      ],
      githubLabel: "GitHub",
      labLabel: "Архив экспериментов",
    },
    footer: {
      author: "Сергей Красковский",
      rights: "2026, KROFN",
    },
  },
  en: {
    hero: {
      headline: "Websites and interfaces for agencies and founders",
      subtext:
        "Production frontend in React, TypeScript, and modern CSS. Plugging into agency teams under White-Label or shipping standalone launches.",
      cta: "Message on Telegram",
      availability: "Available for agency subcontracting and new builds. Replies within an hour.",
      showcaseTitle: "SIRIUS",
      showcaseNote: "Initiative concept, dark editorial layout",
      showcaseLink: "Open live demo",
    },
    cases: {
      title: "Selected work",
      intro:
        "Four representative builds spanning editorial landing pages, an AI product interface, and interactive web apps. Each includes live proof or code.",
      demoLabel: "Live demo",
      codeLabel: "Source code",
      archiveLabel: "More demos:",
      items: [
        {
          id: "sirius",
          title: "SIRIUS",
          meta: "Initiative concept, editorial landing page",
          summary:
            "Dark editorial grid, disciplined typography, and responsive layout across desktop and mobile viewports without bloated runtime dependencies.",
          stack: "HTML, CSS, TypeScript, 360px+ responsive",
        },
        {
          id: "laniakea",
          title: "Laniakea",
          meta: "Original product, AI platform interface",
          summary:
            "Product frontend featuring procedural vector artwork, bilingual RU/EN architecture, and a high-contrast dark design system.",
          stack: "JavaScript, SVG, CSS architecture, RU/EN",
        },
        {
          id: "p3",
          title: "Fincross",
          meta: "Interactive web game",
          summary:
            "Interactive crossword app with answer validation, timer state, and scoring built as a fast single-page React and TypeScript interface.",
          stack: "React, TypeScript, Vite",
        },
        {
          id: "p0",
          title: "Lak and Point",
          meta: "Animated service landing page",
          summary:
            "Commercial landing prototype combining calibrated GSAP motion, structured pricing, and a frictionless mobile booking flow.",
          stack: "React, Vite, GSAP",
        },
      ],
      archive: [
        { id: "mitta", title: "MITTA", note: "initiative concept" },
        { id: "smart-otdelka", title: "Smart Finishing", note: "calculator landing" },
        { id: "p2", title: "IMGIFTED FEST", note: "event platform" },
      ],
    },
    agencies: {
      title: "For agencies and direct clients",
      intro:
        "Direct communication with the engineer writing your code. Send a Figma link on Telegram and get a clear timeline and quote fast.",
      primaryTitle: "White-Label and NDA subcontracting for studios",
      primaryText:
        "I join your production flow quietly as an external frontend engineer. No direct client contact and strict NDA compliance on studio projects.",
      primaryPoints: [
        "Fast Figma and spec estimates in 15 to 30 minutes via Telegram",
        "Clean component code delivered directly to your GitHub or GitLab",
        "Pixel-accurate layout tested at 360px, 390px, and desktop widths",
        "Ready for backend, PHP, or CMS integration without rework",
      ],
      secondaryTitle: "Stack and engineering scope",
      secondaryText:
        "Available for focused frontend tickets as well as complete website builds from Figma to deployment.",
      secondaryPoints: [
        "React 19, TypeScript, Vite, semantic HTML5, and modern CSS",
        "Calibrated CSS and GSAP motion respecting prefers-reduced-motion",
        "Forms, interactive calculators, quizzes, and Telegram lead routing",
        "Fast load performance, clean metadata, and OpenGraph previews",
      ],
      formats: [
        {
          title: "Targeted fixes and features",
          description: "Responsive layout repairs, UI polish, new landing sections, and form integrations.",
          deliverable: "Output: clean PR or ready-to-deploy files",
        },
        {
          title: "Campaign landing page",
          description: "Figma-to-code implementation or complete landing build tailored for paid traffic.",
          deliverable: "Output: fast live page plus full source code",
        },
        {
          title: "Multi-page site or web tool",
          description: "Company website, showcase, or interactive frontend tool with structured architecture.",
          deliverable: "Output: maintainable codebase ready for your stack",
        },
      ],
    },
    process: {
      title: "How the work goes",
      intro: "A straightforward four-step workflow from Figma link to repository handoff.",
      steps: [
        {
          number: "1",
          title: "Scope review",
          text: "Review Figma, references, or brief. Lock exact scope, timeline, and budget up front.",
        },
        {
          number: "2",
          title: "Build and responsive QA",
          text: "Implement semantic layout, crisp typography, and verify behavior across mobile and desktop.",
        },
        {
          number: "3",
          title: "Staging preview",
          text: "Share a live preview link for quick visual review and final polish.",
        },
        {
          number: "4",
          title: "Git handoff or deploy",
          text: "Deliver clean source code to your repository or deploy to hosting with full ownership.",
        },
      ],
    },
    contact: {
      title: "Start a project",
      text: "Send a short note or Figma link on Telegram. I will reply with a clear estimate and next steps.",
      cta: "Message @krofn_dev on Telegram",
      checklistTitle: "Helpful details to include",
      checklist: [
        "Link to Figma, current website, or short task summary",
        "Target stack or delivery format (React, HTML/CSS, Git repo)",
        "Desired launch window or agency deadline",
      ],
      githubLabel: "GitHub",
      labLabel: "Creative archive",
    },
    footer: {
      author: "Sergey Kraskovsky",
      rights: "2026, KROFN",
    },
  },
};

export function getWorkProject(id: WorkProjectId): WorkProjectItem | undefined {
  return workProjects.find((project) => project.id === id);
}
