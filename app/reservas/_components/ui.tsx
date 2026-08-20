/** The single filled call-to-action, shared by both steps of the flow. */
export const primaryButton =
  "btn-frame mx-auto mt-10 block px-10 py-4 font-nav text-sm font-semibold tracking-[0.2em] text-verde [--btn-fill:var(--color-verde)] [--btn-ink:var(--color-marfim)] focus-visible:outline-none disabled:opacity-40";

export function ErrorNote({ message }: { message: string | null }) {
  if (!message) return null;
  return <p className="mt-6 text-center text-sm text-bordo">{message}</p>;
}
