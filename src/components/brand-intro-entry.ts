export const introReadyEvent = "dag-intro-ready";

// Runs during HTML parsing so the landing page can stay covered until GSAP takes over.
export const brandIntroEntry = `(() => {
  if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
    if (location.pathname !== "/") {
      location.replace("/");
      return;
    }

    const restoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    const showHero = () => scrollTo(0, 0);
    showHero();
    addEventListener("DOMContentLoaded", showHero, { once: true });
    addEventListener("pageshow", () => {
      requestAnimationFrame(() => {
        showHero();
        history.scrollRestoration = restoration;
      });
    }, { once: true });
  }

  const isHomepage = location.pathname === "/" && (!location.hash || location.hash === "#top" || location.hash === "#main-content");
  if (!isHomepage || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

  const root = document.documentElement;
  const listeners = new AbortController();
  const options = { signal: listeners.signal, passive: true };
  const release = () => {
    clearTimeout(timeout);
    listeners.abort();
    delete root.dataset.dagEntry;
  };
  root.dataset.dagEntry = "pending";
  const timeout = setTimeout(release, 1400);
  addEventListener(${JSON.stringify(introReadyEvent)}, release, options);
  addEventListener("pointerdown", release, options);
  addEventListener("wheel", release, options);
  addEventListener("focusin", release, options);
  addEventListener("keydown", (event) => { if (event.key === "Escape") release(); }, options);
})();`;
