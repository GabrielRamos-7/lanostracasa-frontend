import type { Metadata } from "next";
import "dotenv/config";
import FloatingButtons from "../_components/lnc/floating-buttons";
import LncPage from "../_components/lnc/lnc-page";
import "../_components/lnc/stage.css";
import { slugify } from "../_lib/slug";
import MenuExperience from "./_components/menu-experience";
import { webMenuSchema } from "./_lib/web-menu";

const WEB_MENU_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/menu/webMenu`;

export const metadata: Metadata = {
  title: "Cardápios | La Nostra Casa",
  description:
    "Os cardápios da La Nostra Casa: à la carte, café da manhã, vinhos e drinks.",
};

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string | string[] }>;
}) {
  /*
   * The data cache keeps the menu for a minute, so a price edited in the database shows up soon without
   * every visit hitting the API.
   */
  const response = await fetch(WEB_MENU_URL, { next: { revalidate: 60 } });

  if (!response.ok) {
    throw new Error(`Falha ao carregar o cardápio (${response.status})`);
  }

  /* Typed because it was verified, not because it was asserted */
  const categories = webMenuSchema.parse(await response.json());

  /* The menu named in the URL is rendered here, so a link from the homepage opens straight on it */
  const { categoria } = await searchParams;
  const requested = Array.isArray(categoria) ? categoria[0] : categoria;
  const initialSlug =
    categories.find((category) => slugify(category.name) === requested)
      ? requested
      : undefined;

  return (
    <LncPage>
      <main className="st-wrap">
        <MenuExperience categories={categories} initialSlug={initialSlug} />
      </main>
      <FloatingButtons />
    </LncPage>
  );
}
