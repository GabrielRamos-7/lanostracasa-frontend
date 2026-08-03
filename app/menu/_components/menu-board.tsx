"use client";

import { useSearchParams } from "next/navigation";
import type { MouseEvent } from "react";
import { slugify } from "../../_lib/slug";
import type { Category } from "../_lib/web-menu";

const tab =
  "font-nav text-sm font-semibold tracking-[0.2em] uppercase border-b pb-1.5 transition-colors";

/*
 * The API sends every category and item in a single response, so switching tabs
 * needs no network at all. pushState updates the URL and Next syncs it back
 * through useSearchParams, which keeps deep links and back/forward working
 * without a server round trip.
 */
export default function MenuBoard({ categories }: { categories: Category[] }) {
  const searchParams = useSearchParams();
  const categoria = searchParams.get("categoria");

  /* Unknown or missing ?categoria falls back to the first menu */
  const active =
    categories.find((item) => slugify(item.name) === categoria) ??
    categories[0];

  if (!active) return null;

  const named = active.subcategories.filter((section) => section.name);

  function selectCategory(event: MouseEvent<HTMLAnchorElement>, href: string) {
    /* Leave modified clicks alone so "open in new tab" still works */
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    window.history.pushState(null, "", href);
  }

  return (
    <>
      <nav className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {categories.map((category) => {
          const href = `/menu?categoria=${slugify(category.name)}`;

          return (
            <a
              key={category.id}
              href={href}
              onClick={(event) => selectCategory(event, href)}
              className={`${tab} ${
                category.id === active.id
                  ? "border-verde text-verde"
                  : "border-transparent text-verde/55 hover:text-verde"
              }`}
            >
              {category.name}
            </a>
          );
        })}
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
