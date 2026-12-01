"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import { slugify } from "../../_lib/slug";
import { isLocalImage, metaFor } from "../_lib/menu-meta";
import type { Category } from "../_lib/web-menu";
import MenuAccordion, { type AccordionEntry } from "./menu-accordion";

const PRICE = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Long menu names get a smaller title so they stay inside the panel's frame. */
function panelTitleSize(name: string) {
  if (name.length <= 10) return 36;
  if (name.length <= 13) return 32;
  return 28;
}

/*
 * The API sends every category and item in a single response, so switching menus needs no network at all.
 * pushState updates the URL (Next syncs it into its router) and the list, the green panel and the photo
 * follow the slug. The server rendered the menu named in the URL, so deep links and the cards on the
 * homepage open straight on the right one; back and forward are followed through popstate.
 */
export default function MenuExperience({
  categories,
  initialSlug,
}: {
  categories: Category[];
  initialSlug: string | undefined;
}) {
  const [slug, setSlug] = useState(initialSlug);
  const [seenInitial, setSeenInitial] = useState(initialSlug);

  /* A real navigation (a link elsewhere on the site) hands down a new slug: follow it */
  if (initialSlug !== seenInitial) {
    setSeenInitial(initialSlug);
    setSlug(initialSlug);
  }

  useEffect(() => {
    const onPop = () =>
      setSlug(new URLSearchParams(window.location.search).get("categoria") ?? undefined);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  /* Unknown or missing ?categoria falls back to the first menu */
  const active =
    categories.find((category) => slugify(category.name) === slug) ?? categories[0];

  const entries: AccordionEntry[] = categories.map((category) => {
    const entrySlug = slugify(category.name);
    return { slug: entrySlug, name: category.name, href: `/menu?categoria=${entrySlug}` };
  });

  function select(event: MouseEvent<HTMLAnchorElement>, entry: AccordionEntry) {
    /* Leave modified clicks alone so "open in new tab" still works */
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    if (entry.slug === slugify(active?.name ?? "")) return;
    window.history.pushState(null, "", entry.href);
    setSlug(entry.slug);
  }

  if (!active) {
    return (
      <div className="st-stage">
        <p className="st-carte st-carte__empty">O cardápio está sendo preparado.</p>
      </div>
    );
  }

  const activeSlug = slugify(active.name);
  const meta = metaFor(active);
  const nonEmpty = active.subcategories.filter((section) => section.items.length > 0);

  return (
    <div className="st-stage">
      {/* left column */}
      <aside className="st-menus">
        <h1 className="st-menus__title">
          Cardápios
          <br />
          La Nostra Casa
        </h1>
      </aside>
      <MenuAccordion
        title="Cardápios"
        entries={entries}
        activeSlug={activeSlug}
        onSelect={select}
      />

      {/* green panel */}
      <section className="st-panel" aria-live="polite">
        <svg className="st-panel__frame" viewBox="0 0 471 471" aria-hidden="true">
          <path
            d="M0.5 7.5H5.5V0.5H465.5V5.5H470.5V465.5H465.5V470.5H5.5V463.5H0.5Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
        <div className="st-panel__body">
          <h2 className="st-panel__title" style={{ fontSize: panelTitleSize(active.name) }}>
            {active.name}
          </h2>
          <p className="st-panel__hours">
            <span>{meta.hours[0]}</span>
            {meta.hours[1] && <span>{meta.hours[1]}</span>}
          </p>
          <Link href="/reservas" className="st-panel__link">
            Reservar uma mesa
            <svg viewBox="0 0 38 10" aria-hidden="true">
              <path d="M0 5h36M32 1l5 4-5 4" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
          </Link>
        </div>
      </section>

      {/* photo: one layer per menu so the change cross-fades */}
      <div className="st-photo">
        {categories.map((category, index) => {
          const image = metaFor(category).image;
          const isActive = slugify(category.name) === activeSlug;
          return (
            <div
              key={category.id}
              className={isActive ? "st-photo__layer is-active" : "st-photo__layer"}
              aria-hidden={!isActive}
            >
              <Image
                src={image.src}
                alt={isActive ? image.alt : ""}
                fill
                sizes="(min-width: 1025px) 32vw, 100vw"
                priority={index === 0}
                unoptimized={!isLocalImage(image.src)}
                style={{ objectPosition: image.position }}
              />
            </div>
          );
        })}
      </div>

      {/* the menu itself */}
      <section id="carte" className="st-carte">
        <div key={activeSlug} className="st-swap">
          <div className="st-carte__head">
            <h2>{active.name}</h2>
          </div>
          {meta.intro && <p className="st-carte__intro">{meta.intro}</p>}

          {nonEmpty.length === 0 && (
            <p className="st-carte__empty">Os pratos deste cardápio chegam em breve.</p>
          )}

          {nonEmpty.map((section) => (
            <div
              key={section.id}
              id={section.name ? slugify(section.name) : undefined}
              className="st-carte__cat"
            >
              {section.name && (
                <div className="st-carte__head">
                  <h3>{section.name}</h3>
                </div>
              )}
              <div className="st-carte__grid">
                {section.items.map((item) => (
                  <article key={item.id} className="st-dish">
                    <h4>{item.name}</h4>
                    {item.description && <p>{item.description}</p>}
                    <span className="st-dish__price">R$ {PRICE.format(item.price)}</span>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
