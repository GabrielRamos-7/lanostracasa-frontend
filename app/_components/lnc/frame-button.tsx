import Link from "next/link";

/* The bracketed button used across the homepage (.btn-frame lives in globals.css) */
const FRAME_BUTTON =
  "btn-frame inline-block px-8 py-4 font-nav text-sm font-semibold tracking-[0.2em] text-marfim drop-shadow [--btn-fill:var(--color-marfim)] [--btn-ink:var(--color-verde)] focus-visible:outline-none";

export default function FrameButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link className={FRAME_BUTTON} href={href}>
      {children}
    </Link>
  );
}
