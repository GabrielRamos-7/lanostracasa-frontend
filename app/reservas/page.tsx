import type { Metadata } from "next";
import FleurDeLis from "../_components/fleur-de-lis";
import LncPage from "../_components/lnc/lnc-page";
import Reservation from "./_components/reservation";
import { restaurantToday } from "./_lib/slots";

export const metadata: Metadata = {
  title: "Reservas | La Nostra Casa",
  description:
    "Reserve sua mesa no La Nostra Casa. Reservas das 12h às 23h.",
};

/* Today is resolved per request, so a prerendered page can't serve a stale date */
export const dynamic = "force-dynamic";

export default function ReservasPage() {
  /*
   * A plain "YYYY-MM-DD" in the restaurant's zone, not an instant. Sending an
   * instant would let the browser re-read it in its own zone and land on the
   * day before or after — a guest in Los Angeles would open the picker on
   * yesterday.
   */
  const today = restaurantToday();

  return (
    <LncPage>
      <main className="mx-2 mt-30 mb-8 bg-marfim px-6 pt-16 pb-24 md:mx-3 md:mb-12 md:px-12 md:pt-24">
        <header className="text-center">
          <p className="font-nav text-xs tracking-[0.3em] text-verde/60">
            LA NOSTRA CASA
          </p>
          <h1 className="mt-3 font-script text-[clamp(4rem,11vw,8rem)] leading-none text-verde">
            Reservas
          </h1>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-balance text-verde/70">
            Guardamos a sua mesa. Escolha o dia, o horário e quantos serão.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className="h-px w-16 bg-verde/30" />
            <FleurDeLis className="h-4 w-4 text-verde/50" />
            <span className="h-px w-16 bg-verde/30" />
          </div>
        </header>

        <Reservation today={today} />
      </main>
    </LncPage>
  );
}
