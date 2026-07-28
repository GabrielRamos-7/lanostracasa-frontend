import Link from "next/link";
import { CONTATOS, HORARIOS } from "../_data/restaurant";

export default function ContactSection() {
  return (
    <section className="grid gap-14 bg-bordo px-6 py-16 text-marfim md:grid-cols-2 md:gap-20 md:px-16 md:py-24 mb-20">
      <section>
        <h2 className="font-script text-5xl md:text-6xl">Entre em contato</h2>
        <ul className="mt-8 space-y-4">
          {CONTATOS.map((contato) => (
            <li key={contato.label} className="flex items-start gap-3">
              <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                className="mt-0.5 h-5 w-5 shrink-0"
              >
                <path d={contato.icon} />
              </svg>
              <Link
                href={contato.href}
                className="underline underline-offset-4 decoration-marfim/40 transition-colors hover:decoration-marfim"
              >
                {contato.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/reservas"
          className="mt-10 inline-block border border-marfim px-6 py-3 text-xs font-bold tracking-widest transition-colors hover:bg-marfim hover:text-bordo"
        >
          RESERVAR
        </Link>
      </section>

      <section>
        <h2 className="font-script text-5xl md:text-6xl">
          Horário de funcionamento
        </h2>
        {HORARIOS.map((horario) => (
          <div key={horario.periodo} className="mt-8">
            <h3 className="text-xs tracking-widest text-marfim/60">
              {horario.periodo}
            </h3>
            <dl className="mt-3 border-t border-marfim/25 pt-2">
              {horario.linhas.map((linha) => (
                <div
                  key={linha.dias}
                  className="flex justify-between gap-6 py-2.5"
                >
                  <dt>{linha.dias}</dt>
                  <dd className="text-right">{linha.horas}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </section>
    </section>
  );
}
