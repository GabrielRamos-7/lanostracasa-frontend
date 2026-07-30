"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Collapses its children when the page is scrolled down and reopens them on the
 * way up. Reads window.scrollY rather than hooking Lenis directly — Lenis moves
 * the real scroll position, so the native event stays accurate.
 */
export default function CollapsingBar({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    let previous = window.scrollY;

    const onScroll = () => {
      const current = window.scrollY;
      // Ignore sub-pixel jitter, and always stay open at the very top
      if (Math.abs(current - previous) < 4) return;
      setCollapsed(current > previous && current > 48);
      previous = current;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden={collapsed}
      className={`flex items-end overflow-hidden pb-1 transition-[height] duration-500 ease-out ${
        collapsed ? "h-0" : "h-10"
      }`}
    >
      {children}
    </div>
  );
}
