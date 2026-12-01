import FleurDeLis from "../../_components/fleur-de-lis";

/**
 * Step three. The reservation is held as pending, not booked: the API emails a
 * link that expires in 30 minutes, and only clicking it confirms the table. The
 * copy has to say so, or guests will stop reading here and not show up.
 */
export default function Confirmation({
  summary,
  name,
  email,
}: {
  summary: string;
  name: string;
  email: string;
}) {
  return (
    <div className="mx-auto mt-14 max-w-xl border border-verde/25 px-6 py-14 text-center md:px-12">
      <FleurDeLis className="mx-auto h-6 w-6 text-verde/50" />
      <h2 className="mt-6 font-display text-5xl font-light uppercase text-verde">Quase lá</h2>
      <p className="mt-5 font-nav text-xs uppercase tracking-[0.25em] text-verde/70">
        {summary}
      </p>
      <p className="mx-auto mt-6 max-w-sm text-sm leading-relaxed text-verde/70">
        Enviamos um link de confirmação para {email}. Ele vale por 30 minutos —
        a mesa é sua assim que você clicar, {name.split(" ")[0]}.
      </p>
    </div>
  );
}
