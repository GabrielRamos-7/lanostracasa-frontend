import ChromeEffects from "./_components/lnc/chrome-effects";
import SiteFooter from "./_components/lnc/site-footer";
import SiteHeader, { type NavItem } from "./_components/lnc/site-header";
import ExceptionalMenu from "./_components/home/exceptional-menu";
import Hero from "./_components/home/hero";
import HomeEffects from "./_components/home/home-effects";
import Ingredients from "./_components/home/ingredients";
import MenuSection from "./_components/home/menu-section";
import Tradition from "./_components/home/tradition";
import "./_components/lnc/lnc.css";
import "./_components/home/home.css";

/* Each entry scrolls to a section of this page, except Reservas which leaves for its own page */
const NAV: NavItem[] = [
  { number: "I", label: "Início", scrollTo: "0" },
  { number: "II", label: "Tradição", scrollTo: "tradicao" },
  { number: "III", label: "Cardápio", scrollTo: "cardapio" },
  { number: "IV", label: "Ingredientes", scrollTo: "ingredientes" },
  { number: "V", label: "Menu Excepcional", scrollTo: "menu-excepcional" },
  { number: "VI", label: "Contato", scrollTo: "contato" },
  { number: "VII", label: "Reservas", href: "/reservas" },
];

/*
 * Without JavaScript the intro never runs, so show the hero text and drop the loading screen.
 * (The state attributes below are read by the CSS and kept up to date by ChromeEffects / HomeEffects.)
 */
const NO_JS = `.lnc-hero-title,.lnc-hero-cta{opacity:1!important;transform:none!important}#loader{display:none}html:has(.lnc-page),html:has(.lnc-page) body{overflow:auto!important}`;

export default function Home() {
  return (
    <div
      className="lnc-page"
      data-load="first-loading"
      data-scroll-direction="initial"
    >
      <div id="loader" aria-hidden="true">
        <div className="loader-inner">
          <p className="loader-title">La Nostra Casa</p>
          <div className="loading-progressbar">
            <span />
          </div>
        </div>
      </div>
      <noscript>
        <style>{NO_JS}</style>
      </noscript>

      <SiteHeader items={NAV} isHome />

      <main className="mx-2 mt-30 mb-8 bg-marfim md:mx-3 md:mb-12">
        <Hero />
        <Tradition />
        <MenuSection />
        <Ingredients />
        <ExceptionalMenu />
        <SiteFooter />
      </main>

      <ChromeEffects mode="hero" />
      <HomeEffects />
    </div>
  );
}
