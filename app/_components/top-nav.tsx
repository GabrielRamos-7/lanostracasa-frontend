import Link from "next/link";
import CollapsingBar from "./collapsing-bar";
import FleurDeLis from "./fleur-de-lis";
import HoverDetails from "./hover-details";

const MENU_LINKS = [
  { href: "/menu", label: "PRATOS" },
  { href: "/menu#bebidas", label: "BEBIDAS" },
];

const item =
  "block rounded-lg px-4 py-2.5 text-sm tracking-[0.2em] transition-colors hover:bg-verde hover:text-marfim";
const summary = `${item} flex cursor-pointer items-center gap-2 list-none [&::-webkit-details-marker]:hidden`;

/* Top-level links get a rule that grows from the centre instead of a fill */
const centerItem =
  "relative block px-1 py-2.5 text-sm tracking-[0.2em] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-center after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:outline-none focus-visible:after:scale-x-100";
const centerSummary = `${centerItem} flex cursor-pointer items-center gap-2 list-none group-open:after:scale-x-100 [&::-webkit-details-marker]:hidden`;

/* Dropdown entries fade instead of filling with a background */
const dropdownItem =
  "block px-4 py-2.5 text-sm tracking-[0.2em] text-verde transition-colors hover:text-verde/55 focus-visible:text-verde/55 focus-visible:outline-none";

function MenuLinks() {
  return MENU_LINKS.map((link) => (
    <li key={link.href}>
      <Link href={link.href} className={dropdownItem}>
        {link.label}
      </Link>
    </li>
  ));
}

export default function TopNav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b-2 border-verde bg-marfim/90 font-nav font-semibold text-verde backdrop-blur-sm">
      <CollapsingBar>
        <div className="dotted-rule mx-auto w-13/14 text-verde" />
      </CollapsingBar>

      <div className="relative mx-auto flex h-20 max-w-[110rem] items-center justify-between px-4 md:px-12">
        <Link
          href="/"
          className="font-script text-4xl font-normal tracking-normal md:text-5xl"
        >
          La Casa Nostra
        </Link>

     
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 md:flex">
          <li>
            <Link href="/" className={centerItem}>
              HOME
            </Link>
          </li>
          <li aria-hidden="true">
            <FleurDeLis className="h-5 w-5 text-verde/80" />
          </li>
          <li>
            <HoverDetails className="group relative">
              <summary className={centerSummary}>
                MENU
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-3 w-3 transition-transform group-open:rotate-180"
                >
                  <path d="m1 3.5 5 5 5-5" />
                </svg>
              </summary>
              <ul className="absolute left-0 min-w-44 border border-verde bg-marfim py-1">
                <MenuLinks />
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
          <ul className="absolute inset-x-0 top-full border-b-2 border-verde bg-marfim px-4 py-3">
            <li>
              <Link href="/" className={item}>
                HOME
              </Link>
            </li>
            <MenuLinks />
          </ul>
        </details>

        <Link
          href="/reservas"
          className="btn-frame px-8 py-3.5 text-sm tracking-[0.2em] transition-colors hover:text-verde/55 focus-visible:text-verde/55 focus-visible:outline-none"
        >
          RESERVAS
        </Link>
      </div>
    </nav>
  );
}
