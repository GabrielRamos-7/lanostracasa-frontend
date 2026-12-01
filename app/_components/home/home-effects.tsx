"use client";

import { useEffect } from "react";
import { useLenis } from "@/components/providers/lenis-provider";
import { initHero } from "./effects/hero";
import { initLoader } from "./effects/loader";
import { initMarquee } from "./effects/marquee";
import { initMenuScene } from "./effects/menu-scene";
import { initParallax } from "./effects/parallax";
import { initReveal } from "./effects/reveal";

/*
 * Brings the homepage's own parts to life: the loader sequence, the hero slider and the scroll effects of its
 * sections. The markup is rendered on the server; this component owns no UI, it only attaches to it and
 * removes everything again when the page unmounts. The header, the full-screen menu, the footer and the
 * smooth-scroll feel are shared with the other pages (see ChromeEffects).
 */
export default function HomeEffects() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const root = document.querySelector<HTMLElement>(".lnc-page");
    if (!root) return;

    const cleanups = [
      initLoader(root, lenis),
      initHero(root),
      initParallax(root),
      initMarquee(root),
      initReveal(root),
      initMenuScene(root),
    ];

    return () => {
      cleanups.reverse().forEach((cleanup) => cleanup());
    };
  }, [lenis]);

  return null;
}
