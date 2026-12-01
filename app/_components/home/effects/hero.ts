import { createDisposer, type Cleanup } from "../../lnc/effects/utils";

/*
 * The design system's intro slider: cross-fade, ~5s per slide with a progress line, parallax on scroll.
 * It starts once the loader is leaving, like the design system (its slider waits for the intro).
 */
export function initHero(root: HTMLElement): Cleanup {
  const hero = document.getElementById("lnc-hero");
  if (!hero) return () => {};
  const slides = Array.from(hero.querySelectorAll<HTMLElement>(".lnc-slide"));
  const progress = hero.querySelector<HTMLElement>(".lnc-progress");
  if (!progress || !slides.length) return () => {};

  const d = createDisposer();
  const SHOW = 5000; // fill time of the line
  const LEAVE = 1600; // then the 1.65s cross-fade
  let current = slides.findIndex((s) => s.classList.contains("is-active"));
  if (current < 0) current = 0;
  let timer = 0;
  let started = false;

  function startProgress() {
    progress!.classList.remove("leave", "start");
    void progress!.offsetWidth; // restart the animation
    progress!.classList.add("start");
  }

  function show(i: number) {
    slides[current].classList.remove("is-active");
    current = (i + slides.length) % slides.length;
    slides[current].classList.add("is-active");
  }

  function cycle() {
    show(current + 1);
    progress!.classList.remove("start");
    progress!.classList.add("leave"); // the line drains while the photos cross-fade
    timer = window.setTimeout(() => {
      startProgress();
      timer = window.setTimeout(cycle, SHOW);
    }, LEAVE);
  }

  function begin() {
    if (started) return;
    started = true;
    startProgress();
    if (slides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = window.setTimeout(cycle, SHOW);
    }
  }

  const phase = () => root.dataset.load;
  if (phase() === "first-leaving" || phase() === "first-done") {
    begin();
  } else {
    const seen = new MutationObserver(() => {
      if (phase() === "first-leaving" || phase() === "first-done") {
        seen.disconnect();
        begin();
      }
    });
    seen.observe(root, { attributes: true, attributeFilter: ["data-load"] });
    d.add(() => seen.disconnect());
  }

  // parallax: the photo drifts down slower than the page, the title block rises a little faster
  let ticking = false;
  let raf = 0;
  function paint() {
    ticking = false;
    const y = Math.max(0, window.scrollY);
    if (y > hero!.offsetHeight * 1.2) return;
    hero!.style.setProperty("--bg-py", (y * 0.22).toFixed(1) + "px");
    hero!.style.setProperty("--title-py", (-y * 0.18).toFixed(1) + "px");
  }
  d.listen(
    window,
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(paint);
      }
    },
    { passive: true },
  );

  // pause while the tab is hidden so the slides do not pile up
  d.listen(document, "visibilitychange", () => {
    if (!started || slides.length < 2) return;
    clearTimeout(timer);
    if (!document.hidden) {
      startProgress();
      timer = window.setTimeout(cycle, SHOW);
    }
  });

  return () => {
    d.dispose();
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    progress.classList.remove("start", "leave");
    hero.style.removeProperty("--bg-py");
    hero.style.removeProperty("--title-py");
    slides.forEach((s, i) => s.classList.toggle("is-active", i === 0));
  };
}
