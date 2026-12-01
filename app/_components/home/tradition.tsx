import { Fragment } from "react";
import FleurDeLis from "../fleur-de-lis";

const PILARES = [
  {
    title: "MASSA FRESCA",
    body: "Aberta à mão todas as manhãs, antes de o salão abrir.",
  },
  {
    title: "FOGO BAIXO",
    body: "Molhos que cozinham lentamente. Nunca com pressa.",
  },
  {
    title: "RECEITAS DE FAMÍLIA",
    body: "Pratos que atravessaram gerações até a nossa cozinha.",
  },
];

/* Text carrying data-lnc-reveal is cut into lines and slid up by effects/reveal.ts */
export default function Tradition() {
  return (
    <section id="tradicao" className="bg-verde px-6 py-10 text-marfim md:py-14">
      <div className="text-center">
        <h2 data-lnc-reveal className="font-script text-4xl md:text-5xl">
          Tradição
        </h2>
        <p
          data-lnc-reveal
          className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-balance text-marfim/85"
        >
          Cozinha italiana sem pressa e sem atalhos, do jeito que se faz em casa
          há gerações.
        </p>
      </div>

      <div className="mt-8 flex flex-col items-center gap-6 md:mt-10 md:flex-row md:items-start md:justify-center md:gap-0">
        {PILARES.map((pilar, index) => (
          <Fragment key={pilar.title}>
            {index > 0 && (
              <FleurDeLis className="h-4 w-4 shrink-0 text-marfim/40 md:mx-8 md:mt-0.5 lg:mx-12" />
            )}
            <div className="max-w-3xs text-center">
              <h3
                data-lnc-reveal
                className="font-nav text-xs font-semibold tracking-[0.2em]"
              >
                {pilar.title}
              </h3>
              <p
                data-lnc-reveal
                className="mt-2 text-sm leading-relaxed text-marfim/70"
              >
                {pilar.body}
              </p>
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
