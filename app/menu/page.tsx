import FleurDeLis from "../_components/fleur-de-lis";
import SiteFooter from "../_components/site-footer";
import TopNav from "../_components/top-nav";
import { slugify } from "../_lib/slug";
import "dotenv/config";
import MenuBoard, { type Category } from "./_components/menu-board";

const WEB_MENU_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/menu/webMenu`;

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const [{ categoria }, response] = await Promise.all([
    searchParams,
    fetch(WEB_MENU_URL),
  ]);



  
  if (!response.ok) {
    throw new Error(`Falha ao carregar o cardápio (${response.status})`);
  }

  const categories: Category[] = await response.json();
  /* Unknown or missing ?categoria falls back to the first menu */
  const active =
    categories.find((item) => slugify(item.name) === categoria) ??
    categories[0];

  return (
    <>
      <TopNav />
      {/* mt clears the nav at rest: 2.5rem dotted-line bar + 5rem main row */}
      <main className="mx-2 mt-30 mb-8 bg-marfim px-6 pt-16 pb-24 md:mx-3 md:mb-12 md:px-12 md:pt-24">
        <header className="text-center">
          <p className="font-nav text-xs font-semibold tracking-[0.3em] text-verde/60">
            LA CASA NOSTRA
          </p>
          <h1 className="mt-3 font-script text-[clamp(3.5rem,10vw,7rem)] leading-none">
                Cardápio
          </h1>
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className="h-px w-16 bg-verde/30" />
            <FleurDeLis className="h-4 w-4 text-verde/50" />
            <span className="h-px w-16 bg-verde/30" />
          </div>
        </header>

        {active && <MenuBoard categories={categories} active={active} />}
      </main>

      <SiteFooter />
    </>
  );
}
