import Link from "next/link";
import { CONTATOS } from "../_data/restaurant";

const FOOTER_LINKS = [
  { href: "/menu", label: "Pratos" },
  { href: "/menu#vinhos", label: "Vinhos" },
  { href: "/menu#drinks", label: "Drinks" },
  { href: "/reservas", label: "Reservas" },
];

const REDES = [
  {
    href: "#",
    label: "Instagram",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    href: "#",
    label: "Facebook",
    icon: <path d="M14 8.5V7a1.5 1.5 0 0 1 1.5-1.5H17V3h-2.5A4 4 0 0 0 10.5 7v1.5H8V11h2.5v10H14V11h2.5l.5-2.5H14Z" />,
  },
];

export default function SiteFooter() {
  return (
    <footer className="px-6 pb-10 text-marfim md:px-8">
      <div className="mx-auto max-w-[110rem]">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <p className="font-script text-4xl md:text-5xl">La Casa Nostra</p>
          <ul className="flex gap-3">
            {REDES.map((rede) => (
              <li key={rede.label}>
                <Link
                  href={rede.href}
                  aria-label={rede.label}
                  className="block rounded-full border border-marfim/30 p-2.5 transition-colors hover:border-marfim hover:bg-marfim hover:text-verde"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="h-4 w-4"
                  >
                    {rede.icon}
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-marfim/70">
          {CONTATOS.map((contato) => (
            <li key={contato.label}>
              <Link
                href={contato.href}
                className="flex items-center gap-2 transition-colors hover:text-marfim"
              >
                <svg
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  className="h-4 w-4 shrink-0"
                >
                  <path d={contato.icon} />
                </svg>
                {contato.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-marfim/20 pt-6 text-sm text-marfim/70">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-marfim"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            © {new Date().getFullYear()} La Casa Nostra · CNPJ
            12.345.678/0001-90
          </p>
        </div>
      </div>
    </footer>
  );
}
