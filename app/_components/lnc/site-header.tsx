import Image from "next/image";
import Link from "next/link";

/*
 * Header and full-screen menu, shared by every page. Markup follows the design system's header; behaviour
 * (open/close, scroll direction, scroll-to) lives in effects/nav.ts and is driven through classes and data
 * attributes on the .lnc-page wrapper (lnc-menu-active / lnc-menu-leave, data-scroll-direction).
 *
 * Each menu entry either scrolls to a section of the current page (scrollTo: "0" is the top, otherwise an
 * id) or goes to another page (href).
 */
export type NavItem = {
  number: string;
  label: string;
  scrollTo?: string;
  href?: string;
};

function LanguageSwitch() {
  return (
    <div className="lnc-lang lnc-dropdown lnc-nav-item">
      <a
        className="lnc-dropdown-toggle"
        data-toggle="dropdown"
        role="button"
        aria-haspopup="true"
        aria-expanded="false"
      >
        pt
      </a>
    </div>
  );
}

/* Photo that shows a blurred copy until the full image is ready (effects/nav.ts flips data-loaded) */
function MenuPhoto({ src, sizes }: { src: string; sizes: string }) {
  return (
    <div className="lnc-imgs lnc-media">
      <Image className="lnc-original" src={src} alt="" fill sizes={sizes} />
      <Image
        className="lnc-thumb lnc-pointer-events-none"
        src={src}
        alt=""
        fill
        sizes="64px"
      />
    </div>
  );
}

export default function SiteHeader({
  items,
  isHome = false,
}: {
  items: NavItem[];
  /** On the homepage the wordmark and Home link scroll to the top instead of navigating. */
  isHome?: boolean;
}) {
  const homeScroll = isHome ? { "data-scrollto": "0" } : {};
  return (
    <header id="lnc-header">
      <div className="lnc-container-fluid">
        <div className="lnc-row">
          <div className="lnc-col-lg-3 lnc-column-links lnc-d-mobile-none">
            <div className="lnc-links-wrapper">
              <div className="lnc-lang lnc-dropdown lnc-nav-item lnc-d-none lnc-d-lg-block">
                <a
                  className="lnc-dropdown-toggle"
                  data-toggle="dropdown"
                  role="button"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  pt
                </a>
              </div>
              <Link
                href="/"
                {...homeScroll}
                className="lnc-link-resenas lnc-color-active-dark lnc-btn-hover"
                data-letter="Home"
              >
                <span>Home</span>
              </Link>
              <a
                href="#contato"
                data-scrollto="contato"
                className="lnc-color-active-dark lnc-btn-hover"
                data-letter="Contato"
              >
                <span>Contato</span>
              </a>
            </div>
          </div>

          <div className="lnc-col-lg-2 lnc-offset-lg-2 lnc-column-logo lnc-d-flex-center lnc-d-mobile-none">
            <Link
              href="/"
              {...homeScroll}
              className="lnc-logo"
              aria-label="La Nostra Casa"
            >
              <span className="lnc-hide">La Nostra Casa</span>
              <span className="lnc-logo-text">La Nostra Casa</span>
            </Link>
          </div>

          <div className="lnc-col-lg-4 lnc-offset-lg-1 lnc-col-12 lnc-column-buttons">
            <Link href="/reservas" data-menu-close className="lnc-btn-reservas">
              <div className="lnc-inner-btn" data-letter="Reservas">
                <span>Reservas</span>
              </div>
            </Link>
            <Link href="/menu" className="lnc-btn-regala lnc-btn-reservas">
              <div className="lnc-inner-btn" data-letter="Menu">
                <span>Menu</span>
              </div>
            </Link>
            <button
              type="button"
              id="lnc-bt-menu"
              aria-label="Abrir navegação"
              aria-expanded="false"
            >
              <svg
                version="1.1"
                id="Layer_1"
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                viewBox="0 0 33 25.6"
                xmlSpace="preserve"
              >
                <g id="bt-menu-bars">
                  <rect
                    id="bottombar"
                    y="95%"
                    className="lnc-bar"
                    width="100%"
                    height="1"
                  />
                  <rect
                    id="middlebar"
                    y="50%"
                    className="lnc-bar"
                    width="100%"
                    height="1"
                  />
                  <rect
                    id="topbar"
                    className="lnc-bar"
                    width="100%"
                    height="1"
                  />
                </g>
              </svg>
            </button>

            <div className="lnc-links-wrapper lnc-d-lg-none">
              <LanguageSwitch />
            </div>

            <nav className="lnc-menu">
              <div className="lnc-menu--wrapper">
                <div className="lnc-img-left-container lnc-d-mobile-none">
                  <Link
                    href="/"
                    {...homeScroll}
                    className="lnc-container-img"
                    data-menu-close
                  >
                    <MenuPhoto
                      src="/banner-home.jpg"
                      sizes="(min-width: 1025px) 25vw, 0px"
                    />
                  </Link>
                </div>

                <ul
                  className="lnc-menu--list lnc-fs--header"
                  style={{ "--rows": items.length } as React.CSSProperties}
                >
                  {items.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        data-scrollto={item.scrollTo}
                        data-href={item.href}
                        data-menu-close
                      >
                        <div className="lnc-container-number" data-letter={item.number}>
                          <span className="lnc-item-number">{item.number}</span>
                        </div>
                        <div className="lnc-container-span" data-letter={item.label}>
                          <span className="lnc-item-title">{item.label}</span>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="lnc-img-right-container">
                  <span className="lnc-d-block lnc-font-1 lnc-fs--12 lnc-lh-120 lnc-brown-1 lnc-text-uppercase lnc-text-center lnc-pb-lg-30 lnc-pb-mobile-15 lnc-pt-mobile-40">
                    <span className="lnc-no-mobile">
                      Ligue para
                      <br />
                      fazer sua reserva
                    </span>
                    <span className="lnc-no-desktop" />
                  </span>

                  <div className="lnc-container-img">
                    <MenuPhoto
                      src="/home-menu-bw1.jpg"
                      sizes="(min-width: 1025px) 13vw, 100vw"
                    />
                  </div>

                  <a
                    href="tel:+551140028922"
                    target="_blank"
                    rel="noreferrer"
                    className="lnc-link-phone lnc-no-mobile"
                  >
                    <div className="lnc-container-icon">
                      <i className="lnc-icon-phone" />
                    </div>
                    <div className="lnc-container-span" data-letter="+551140028922">
                      <span>+551140028922</span>
                    </div>
                  </a>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
