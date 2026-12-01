import { createDisposer, type Cleanup } from "../../lnc/effects/utils";

/*
 * As the design system's .marquee-trigger: the word is repeated to fill 1.5 screens and slides 1px a frame,
 * reversing when the page scrolls up; it slows to half speed under the pointer and rests when off screen.
 */
export function initMarquee(root: HTMLElement): Cleanup {
  const triggers = Array.from(root.querySelectorAll<HTMLElement>(".lnc-marquee-trigger"));
  const disposers = triggers.map((trigger) => initOne(trigger));
  return () => disposers.forEach((dispose) => dispose());
}

function initOne(trigger: HTMLElement): Cleanup {
  const track = trigger.querySelector<HTMLElement>(".lnc-marquee");
  const item = track?.querySelector<HTMLElement>(".lnc-marquee-item");
  if (!track || !item) return () => {};

  const d = createDisposer();
  let cancelled = false;

  function fill(): number {
    const w = item!.getBoundingClientRect().width;
    if (!w) return 0;
    const need = Math.ceil((window.innerWidth * 1.5) / w);
    while (track!.children.length < need + 1) track!.appendChild(item!.cloneNode(true));
    return w;
  }

  let width = fill();
  const base = parseFloat(track.dataset.marqueeSpeed || "2");
  let speed = base;
  let target = base;
  let x = 0;
  let dir = 1;
  let lastY = window.scrollY;
  let raf = 0;

  d.listen(
    window,
    "scroll",
    () => {
      dir = window.scrollY < lastY ? -1 : 1;
      lastY = window.scrollY;
    },
    { passive: true },
  );

  function frame() {
    speed += (target - speed) * 0.15; // eased change of speed, like the design system's 0.3s tween
    x -= speed * dir;
    if (x <= -width) x = 0;
    if (dir === -1 && x >= 0) x = -width;
    track!.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    raf = requestAnimationFrame(frame);
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        cancelAnimationFrame(raf);
        if (en.isIntersecting && !cancelled) raf = requestAnimationFrame(frame);
      });
    },
    { threshold: 0.1 },
  );
  io.observe(trigger);
  d.add(() => io.disconnect());

  d.listen(track, "mouseenter", () => {
    target = 0.5;
  });
  d.listen(track, "mouseleave", () => {
    target = base;
  });
  d.listen(window, "resize", () => {
    width = fill() || width;
  });
  // the word is measured again once the fonts are in, so the loop length is the real one
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!cancelled) width = fill() || width;
    });
  }

  return () => {
    cancelled = true;
    d.dispose();
    cancelAnimationFrame(raf);
    while (track.children.length > 1) track.lastElementChild?.remove();
    track.style.removeProperty("transform");
  };
}
