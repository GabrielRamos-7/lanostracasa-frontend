import Link from "next/link";

const CONTATOS = [
  {
    href: "tel:+551140028922",
    label: "+55 11 4002-8922",
    icon: "M2 4.5A2.5 2.5 0 0 1 4.5 2h1.6a1 1 0 0 1 1 .76l.8 3.2a1 1 0 0 1-.53 1.13l-1.6.8a12 12 0 0 0 5.3 5.3l.8-1.6a1 1 0 0 1 1.14-.53l3.2.8a1 1 0 0 1 .75 1v1.6a2.5 2.5 0 0 1-2.5 2.5A13.5 13.5 0 0 1 2 4.5Z",
  },
  {
    href: "mailto:contato@lacasanostra.com.br",
    label: "contato@lacasanostra.com.br",
    icon: "M2 5.5A1.5 1.5 0 0 1 3.5 4h13A1.5 1.5 0 0 1 18 5.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 2 14.5v-9Zm1.2.3 6.8 4.7 6.8-4.7",
  },
  {
    href: "https://maps.google.com/?q=Rua+Augusta+1234+Sao+Paulo",
    label: "Rua Augusta, 1234 — Jardins, São Paulo — SP, 01305-100",
    icon: "M10 18s6-5.1 6-9.4A6 6 0 0 0 4 8.6C4 12.9 10 18 10 18Zm0-7.2a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z",
  },
];

const HORARIOS = [
  {
    periodo: "ALMOÇO",
    linhas: [
      { dias: "Segunda", horas: "Fechado" },
      { dias: "Terça a Sexta", horas: "12h às 15h" },
      { dias: "Sábado e Domingo", horas: "12h30 às 15h30" },
    ],
  },
  {
    periodo: "JANTAR",
    linhas: [
      { dias: "Segunda", horas: "19h às 23h" },
      { dias: "Terça a Sexta", horas: "18h às 23h30 (último pedido às 22h)" },
      {
        dias: "Sábado e Domingo",
        horas: "18h às 23h30 (último pedido às 22h)",
      },
    ],
  },
];

export default function ContactSection() {
  return (
    <footer className="grid gap-14 bg-bordo px-6 py-16 text-marfim md:grid-cols-2 md:gap-20 md:px-16 md:py-24">
      <section>
        <h2 className="font-script text-5xl md:text-6xl">Entre em contato</h2>
        <ul className="mt-8 space-y-4">
          {CONTATOS.map((contato) => (
            <li key={contato.href} className="flex items-start gap-3">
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
    </footer>
  );
}
