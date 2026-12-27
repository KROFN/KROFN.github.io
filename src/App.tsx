import { useEffect, useMemo, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import SiteNav from "./components/shared/SiteNav";
import { LangProvider, useLang } from "./context/LangContext";
import { useEnvironmentFlags } from "./hooks/useEnvironmentFlags";
import CreativeSite from "./sites/creative/CreativeSite";
import WorkSite from "./sites/work/WorkSite";

gsap.registerPlugin(ScrollTrigger);

type RouteKey = "work" | "creative" | "unknown";

function getRoute(pathname: string): RouteKey {
  const normalized = pathname.replace(/\/+$/, "") || "/";

  if (normalized === "/" || normalized === "/work") {
    return "work";
  }

  if (normalized === "/creative") {
    return "creative";
  }

  return "unknown";
}

function usePathname() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);

    window.addEventListener("popstate", handlePopState);
    window.addEventListener("portfolio:navigate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("portfolio:navigate", handlePopState);
    };
  }, []);

  return pathname;
}

function useInternalNavigation() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");

      if (!anchor) {
        return;
      }

      const url = new URL(anchor.href);
      const isInternal =
        url.origin === window.location.origin &&
        ["/", "/creative", "/work"].includes(url.pathname);

      if (
        !isInternal ||
        anchor.target ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      if (url.pathname === window.location.pathname && url.hash) {
        return;
      }

      event.preventDefault();

      if (url.pathname !== window.location.pathname) {
        window.history.pushState({}, "", url.pathname);
        window.dispatchEvent(new Event("portfolio:navigate"));
      }
    };

    document.addEventListener("click", handleClick);

    return () => document.removeEventListener("click", handleClick);
  }, []);
}

function NotFoundSite() {
  const { lang } = useLang();
  const copy =
    lang === "ru"
      ? {
          title: "Страница не найдена",
          text: "Вернитесь на главную страницу портфолио KROFN.",
          cta: "На главную",
        }
      : {
          title: "Page not found",
          text: "Return to the main KROFN portfolio page.",
          cta: "Back to home",
        };

  return (
    <main className="not-found work-container">
      <h1>{copy.title}</h1>
      <p>{copy.text}</p>
      <a href="/" className="btn-primary">
        {copy.cta}
      </a>
    </main>
  );
}

function renderRoute(route: RouteKey): ReactNode {
  if (route === "creative") {
    return <CreativeSite />;
  }

  if (route === "unknown") {
    return <NotFoundSite />;
  }

  return <WorkSite />;
}

function PortfolioShell() {
  const pathname = usePathname();
  const route = useMemo(() => getRoute(pathname), [pathname]);
  const { reducedMotion } = useEnvironmentFlags();

  useInternalNavigation();

  useEffect(() => {
    document.body.dataset.route = route;
    document.body.classList.remove("has-custom-cursor");

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);

      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: "instant" });
          ScrollTrigger.refresh();
        }, 60);

        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    window.setTimeout(() => ScrollTrigger.refresh(), 60);
  }, [route]);

  useEffect(() => {
    if (reducedMotion || route !== "creative") {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
      touchMultiplier: 1,
    });

    let rafId = 0;

    const frame = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(frame);
    };

    lenis.on("scroll", ScrollTrigger.update);
    rafId = window.requestAnimationFrame(frame);
    window.setTimeout(() => ScrollTrigger.refresh(), 80);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [route, reducedMotion]);

  return (
    <>
      <SiteNav active={route} />
      <div className={`page page-${route} page-ready`}>
        {renderRoute(route)}
      </div>
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <PortfolioShell />
    </LangProvider>
  );
}
