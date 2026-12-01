import { createDisposer, dsRem, frameThrottle, type Cleanup } from "../../lnc/effects/utils";

/*
 * [data-lnc-parallax], as the design system's [data-parallax]: from the moment the element enters at the
 * bottom of the screen until it leaves at the top, it moves by data-translate-y (in design-system rem) on a
 * circInOut curve. Desktop only, like the design system (it skips this below 768px).
 */
function circInOut(p: number): number {
  return p < 0.5
    ? (1 - Math.sqrt(1 - Math.pow(2 * p, 2))) / 2
    : (Math.sqrt(1 - Math.pow(-2 * p + 2, 2)) + 1) / 2;
}

export function initParallax(root: HTMLElement): Cleanup {
  const els = Array.from(root.querySelectorAll<HTMLElement>("[data-lnc-parallax]"));
  if (!els.length) return () => {};
  const d = createDisposer();

  const paint = () => {
    const vh = window.innerHeight;
    const rem = dsRem();
    const off = window.innerWidth < 768;
    els.forEach((el) => {
      // cards only move on desktop, where they sit in a row; the strip on tablets stays put
      if (off || (el.classList.contains("lnc-hs-item") && window.innerWidth <= 1025)) {
        el.style.removeProperty("--ty");
        return;
      }
      // measured on the section, so the element's own movement never feeds back into its progress
      const box = (el.closest("section") ?? el).getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - box.top) / (vh + box.height)));
      const dist = parseFloat(el.dataset.translateY || "0");
      el.style.setProperty("--ty", (circInOut(p) * dist * rem).toFixed(1) + "px");
    });
  };
  const throttled = frameThrottle(paint);

  d.listen(window, "scroll", throttled.run, { passive: true });
  d.listen(window, "resize", throttled.run);
  paint();

  return () => {
    d.dispose();
    throttled.cancel();
    els.forEach((el) => el.style.removeProperty("--ty"));
  };
}
