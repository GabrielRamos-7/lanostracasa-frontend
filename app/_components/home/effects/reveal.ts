import { type Cleanup } from "../../lnc/effects/utils";

/*
 * [data-lnc-reveal], the design system's .split-words: text is cut into its rendered lines, each line sits in
 * a mask and slides up 110% with a slight tilt, 48ms after the one before. The lines of a section play as one
 * cascade. Text is only hidden once it has been split, so nothing is lost without JavaScript.
 */
export function initReveal(root: HTMLElement): Cleanup {
  const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-lnc-reveal]"));
  if (!targets.length || !("IntersectionObserver" in window)) return () => {};

  let cancelled = false;
  let resizeTimer = 0;
  const observers: IntersectionObserver[] = [];

  function split(el: HTMLElement) {
    if (el.dataset.lncSplit) return;
    if (el.dataset.lncOrig === undefined) el.dataset.lncOrig = el.innerHTML; // kept so a resize can re-measure
    const preset = el.querySelectorAll(":scope > .lnc-line");
    let lines: string[] = [];
    if (preset.length) {
      preset.forEach((l) => lines.push((l.textContent ?? "").trim()));
    } else {
      const words = (el.textContent ?? "").trim().split(/\s+/);
      el.textContent = "";
      const spans = words.map((w, i) => {
        const s = document.createElement("span");
        s.textContent = w + (i < words.length - 1 ? " " : "");
        el.appendChild(s);
        return s;
      });
      let top: number | null = null;
      let cur: string[] = [];
      const grouped: string[][] = [];
      spans.forEach((s) => {
        // group words by the line they landed on
        if (top === null || Math.abs(s.offsetTop - top) > 2) {
          top = s.offsetTop;
          cur = [];
          grouped.push(cur);
        }
        cur.push(s.textContent ?? "");
      });
      lines = grouped.map((l) => l.join("").trim());
    }
    el.textContent = "";
    lines.forEach((text) => {
      const mask = document.createElement("span");
      mask.className = "lnc-mask";
      const inner = document.createElement("span");
      inner.textContent = text;
      mask.appendChild(inner);
      el.appendChild(mask);
    });
    el.dataset.lncSplit = "1";
    el.classList.add("lnc-split-ready");
  }

  const sectionOf = (el: HTMLElement): Element => el.closest("section") ?? document.body;

  // number the lines per section so each section reads as one cascade
  function numberLines() {
    const counts = new Map<Element, number>();
    targets.forEach((el) => {
      const sec = sectionOf(el);
      let n = counts.get(sec) ?? 0;
      el.querySelectorAll<HTMLElement>(".lnc-mask > span").forEach((s) => {
        s.style.setProperty("--i", String(n++));
      });
      counts.set(sec, n);
    });
  }

  function go() {
    if (cancelled) return;
    targets.forEach(split);
    numberLines();
    const groups = new Map<Element, HTMLElement[]>();
    targets.forEach((el) => {
      const sec = sectionOf(el);
      if (!groups.has(sec)) groups.set(sec, []);
      groups.get(sec)!.push(el);
    });
    groups.forEach((els, sec) => {
      const io = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            els.forEach((el) => el.classList.add("lnc-in"));
            obs.disconnect();
          });
        },
        { threshold: 0.25 },
      );
      io.observe(sec);
      observers.push(io);
    });
  }

  // split once the fonts are in, so the measured lines are the real ones
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go);

  // lines depend on the width: after a resize, put the text back and measure again (no replayed animation)
  let lastW = window.innerWidth;
  function resplit(force: boolean) {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(
      () => {
        if (cancelled) return;
        if (!force && window.innerWidth === lastW) return;
        lastW = window.innerWidth;
        targets.forEach((el) => {
          if (!el.dataset.lncSplit) return;
          const played = el.classList.contains("lnc-in");
          el.innerHTML = el.dataset.lncOrig ?? "";
          el.classList.remove("lnc-split-ready");
          delete el.dataset.lncSplit;
          split(el);
          if (played) el.classList.add("lnc-static");
        });
        numberLines();
      },
      force ? 0 : 200,
    );
  }
  const onResize = () => resplit(false);
  const onLoad = () => resplit(true);
  window.addEventListener("resize", onResize);
  // the first measure can happen before images and scrollbars settle the column width; measure again once loaded
  if (document.readyState === "complete") onLoad();
  else window.addEventListener("load", onLoad);

  return () => {
    cancelled = true;
    clearTimeout(resizeTimer);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("load", onLoad);
    observers.forEach((io) => io.disconnect());
    // put the text back exactly as it was rendered
    targets.forEach((el) => {
      if (el.dataset.lncOrig !== undefined) el.innerHTML = el.dataset.lncOrig;
      el.classList.remove("lnc-split-ready", "lnc-in", "lnc-static");
      delete el.dataset.lncSplit;
      delete el.dataset.lncOrig;
    });
  };
}
