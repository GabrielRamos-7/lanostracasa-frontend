import { createDisposer, dsRem, frameThrottle, type Cleanup } from "./utils";

/*
 * From the design system's footer: the blocks fade up and the name scales in once the footer is on screen, and
 * the photo (a ScrollTrigger scrub from "top bottom" to "80% bottom") starts at 1.5x and 15rem high, then
 * settles to 1x.
 */
export function initFooter(root: HTMLElement): Cleanup {
  const ft = root.querySelector<HTMLElement>(".lnc-ft");
  if (!ft) return () => {};
  const d = createDisposer();

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            ft.classList.add("lnc-in");
            obs.disconnect();
          }
        });
      },
      { threshold: 0.15 },
    );
    io.observe(ft);
    d.add(() => io.disconnect());
  } else {
    ft.classList.add("lnc-in");
  }

  const img = ft.querySelector<HTMLElement>(".lnc-ft-photo img");
  let throttled: ReturnType<typeof frameThrottle> | null = null;
  if (img) {
    const ease = (p: number) => 1 - Math.pow(1 - p, 2); // power1.out, GSAP's default
    const paint = () => {
      if (window.innerWidth <= 1025) {
        img.style.removeProperty("--s");
        img.style.removeProperty("--y");
        return;
      }
      const vh = window.innerHeight;
      const H = ft.offsetHeight;
      const top = ft.getBoundingClientRect().top;
      // 0 when the footer's top meets the screen's bottom, 1 at its 80% mark
      const p = Math.min(1, Math.max(0, (vh - top) / (0.8 * H)));
      const e = ease(p);
      img.style.setProperty("--s", (1.5 - 0.5 * e).toFixed(3));
      img.style.setProperty("--y", (-15 * dsRem() * (1 - e)).toFixed(1) + "px");
    };
    throttled = frameThrottle(paint);
    d.listen(window, "scroll", throttled.run, { passive: true });
    d.listen(window, "resize", throttled.run);
    paint();
  }

  // placeholder links (map, social profiles) have nowhere to go yet; keep them from jumping the page to the top
  ft.querySelectorAll<HTMLAnchorElement>('a[href="#"]').forEach((a) =>
    d.listen(a, "click", (e) => e.preventDefault()),
  );

  return () => {
    d.dispose();
    throttled?.cancel();
    ft.classList.remove("lnc-in");
    img?.style.removeProperty("--s");
    img?.style.removeProperty("--y");
  };
}
