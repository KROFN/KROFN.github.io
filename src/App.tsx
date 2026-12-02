import { lazy, Suspense, useEffect, useState } from "react";
import ManualSite from "./sites/manual/ManualSite";
import type { LegacyRoute } from "./LegacyPortfolio";

const LegacyPortfolio = lazy(() => import("./LegacyPortfolio"));
type RouteKey = "manual" | LegacyRoute;

function getRoute(pathname: string): RouteKey {
  const normalized = pathname.replace(/\/+$/, "") || "/";

  if (normalized === "/") {
    return "manual";
  }

  if (normalized === "/creative") {
    return "creative";
  }

  if (normalized === "/work") {
    return "work";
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
        event.defaultPrevented ||
        event.button !== 0 ||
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
        window.history.pushState({}, "", url.pathname + url.search + url.hash);
        window.dispatchEvent(new Event("portfolio:navigate"));
      }
    };

    document.addEventListener("click", handleClick);

    return () => document.removeEventListener("click", handleClick);
  }, []);
}


export default function App() {
  const route = getRoute(usePathname());
  useInternalNavigation();
  return route === "manual" ? <ManualSite /> : <Suspense fallback={null}><LegacyPortfolio route={route} /></Suspense>;
}
