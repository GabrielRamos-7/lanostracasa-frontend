import { createDisposer, frameThrottle, type Cleanup } from "../../lnc/effects/utils";

/*
 * "Menu Excepcional" scroll scene. The design system pins the stage for the section's whole height and
 * scrubs one timeline over it (ScrollTrigger: start "45% bottom", end "bottom bottom"): four photo cards
 * slide out to the right (x 100/200/300/400% -> 14/27/40/53%), the dark menu card comes in from x 290% to 0,
 * and its content fades up. Here the pin is CSS position: sticky and the timeline is driven by the section's
 * scroll progress, with GSAP's default power1.out on each move. Below 1025px it is a simple staggered reveal.
 */
const CARDS: Array<[index: number, from: number, to: number]> = [
  [1, 100, 14],
  [2, 200, 27],
  [3, 300, 40],
  [4, 400, 53],
];

export function initMenuScene(root: HTMLElement): Cleanup {
  const parent = root.querySelector<HTMLElement>(".lnc-me-parent");
  const items = parent ? Array.from(parent.querySelectorAll<HTMLElement>(".lnc-gitem")) : [];
  const carta = parent?.querySelector<HTMLElement>(".lnc-carta");
  const inner = parent?.querySelector<HTMLElement>(".lnc-carta-inner");
  const gallery = parent?.querySelector<HTMLElement>(".lnc-gallery");
  if (!parent || !carta || !inner || !gallery) return () => {};

  const d = createDisposer();
  const desktop = () => window.innerWidth > 1025;
  const ease = (p: number) => 1 - Math.pow(1 - p, 2); // power1.out

  function paint() {
    if (!desktop()) {
      items.forEach((el) => el.style.removeProperty("--x"));
      carta!.style.removeProperty("--x");
      inner!.style.removeProperty("--a");
      return;
    }
    const vh = window.innerHeight;
    const H = parent!.offsetHeight;
    const top = parent!.getBoundingClientRect().top;
    const t0 = vh - 0.45 * H; // parent top when the timeline starts
    const t1 = vh - H; // ... and when it ends
    const p = Math.min(1, Math.max(0, (t0 - top) / (t0 - t1)));
    const e = ease(p);
    CARDS.forEach(([i, from, to]) => {
      items[i]?.style.setProperty("--x", (from + (to - from) * e).toFixed(2) + "%");
    });
    carta!.style.setProperty("--x", (290 - 290 * e).toFixed(2) + "%");
    inner!.style.setProperty("--a", e.toFixed(3));
  }

  const throttled = frameThrottle(paint);
  d.listen(window, "scroll", throttled.run, { passive: true });
  d.listen(window, "resize", throttled.run);
  paint();

  // tablets and phones: cards rise in one after another when the stack comes into view
  const stack = [gallery, carta];
  if ("IntersectionObserver" in window) {
    stack.forEach((el) => {
      const io = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              el.classList.add("lnc-in");
              obs.disconnect();
            }
          });
        },
        { threshold: 0.2 },
      );
      io.observe(el);
      d.add(() => io.disconnect());
    });
  } else {
    stack.forEach((el) => el.classList.add("lnc-in"));
  }

  return () => {
    d.dispose();
    throttled.cancel();
    stack.forEach((el) => el.classList.remove("lnc-in"));
    items.forEach((el) => el.style.removeProperty("--x"));
    carta.style.removeProperty("--x");
    inner.style.removeProperty("--a");
  };
}
