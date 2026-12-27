import { useLayoutEffect, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Lenis from "lenis";
import { useEnvironmentFlags } from "../../hooks/useEnvironmentFlags";
import { useLang } from "../../context/LangContext";

const ease = "cubic-bezier(.2,.8,.2,1)";

export default function WorkMotion() {
  const { lang } = useLang();
  const { canHover, reducedMotion } = useEnvironmentFlags();
  const [phase, setPhase] = useState<
    "waiting" | "visible" | "leaving" | "ready"
  >(() => (location.hash || reducedMotion ? "ready" : "waiting"));
  const [percent, setPercent] = useState(0);
  const ready = phase === "ready";

  useLayoutEffect(() => {
    if (ready) return;
    if (reducedMotion) {
      setPhase("ready");
      return;
    }
    let finished = false;
    let visible = false;
    const show = window.setTimeout(() => {
      visible = true;
      setPhase("visible");
    }, 170);
    let hide: number | undefined;
    function finish() {
      if (finished) return;
      finished = true;
      clearTimeout(show);
      clearTimeout(limit);
      if (!visible) {
        setPhase("ready");
        return;
      }
      setPhase("leaving");
      hide = window.setTimeout(() => setPhase("ready"), 200);
    }
    const root = document.getElementById("root");
    if (root) root.inert = true;
    const limit = window.setTimeout(finish, 2600);
    // Each distinct preview and the text font count once, including failed requests.
    const tasks: Promise<unknown>[] = Array.from(
      document.querySelectorAll<HTMLImageElement>(".work-page .print img"),
      (image) => image.decode(),
    );
    tasks.push(document.fonts.load("600 18px Manrope", "KROFN Фронтенд"));
    let count = 0;
    function settled() {
      if (finished) return;
      setPercent(Math.round((++count * 100) / tasks.length));
      if (count === tasks.length) finish();
    }
    tasks.forEach((task) => task.then(settled, settled));
    return () => {
      if (root) root.inert = false;
      finished = true;
      clearTimeout(show);
      clearTimeout(limit);
      clearTimeout(hide);
    };
  }, [ready, reducedMotion]);

  useEffect(() => {
    if (!ready || reducedMotion || !canHover) return;
    const scroll = new Lenis({
      autoRaf: true,
      lerp: 0.18,
      virtualScroll: () => !document.querySelector("dialog[open]"),
    });
    return () => scroll.destroy();
  }, [ready, canHover, reducedMotion]);

  const reveal = ready || phase === "leaving";
  useLayoutEffect(() => {
    if (!reveal || reducedMotion || !("IntersectionObserver" in window)) return;
    const animations = new Set<Animation>();
    function enter(el: Element) {
      if (
        (location.hash && window.scrollY === 0) ||
        el.matches(":focus-within")
      )
        return;
      const logo = el.matches(".mast svg");
      const animation = el.animate(
        [
          {
            opacity: 0,
            transform: "translateY(16px)",
            ...(logo ? { clipPath: "inset(0 0 70% 0)" } : {}),
          },
          {
            opacity: 1,
            transform: "translateY(0)",
            ...(logo ? { clipPath: "inset(0)" } : {}),
          },
        ],
        {
          duration: logo ? 620 : 480,
          delay: el.matches(".mast > div, article:nth-child(even)") ? 65 : 0,
          easing: ease,
          fill: "backwards",
        },
      );
      animations.add(animation);
      animation.onfinish = () => animations.delete(animation);
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        enter(entry.target);
      }
    });
    document
      .querySelectorAll(
        ".work-page :is(.mast > *, #cases article, .more, #agencies h2, #agencies dl > div, #contact > div, .handle)",
      )
      .forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < innerHeight && rect.bottom > 0) enter(el);
        else observer.observe(el);
      });
    return () => {
      observer.disconnect();
      animations.forEach((a) => a.cancel());
    };
  }, [reveal, reducedMotion]);

  if (ready) return null;
  return createPortal(
    <div className="work-load" data-phase={phase}>
      <div
        role="progressbar"
        aria-label={lang === "ru" ? "Загрузка портфолио" : "Loading portfolio"}
        aria-valuenow={percent}
      >
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="48" />
          <circle
            cx="50"
            cy="50"
            r="48"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={100 - percent}
          />
        </svg>
        {percent}%
      </div>
    </div>,
    document.body,
  );
}
