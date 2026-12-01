/*
 * Shared helpers for the homepage effects. Every effect is an `init(...)` function that returns its own
 * cleanup, so React can run it twice in development and tear it down when the page unmounts.
 */

export type Cleanup = () => void;

/** The design system sizes in a rem that follows the viewport; parallax distances are given in it. */
export function dsRem(): number {
  const w = window.innerWidth;
  if (w <= 767.98) return w * 0.02564105;
  if (w <= 1025) return w * 0.01302086;
  return w * 0.005208333333;
}

/** Runs `fn` at most once per animation frame. */
export function frameThrottle(fn: () => void): { run: () => void; cancel: () => void } {
  let ticking = false;
  let raf = 0;
  return {
    run() {
      if (ticking) return;
      ticking = true;
      raf = requestAnimationFrame(() => {
        ticking = false;
        fn();
      });
    },
    cancel() {
      cancelAnimationFrame(raf);
      ticking = false;
    },
  };
}

/** Tracks listeners and observers so one call undoes all of them. */
export function createDisposer() {
  const tasks: Cleanup[] = [];
  return {
    add(task: Cleanup) {
      tasks.push(task);
    },
    listen<T extends EventTarget>(
      target: T,
      type: string,
      handler: EventListenerOrEventListenerObject,
      options?: AddEventListenerOptions | boolean,
    ) {
      target.addEventListener(type, handler, options);
      tasks.push(() => target.removeEventListener(type, handler, options));
    },
    dispose() {
      while (tasks.length) tasks.pop()?.();
    },
  };
}
