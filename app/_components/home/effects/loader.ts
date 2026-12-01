import type Lenis from "lenis";
import type { Cleanup } from "../../lnc/effects/utils";

/*
 * Intro screen with a progress line. root[data-load] follows the design system's sequence:
 * first-loading -> first-leaving -> first-done (everything else in the CSS keys off it).
 * Short on purpose: the line runs for MIN ms and the page only waits for its fonts. The big photos keep
 * loading behind the loader, so they never hold the intro back. Scrolling is held still while it runs.
 */
export function initLoader(root: HTMLElement, lenis: Lenis): Cleanup {
  const bar = root.querySelector<HTMLElement>(".loading-progressbar span");
  const MIN = 500;
  const start = performance.now();
  let fontsReady = !(document.fonts && document.fonts.ready);
  let finished = false;
  let cancelled = false;
  let raf = 0;
  const timers: number[] = [];

  root.dataset.load = "first-loading";
  lenis.stop();
  window.scrollTo(0, 0);

  if (!fontsReady) {
    document.fonts.ready.then(() => {
      fontsReady = true;
    });
  }

  function leave() {
    if (finished || cancelled) return;
    finished = true;
    // the title moves into the bar (0.45s), then the screen slides up (0.7s)
    root.dataset.load = "first-leaving";
    timers.push(
      window.setTimeout(() => {
        root.dataset.load = "first-done";
        lenis.start();
      }, 1150),
    );
  }

  function frame(now: number) {
    if (cancelled) return;
    const t = Math.min(1, (now - start) / MIN);
    bar?.style.setProperty("--percentage", (1 - Math.pow(1 - t, 3)).toFixed(4)); // ease-out
    if (t >= 1 && fontsReady) {
      leave();
      return;
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  timers.push(window.setTimeout(leave, 2000)); // never trap a visitor behind the loader

  return () => {
    cancelled = true;
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    root.dataset.load = "first-loading";
    bar?.style.removeProperty("--percentage");
    lenis.start();
  };
}
