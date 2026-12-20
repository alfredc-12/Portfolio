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
  const liftCover = () => {
    if (root.dataset.dagEntry === "pending") root.dataset.dagEntry = "ready";
  };
  const stopWatching = () => {
    clearTimeout(timeout);
    listeners.abort();
  };
  const claim = () => {
    stopWatching();
    root.dataset.dagEntry = "playing";
  };
  const skip = (event) => {
    if (!event.isTrusted) return;
    stopWatching();
    delete root.dataset.dagEntry;
  };
  root.dataset.dagEntry = "pending";
  // The cover can expire while the animation remains eligible to play.
  let timeout = setTimeout(liftCover, 6000);
  const afterLoad = () => {
    clearTimeout(timeout);
    timeout = setTimeout(liftCover, 1800);
  };
  if (document.readyState === "complete") afterLoad();
  else addEventListener("load", afterLoad, { ...options, once: true });
  addEventListener(${JSON.stringify(introReadyEvent)}, claim, options);
  addEventListener("pointerdown", skip, options);
  addEventListener("wheel", skip, options);
  addEventListener("keydown", (event) => {
    if (event.key === "Escape" || event.key === "Tab") skip(event);
  }, options);
})();`;
