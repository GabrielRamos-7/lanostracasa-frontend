import type { CSSProperties, ReactNode } from "react";
import ChromeEffects from "./chrome-effects";
import SiteFooter from "./site-footer";
import SiteHeader, { type NavItem } from "./site-header";
import "./lnc.css";

/*
 * Frame for the inner pages (menu, reservations): the fixed header with its full-screen menu, the page
 * itself, and the footer. The homepage assembles the same pieces itself because it adds an intro loader
 * and a hero. The state attributes are read by lnc.css and kept up to date by ChromeEffects.
 */
export const INNER_NAV: NavItem[] = [
  { number: "I", label: "Início", href: "/" },
  { number: "II", label: "Cardápio", href: "/menu" },
  { number: "III", label: "Contato", scrollTo: "contato" },
  { number: "IV", label: "Reservas", href: "/reservas" },
];

export default function LncPage({
  children,
  nav = INNER_NAV,
  className,
  style,
}: {
  children: ReactNode;
  nav?: NavItem[];
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={className ? `lnc-page ${className}` : "lnc-page"}
      style={style}
      data-load="first-done"
      data-scroll-direction="up"
    >
      <SiteHeader items={nav} />
      {children}
      <SiteFooter />
      <ChromeEffects mode="bar" />
    </div>
  );
}
