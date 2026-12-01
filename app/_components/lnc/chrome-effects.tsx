"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLenis } from "@/components/providers/lenis-provider";
import { initFooter } from "./effects/footer";
import { configureLenis } from "./effects/lenis-config";
import { initNav, type NavMode } from "./effects/nav";

/*
 * Behaviour shared by every page that wears the header and footer: the smooth-scroll feel, the header and
 * full-screen menu, and the footer reveal. It owns no UI; it attaches to the .lnc-page wrapper and removes
 * everything again when the page unmounts. Smooth scrolling comes from the site-wide Lenis instance
 * (LenisProvider in the root layout).
 */
export default function ChromeEffects({ mode }: { mode: NavMode }) {
  const lenis = useLenis();
  const router = useRouter();

  useEffect(() => {
    if (!lenis) return;
    const root = document.querySelector<HTMLElement>(".lnc-page");
    if (!root) return;

    const cleanups = [
      configureLenis(lenis),
      initNav(root, lenis, (href) => router.push(href), mode),
      initFooter(root),
    ];

    return () => {
      cleanups.reverse().forEach((cleanup) => cleanup());
    };
  }, [lenis, router, mode]);

  return null;
}
