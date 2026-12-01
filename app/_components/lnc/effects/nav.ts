import type Lenis from "lenis";
import { createDisposer, dsRem, type Cleanup } from "./utils";

/*
 * Header behaviour, driven the way the design system drives it: root[data-scroll-direction] and
 * root.lnc-menu-active / lnc-menu-leave describe the bar and the full-screen menu.
 *
 *   mode "hero"  homepage: the bar is clear over the hero (direction "initial") and appears once the page
 *                scrolls, exactly as the design system computes it.
 *   mode "bar"   inner pages have no hero to sit over, so the green bar stays: "down" past 120px, else "up".
 *
 * Buttons carry data-scrollto ("0" is the top, anything else a section id on this page) or data-href
 * (another page, reached through the router so the visit stays a client-side navigation).
 */
export type NavMode = "hero" | "bar";

export function initNav(
  root: HTMLElement,
  lenis: Lenis,
  navigate: (href: string) => void,
  mode: NavMode,
): Cleanup {
  const header = root.querySelector<HTMLElement>("#lnc-header");
  const toggle = document.getElementById("lnc-bt-menu");
  if (!header || !toggle) return () => {};

  const d = createDisposer();
  const cl = root.classList;
  let leaveTimer = 0;

  /* menu: open adds lnc-menu-active; closing swaps it for lnc-menu-leave while the panel animates out (1.4s) */
  const isOpen = () => cl.contains("lnc-menu-active");
  const open = () => {
    cl.add("lnc-menu-active");
    toggle.setAttribute("aria-expanded", "true");
    lenis.stop();
  };
  const close = () => {
    if (!cl.contains("lnc-menu-active")) return;
    cl.remove("lnc-menu-active");
    cl.add("lnc-menu-leave");
    toggle.setAttribute("aria-expanded", "false");
    lenis.start();
    clearTimeout(leaveTimer);
    leaveTimer = window.setTimeout(() => cl.remove("lnc-menu-leave"), 1400);
  };

  d.listen(toggle, "click", () => (isOpen() ? close() : open()));
  d.listen(document, "keydown", (e) => {
    if ((e as KeyboardEvent).key === "Escape") close();
  });
  header.querySelectorAll("[data-menu-close]").forEach((el) => d.listen(el, "click", close));

  /* the bar covers the top of the page on inner pages, so sections land just below it */
  const sectionOffset = (id: string) => {
    // the footer starts with a blank band (the photo overlaps its panel); land on the panel instead
    if (id === "contato") return dsRem() * 30;
    return mode === "bar" ? -0.07 * window.innerWidth : 0;
  };

  header.querySelectorAll<HTMLElement>("[data-scrollto], [data-href]").forEach((el) => {
    d.listen(el, "click", (e) => {
      const href = el.dataset.href;
      if (href) {
        e.preventDefault();
        navigate(href);
        return;
      }
      const to = el.dataset.scrollto;
      const target = to === "0" ? 0 : to ? document.getElementById(to) : null;
      if (target === null) return;
      e.preventDefault();
      lenis.start();
      lenis.scrollTo(target, { offset: to ? sectionOffset(to) : 0 });
    });
  });

  /* menu photos: the blurred thumb shows until the full image is ready, then data-loaded fades it in */
  header.querySelectorAll<HTMLElement>(".lnc-imgs").forEach((box) => {
    const img = box.querySelector<HTMLImageElement>(".lnc-original");
    if (!img) return;
    const ready = () => {
      box.dataset.loaded = "true";
    };
    if (img.complete && img.naturalWidth) ready();
    else d.listen(img, "load", ready, { once: true });
  });

  /* scroll direction */
  let last = 0;
  let state = 0;
  const TOP = 4; // smooth scrolling can settle a pixel or two short of 0; treat that as the top so the bar always clears
  root.dataset.scrollDirection = mode === "hero" ? "initial" : "up";
  d.listen(
    window,
    "scroll",
    () => {
      const y = window.scrollY;
      if (mode === "bar") {
        root.dataset.scrollDirection = y > last && y > 120 ? "down" : "up";
        last = y;
        return;
      }
      // Lenis eases for a while, so the position only reaches the top at the very end. Its destination is
      // known from the start: once that is the top, the bar clears straight away instead of waiting.
      const heading = typeof lenis.targetScroll === "number" ? lenis.targetScroll : y;
      if (state !== 0 && (y <= TOP || heading <= TOP)) {
        root.dataset.scrollDirection = "initial";
        state = 0;
      } else if (state !== 1 && last > y && y > TOP && heading > TOP) {
        root.dataset.scrollDirection = "up";
        state = 1;
      } else if (state !== 2 && last < y && y > TOP && heading > TOP) {
        root.dataset.scrollDirection = "down";
        state = 2;
      }
      last = y;
    },
    { passive: true },
  );

  /* the menu entry for the section in view is marked active */
  const buttons = header.querySelectorAll<HTMLElement>(".lnc-menu--list [data-scrollto]");
  if ("IntersectionObserver" in window && buttons.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          buttons.forEach((b) => b.classList.toggle("lnc-active", b.dataset.scrollto === en.target.id));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    buttons.forEach((b) => {
      const id = b.dataset.scrollto;
      const section = id && id !== "0" ? document.getElementById(id) : null;
      if (section) io.observe(section);
    });
    d.add(() => io.disconnect());
  }

  return () => {
    d.dispose();
    clearTimeout(leaveTimer);
    cl.remove("lnc-menu-active", "lnc-menu-leave");
    toggle.setAttribute("aria-expanded", "false");
    delete root.dataset.scrollDirection;
    buttons.forEach((b) => b.classList.remove("lnc-active"));
  };
}
