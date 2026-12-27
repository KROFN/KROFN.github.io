import { projects } from "./creativeContent";
import type { Locale, ProjectId, ProjectItem } from "../types/portfolio";

export const contacts = {
  telegram: "https://t.me/krofn_dev",
  telegramHandle: "@krofn_dev",
  github: "https://github.com/KROFN",
};

export type WorkProjectId =
  | ProjectId
  | "sirius"
  | "laniakea"
  | "mitta"
  | "smart-otdelka";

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
    demoUrl: "https://laniakea-api.pages.dev/",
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

type Translation = Record<Locale, string>;
interface Feature {
  id: WorkProjectId;
  title: Translation;
  description: Translation;
}

export const features: Feature[] = [
  {
    id: "sirius",
    title: { ru: "SIRIUS", en: "SIRIUS" },
    description: {
      ru: "Инициативный концепт для фотостудии в Торжке. Вынес цены за 30 и 60 минут и запись в WhatsApp на первый экран.",
      en: "Self-initiated concept for a photo studio in Torzhok. I put rates for 30 and 60 minutes and the WhatsApp booking link on the first screen.",
    },
  },
  {
    id: "p0",
    title: { ru: "Лак и Точка", en: "Lak & Tochka" },
    description: {
      ru: "Прототип сайта маникюрной студии. Собрал прайс по услугам и добавил запись с телефона. Переходы сделал на GSAP.",
      en: "A nail studio prototype. I grouped prices by service, built the mobile booking flow and animated transitions with GSAP.",
    },
  },
  {
    id: "p3",
    title: { ru: "Fincross", en: "Fincross" },
    description: {
      ru: "Финансовый кроссворд на React. Связал подсказки с клетками на поле, добавил таймер, проверку ответов и подсчёт очков.",
      en: "A finance crossword in React. I linked each clue to the grid and built the timer, answer checker and scoring system.",
    },
  },
  {
    id: "laniakea",
    title: { ru: "Ланиакея", en: "Laniakea" },
    description: {
      ru: "Мой проект для разработчиков. Собрал каталог ИИ-моделей и инструкции по подключению к API на русском и английском.",
      en: "My own project for developers. I built the AI model catalog and API setup guides in English and Russian.",
    },
  },
];

export const archive: { id: WorkProjectId; title: Translation }[] = [
  {
    id: "mitta",
    title: {
      ru: "MITTA · Инициативный концепт",
      en: "MITTA · Self-initiated concept",
    },
  },
  { id: "smart-otdelka", title: { ru: "Смарт-Отделка", en: "Smart Otdelka" } },
  { id: "p2", title: { ru: "IMGIFTED FEST", en: "IMGIFTED FEST" } },
];

export const workContent = {
  ru: {
    headline: "Фронтенд для агентств и бизнеса",
    pitch:
      "Верстаю по Figma, собираю интерфейсы на React. Могу подключиться к вашей команде под её брендом.",
    quote: "Оценить макет в Telegram",
    zoom: "Увеличить",
    close: "Закрыть",
    demo: "Открыть сайт",
    code: "Код",
    more: "Ещё демо",
    agency: "Работа с агентствами",
    terms: "White-label и NDA",
    privacy:
      "Общение с заказчиком остаётся за вами. Если нужен NDA, подпишу его до доступа к макетам. Без вашего согласия проект здесь не появится.",
    scope: "От правки до запуска",
    delivery:
      "Могу поправить мобильную вёрстку в вашем репозитории, собрать лендинг или взять на себя фронтенд сайта целиком.",
    process: "Как сдаю работу",
    handoff:
      "Сначала согласуем объём, стоимость и срок. Покажу сборку по тестовой ссылке, чтобы вы проверили её с телефона и компьютера. После правок отправлю pull request или разверну сайт на вашем хостинге.",
    contact: "Сколько стоит ваш проект?",
    brief:
      "Пришлите ссылку на Figma и дату запуска. Для быстрой оценки укажите, какие страницы нужны и что уже готово.",
    author: "Сергей Красковский",
    creative: "Творческий архив",
    up: "Наверх",
  },
  en: {
    headline: "Frontend for agencies and businesses",
    pitch:
      "I turn Figma designs into websites and build React interfaces. I can join your team under your brand.",
    quote: "Get a quote on Telegram",
    zoom: "Enlarge",
    close: "Close",
    demo: "Visit site",
    code: "Code",
    more: "More demos",
    agency: "Working with agencies",
    terms: "White-label and NDA",
    privacy:
      "You manage the client relationship. I can sign an NDA before seeing the designs. I only publish work here with your permission.",
    scope: "From fixes to launch",
    delivery:
      "I can fix a mobile layout in your repo, build a landing page or handle the frontend for an entire site.",
    process: "Review and handoff",
    handoff:
      "We agree on scope, cost and timing first. I send a preview link so you can test the build on your phone and desktop. After revisions, I open a pull request or deploy to your hosting.",
    contact: "Need a project estimate?",
    brief:
      "Send your Figma link and launch date. For a quick estimate, include the pages you need and what’s ready.",
    author: "Sergey Kraskovsky",
    creative: "Creative archive",
    up: "Back to top",
  },
};
export function getWorkProject(id: WorkProjectId): WorkProjectItem | undefined {
  return workProjects.find((project) => project.id === id);
}
