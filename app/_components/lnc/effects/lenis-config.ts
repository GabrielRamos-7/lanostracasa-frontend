import type Lenis from "lenis";
import type { Cleanup } from "./utils";

/*
 * Smooth scroll modelled on the design system (GSAP ScrollSmoother, smooth 1.8, power3.out): the page glides
 * to catch up with the wheel and every new tick re-aims the glide from where it is now. The full 1.8s power3
 * curve leaves a long, slow tail that reads as "floaty" once the wheel stops, so this keeps the same start and
 * shortens the landing: 1.2s on a power2.out curve. Touch scrolling stays native, as does desktop Safari.
 *
 * The Lenis instance is shared with the rest of the site (LenisProvider in the root layout), so the options
 * are applied for as long as the homepage is mounted and put back afterwards.
 */
export function configureLenis(lenis: Lenis): Cleanup {
  const previous = {
    duration: lenis.options.duration,
    easing: lenis.options.easing,
    smoothWheel: lenis.options.smoothWheel,
    wheelMultiplier: lenis.options.wheelMultiplier,
    touchMultiplier: lenis.options.touchMultiplier,
  };

  const isSafariDesktop =
    /^((?!chrome|android).)*safari/i.test(navigator.userAgent) &&
    !("ontouchstart" in window);

  lenis.options.duration = 1.2;
  lenis.options.easing = (t: number) => 1 - Math.pow(1 - t, 3); // power2.out
  lenis.options.smoothWheel = !isSafariDesktop;
  lenis.options.wheelMultiplier = 0.6; // each wheel tick travels 60% as far, so the page moves slower
  lenis.options.touchMultiplier = 1;

  return () => {
    lenis.options.duration = previous.duration;
    lenis.options.easing = previous.easing;
    lenis.options.smoothWheel = previous.smoothWheel;
    lenis.options.wheelMultiplier = previous.wheelMultiplier;
    lenis.options.touchMultiplier = previous.touchMultiplier;
  };
}
