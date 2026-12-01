import Image from "next/image";
import Link from "next/link";

const delay = (seconds: string) => ({ "--d": seconds }) as React.CSSProperties;

const LINKS = [
  { href: "/menu", label: "Pratos" },
  { href: "/menu?categoria=vinhos-drinks#vinhos", label: "Vinhos" },
  { href: "/menu?categoria=vinhos-drinks#drinks", label: "Drinks" },
  { href: "/reservas", label: "Reservas" },
];

/*
 * Footer: three columns (hours and address / a tall photo overlapping the panel's top edge / a phrase with
 * round icon links), the name set huge across the width, a legal line and a row of small links.
 * The blocks fade up and the photo settles from 1.5x as it enters (effects/footer.ts). Shared by every page.
 */
export default function SiteFooter() {
  return (
    <footer id="contato" className="lnc-ft">
      <div className="lnc-ft-box">
        <div className="lnc-ft-row">
          <div className="lnc-ft-col">
            <div className="lnc-ft-side lnc-ft-left">
              <div className="lnc-ft-hours lnc-fade" style={delay(".2s")}>
                <span className="lnc-ft-block">Esperamos você</span>
                <span>
                  Almoço &mdash; ter a sex, 12h às 15h &middot; sáb e dom, 12h30
                  às 15h30
                  <br />
                  Jantar &mdash; seg, 19h às 23h &middot; ter a sex, 18h às
                  23h30 &middot; sáb e dom, 18h às 23h30
                  <br />
                  Último pedido às 22h
                </span>
              </div>
              <div className="lnc-ft-address lnc-fade" style={delay(".4s")}>
                <address>
                  <span className="lnc-ft-block">La Nostra Casa</span>
                  Rua Augusta, 1234
                  <br />
                  Jardins, São Paulo
                  <br />
                  SP, 01305-100
                  <br />
                  <a
                    className="lnc-ft-mail"
                    href="mailto:contato@lacasanostra.com.br"
                  >
                    contato@lacasanostra.com.br
                  </a>
                </address>
                <a className="lnc-ft-circle" href="#" aria-label="Ver no mapa">
                  <i className="lnc-icon-arrow-right" />
                </a>
              </div>
            </div>
          </div>

          <div className="lnc-ft-col">
            <div className="lnc-ft-photo">
              <Image
                src="/home/footer-photo.jpg"
                alt="Espaguete à carbonara com queijo e pimenta-do-reino"
                fill
                sizes="(min-width: 1025px) 36vw, 100vw"
              />
            </div>
          </div>

          <div className="lnc-ft-col">
            <div className="lnc-ft-side lnc-ft-right">
              <div className="lnc-ft-phrase lnc-fade" style={delay(".4s")}>
                Mergulhe numa experiência italiana verdadeiramente singular
              </div>
              <div className="lnc-ft-icons lnc-fade" style={delay(".5s")}>
                <a
                  className="lnc-ft-circle lnc-ft-big"
                  href="tel:+551140028922"
                  aria-label="Telefone"
                >
                  <i className="lnc-icon-phone" />
                </a>
                <a
                  className="lnc-ft-circle lnc-ft-big"
                  href="#"
                  aria-label="Endereço"
                >
                  <i className="lnc-icon-local" />
                </a>
                <a
                  className="lnc-ft-circle lnc-ft-big"
                  href="#"
                  aria-label="Instagram"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  className="lnc-ft-circle lnc-ft-big"
                  href="#"
                  aria-label="Facebook"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M14 8.5V7a1.5 1.5 0 0 1 1.5-1.5H17V3h-2.5A4 4 0 0 0 10.5 7v1.5H8V11h2.5v10H14V11h2.5l.5-2.5H14Z" />
                  </svg>
                </a>
              </div>
              <div
                className="lnc-ft-phrase lnc-ft-phrase-b lnc-fade"
                style={delay(".6s")}
              >
                Esperamos você na La Nostra Casa para viver uma experiência
                memorável
              </div>
            </div>
          </div>

          <div className="lnc-ft-wide">
            <p className="lnc-ft-logo lnc-scale">La Nostra Casa</p>
          </div>
          <div className="lnc-ft-wide lnc-ft-rights">
            <span>
              &copy; 2026 La Nostra Casa &middot; CNPJ 12.345.678/0001-90
            </span>
          </div>
          <div className="lnc-ft-wide">
            <ul className="lnc-ft-sign">
              {LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="lnc-ft-link"
                    data-l={link.label}
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
