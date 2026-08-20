import type { Metadata } from "next";
import Link from "next/link";
import FleurDeLis from "../../../_components/fleur-de-lis";
import SiteFooter from "../../../_components/site-footer";
import TopNav from "../../../_components/top-nav";
import { confirmReservation } from "../../_lib/api";
import { formatInstantSummary } from "../../_lib/slots";

export const metadata: Metadata = {
  title: "Confirmação de reserva | La Casa Nostra",
  robots: { index: false, follow: false },
};

/* Every token is different and single-use, so nothing here may be cached. */
export const dynamic = "force-dynamic";

/*
 * Why each failure happens, in the guest's terms. The API's codes are generic
 * ("not found"), but arriving here from an emailed link narrows what they can
 * actually mean — a missing token is a link already used, not a typo.
 */
const FAILURES: Record<string, { title: string; detail: string }> = {
  NOT_FOUND: {
    title: "Link já utilizado",
    detail:
      "Este link de confirmação não é mais válido. Se você já confirmou, a sua mesa está garantida e não é preciso fazer nada.",
  },
  EXPIRED: {
    title: "Link expirado",
    detail:
      "O prazo de 30 minutos para confirmar já passou e a mesa voltou a ficar disponível. É só reservar de novo.",
  },
  CONFLICT: {
    title: "Não foi possível confirmar",
    detail:
      "Esta reserva não está mais aguardando confirmação. Se precisar de ajuda, fale com a gente pelo telefone.",
  },
};

/** The page shell both outcomes sit in, so neither branch repeats it. */
function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopNav />
      {/* mt clears the nav at rest: 2.5rem dotted-line bar + 5rem main row */}
      <main className="mx-2 mt-30 mb-8 bg-marfim px-6 pt-16 pb-24 md:mx-3 md:mb-12 md:px-12 md:pt-24">
        <div className="mx-auto max-w-xl border border-verde/25 px-6 py-14 text-center md:px-12">
          <FleurDeLis className="mx-auto h-6 w-6 text-verde/50" />
          {children}
        </div>
      </main>

      <SiteFooter />
    </>
  );
}

const heading = "mt-6 font-script text-5xl text-bordo";
const body = "mx-auto mt-6 max-w-sm text-sm leading-relaxed text-verde/70";

export default async function ConfirmarReservaPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const result = await confirmReservation(token);

  if (!result.ok) {
    const failure = FAILURES[result.code ?? ""] ?? {
      title: "Não foi possível confirmar",
      detail: result.message,
    };

    return (
      <Shell>
        <h1 className={heading}>{failure.title}</h1>
        <p className={body}>{failure.detail}</p>
        <Link
          href="/reservas"
          className="btn-frame mx-auto mt-10 inline-block px-10 py-4 font-nav text-sm font-semibold tracking-[0.2em] text-verde [--btn-fill:var(--color-verde)] [--btn-ink:var(--color-marfim)] focus-visible:outline-none"
        >
          FAZER UMA RESERVA
        </Link>
      </Shell>
    );
  }

  const { reservationTime, partySize, customerName } = result.data.reservation;

  return (
    <Shell>
      <h1 className={heading}>Reserva confirmada</h1>
      <p className="mt-5 font-nav text-xs font-semibold uppercase tracking-[0.25em] text-verde/70">
        {formatInstantSummary(reservationTime, partySize)}
      </p>
      <p className={body}>
        A mesa é sua. Até breve, {customerName.split(" ")[0]}.
      </p>
    </Shell>
  );
}
