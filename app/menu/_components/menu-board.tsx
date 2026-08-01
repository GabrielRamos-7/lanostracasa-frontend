import Link from "next/link";
import { slugify } from "../../_lib/slug";

export type MenuItem = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  imageUrl: string | null;
};

/** A course within a menu. A null name means the items carry no heading. */
export type Subcategory = {
  id: number;
  name: string | null;
  items: MenuItem[];
};

export type Category = {
  id: number;
  name: string;
  imageUrl: string | null;
  subcategories: Subcategory[];
};

const tab =
  "font-nav text-sm font-semibold tracking-[0.2em] uppercase border-b pb-1.5 transition-colors";

export default function MenuBoard({
  categories,
  active,
}: {
  categories: Category[];
  active: Category;
}) {
  const named = active.subcategories.filter((section) => section.name);

  return (
    <>
      <nav className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/menu?categoria=${slugify(category.name)}`}
            className={`${tab} ${
              category.id === active.id
                ? "border-verde text-verde"
                : "border-transparent text-verde/55 hover:text-verde"
            }`}
          >
            {category.name}
          </Link>
        ))}
      </nav>

      <h2 className="mt-16 text-center font-script text-[clamp(2.75rem,7vw,4.5rem)] leading-none text-bordo">
        {active.name}
      </h2>

      {named.length > 0 && (
        <nav className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-x-10 gap-y-3 border-y border-verde/25 py-4">
          {named.map((section) => (
            <a
              key={section.id}
              href={`#${slugify(section.name!)}`}
              className="font-nav text-xs font-semibold uppercase tracking-[0.25em] text-bordo/70 transition-colors hover:text-bordo"
            >
              {section.name}
            </a>
          ))}
        </nav>
      )}

      <div className="mx-auto mt-14 max-w-4xl space-y-16">
        {active.subcategories.map((section) => (
          <section
            key={section.id}
            id={section.name ? slugify(section.name) : undefined}
            /* Clears the fixed nav when a subcategory link scrolls here */
            className="scroll-mt-36"
          >
            {section.name && (
              <>
                <h3 className="font-script text-4xl text-bordo">
                  {section.name}
                </h3>
                <div className="mt-3 h-px bg-verde/25" />
              </>
            )}

            <ul className="divide-y divide-verde/15">
              {section.items.map((item) => (
                <li key={item.id} className="py-5">
                  <div className="flex items-baseline gap-4">
                    <h4 className="font-nav text-lg tracking-wide">
                      {item.name}
                    </h4>
                    {/* Leader line pushes the price to the right margin */}
                    <span className="h-px flex-1 bg-verde/20" />
                    <span className="font-nav text-sm tracking-[0.15em] text-bordo">
                      R$ {item.price.toLocaleString("pt-BR")}
                    </span>
                  </div>
                  {item.description && (
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-verde/70">
                      {item.description}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
