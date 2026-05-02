import { useEffect } from "react";

/**
 * Bootstraps IntersectionObserver to animate `.reveal-on-scroll` elements
 * when they enter the viewport. Adds `.visible` class to trigger CSS transition.
 */
export function useScrollReveal() {
  useEffect(() => {
    const elements =
      document.querySelectorAll<HTMLElement>(".reveal-on-scroll");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.style.animationDelay || "0s";
            // Respect the stagger delay from inline style
            const ms = Number.parseFloat(delay) * 1000;
            setTimeout(() => {
              el.classList.add("visible");
            }, ms);
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    for (const el of elements) observer.observe(el);

    return () => observer.disconnect();
  }, []);
}
