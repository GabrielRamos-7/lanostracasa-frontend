"use client";

import { useEffect, useRef, type MouseEvent } from "react";

export type AccordionEntry = { slug: string; name: string; href: string };

const EASE = "cubic-bezier(0.645, 0.045, 0.355, 1)";

/*
 * The "Cardápios" accordion from the prototype: clicking the heading slides the list open (top to bottom)
 * or shut (bottom to top), and the entries drop in or lift away one after the other. The animations are
 * Web Animations on the DOM nodes, so React only owns the markup and which entry is active.
 */
export default function MenuAccordion({
  title,
  entries,
  activeSlug,
  onSelect,
}: {
  title: string;
  entries: AccordionEntry[];
  activeSlug: string;
  onSelect: (event: MouseEvent<HTMLAnchorElement>, entry: AccordionEntry) => void;
}) {
  const itemRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const busy = useRef(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function toggle() {
    const item = itemRef.current;
    const head = headRef.current;
    const list = listRef.current;
    if (!item || !head || !list || busy.current) return;

    const open = item.classList.contains("is-open");
    head.setAttribute("aria-expanded", open ? "false" : "true");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      item.classList.toggle("is-open", !open);
      return;
    }

    busy.current = true;
    const rows = Array.from(list.querySelectorAll("li"));

    if (!open) {
      item.classList.add("is-open");
      const height = list.scrollHeight;
      list.animate([{ height: "0px" }, { height: `${height}px` }], { duration: 500, easing: EASE });
      rows.forEach((li, i) => {
        // the entries drop in one after the other, top to bottom
        li.animate(
          [
            { transform: "translateY(-14px)", opacity: 0 },
            { transform: "none", opacity: 1 },
          ],
          { duration: 420, delay: 60 + i * 45, easing: EASE, fill: "backwards" },
        );
      });
      timer.current = window.setTimeout(() => {
        busy.current = false;
      }, 500);
    } else {
      item.classList.add("is-closing");
      const height = list.scrollHeight;
      list.animate([{ height: `${height}px` }, { height: "0px" }], {
        duration: 420,
        easing: EASE,
        fill: "forwards",
      });
      // the entries lift away one after the other, bottom to top
      for (let i = rows.length - 1, k = 0; i >= 0; i--, k++) {
        rows[i].animate(
          [
            { transform: "none", opacity: 1 },
            { transform: "translateY(-14px)", opacity: 0 },
          ],
          { duration: 300, delay: k * 35, easing: EASE, fill: "forwards" },
        );
      }
      timer.current = window.setTimeout(() => {
        item.classList.remove("is-open", "is-closing");
        list.getAnimations().forEach((a) => a.cancel());
        rows.forEach((li) => li.getAnimations().forEach((a) => a.cancel()));
        busy.current = false;
      }, 430);
    }
  }

  return (
    <div className="st-acc">
      <section ref={itemRef} className="st-acc__item is-open">
        <button
          ref={headRef}
          type="button"
          className="st-acc__head"
          aria-expanded="true"
          onClick={toggle}
        >
          <span>{title}</span>
          <span className="st-acc__icon">
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path
                d="M20 2c4 0 5 4 8 5s7 1 8 4-1 5-1 9 3 5 2 8-5 3-8 4-4 5-9 5-6-4-9-5-6-1-8-4 2-4 2-8-3-5-2-8 4-3 7-5 5-4 10-5z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
              />
            </svg>
            <i />
          </span>
        </button>
        <ul ref={listRef} className="st-acc__list">
          {entries.map((entry) => (
            <li key={entry.slug}>
              <a
                href={entry.href}
                className={entry.slug === activeSlug ? "is-active" : undefined}
                aria-current={entry.slug === activeSlug ? "page" : undefined}
                onClick={(event) => onSelect(event, entry)}
              >
                {entry.name}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
