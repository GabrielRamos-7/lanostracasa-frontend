import { slugify } from "../../_lib/slug";
import type { Category } from "./web-menu";

/*
 * What the page shows around a menu that the API does not send: the photo beside the green panel, the
 * serving hours under its title and the paragraph that opens the list. Keyed by the category's slug, so a
 * menu added in the database still renders (with the fallback below) before anyone touches this file.
 *
 * A category's own `imageUrl` from the API always wins over the photo chosen here.
 */
export type MenuMeta = {
  image: { src: string; alt: string; position?: string };
  /** Two short lines under the panel title. */
  hours: [string, string?];
  intro?: string;
};

const FALLBACK: MenuMeta = {
  image: {
    src: "/menu/a-la-carte.jpg",
    alt: "Tagliatelle ao molho de tomate em uma frigideira",
  },
  hours: ["Almoço, a partir das 12h", "Jantar, a partir das 18h"],
};

const META: Record<string, MenuMeta> = {
  "a-la-carte": {
    image: {
      src: "/home/menu-pratos.jpg",
      alt: "Risoto de camarão com salsinha e parmesão",
      position: "40% 50%",
    },
    hours: ["Almoço, a partir das 12h", "Jantar, a partir das 18h"],
    intro:
      "Conheça o cardápio à la carte da La Nostra Casa, uma celebração da culinária italiana que reúne antipasti, massas frescas, pratos principais e sobremesas. De almoços demorados a jantares sofisticados, aproveite esses clássicos italianos servidos com a inconfundível magia da La Nostra Casa.",
  },
  "cafe-da-manha": {
    image: {
      src: "/Affogato-Coffee-Dessert-8.jpg",
      alt: "Espresso sendo despejado sobre uma taça de gelato com lascas de chocolate",
      position: "50% 60%",
    },
    hours: ["Sábado e domingo, das 8h às 11h", "Segunda a sexta, não servido"],
    intro:
      "Comece o dia à italiana: ovos preparados na hora, pães de fermentação natural, geleias artesanais e doces recém-saídos do forno, sempre acompanhados de um bom café.",
  },
  "vinhos-drinks": {
    image: {
      src: "/home/menu-vinhos.jpg",
      alt: "Vinho tinto sendo servido em uma taça",
      position: "30% 50%",
    },
    hours: ["Em taça ou garrafa", "Clássicos e drinks de autor"],
    intro:
      "Rótulos italianos escolhidos para cada prato, servidos em taça ou garrafa, e os drinks clássicos da casa, do Negroni ao Aperol Spritz, para brindar à moda italiana.",
  },
};

export function metaFor(category: Category): MenuMeta {
  const meta = META[slugify(category.name)] ?? FALLBACK;

  if (!category.imageUrl) return meta;
  return { ...meta, image: { src: category.imageUrl, alt: category.name } };
}

/** Photos served by the API can live on any host, so they skip the image optimiser. */
export function isLocalImage(src: string) {
  return src.startsWith("/");
}
