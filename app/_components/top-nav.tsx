import Link from "next/link";
import HoverDetails from "./hover-details";

const MAIN_LINKS = [
  { href: "/", label: "HOME" },
  { href: "/menu", label: "PRATOS" },
];

const BEBIDAS_LINKS = [
  { href: "/menu#vinhos", label: "VINHOS" },
  { href: "/menu#drinks", label: "DRINKS" },
];

const item =
  "block rounded-lg px-4 py-2.5 text-xs font-bold tracking-wide transition-colors hover:bg-verde hover:text-marfim";
const summary = `${item} flex cursor-pointer items-center gap-2 list-none [&::-webkit-details-marker]:hidden`;

function NavLinks({ links }: { links: typeof MAIN_LINKS }) {
  return links.map((link) => (
    <li key={link.href}>
      <Link href={link.href} className={item}>
        {link.label}
      </Link>
    </li>
  ));
}

export default function TopNav() {
  return (  
    <nav className="fixed inset-x-0 top-0 z-50 border-b-2 border-verde bg-marfim/90 text-verde backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[110rem] items-center justify-between px-4 md:px-12">
        <ul className="hidden items-center gap-25 md:flex">
          <NavLinks links={MAIN_LINKS} />
          <li>
            <HoverDetails className="group relative">
              <summary className={summary}>
                BEBIDAS
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-2.5 w-2.5 transition-transform group-open:rotate-180"
                >
                  <path d="m1 3.5 5 5 5-5" />
                </svg>
              </summary>
              <ul className="absolute left-0 min-w-44 border border-verde bg-marfim py-1">
                <NavLinks links={BEBIDAS_LINKS} />
              </ul>
            </HoverDetails>
          </li>
        </ul>

        <details className="md:hidden">
          <summary className={summary} aria-label="Menu de navegação">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              stroke="currentColor"
              strokeWidth="2"
              className="h-6 w-6"
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </summary>
          <ul className="absolute inset-x-0 top-16 border-b-2 border-verde bg-marfim px-4 py-3">
            <NavLinks links={[...MAIN_LINKS, ...BEBIDAS_LINKS]} />
          </ul>
        </details>

        <Link
          href="/reservas"
          className="rounded-lg border border-verde px-5 py-2 text-xs font-bold tracking-wide transition-colors hover:bg-verde hover:text-marfim"
        >
          RESERVAS
        </Link>
      </div>
    </nav>
  );
}
