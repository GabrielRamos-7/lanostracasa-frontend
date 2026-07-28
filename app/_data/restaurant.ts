/** Shared so the contact section and the footer can't drift apart. */
export const CONTATOS = [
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
    // Placeholder until there's a real address to point at
    href: "#",
    label: "Rua Augusta, 1234 — Jardins, São Paulo — SP, 01305-100",
    icon: "M10 18s6-5.1 6-9.4A6 6 0 0 0 4 8.6C4 12.9 10 18 10 18Zm0-7.2a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z",
  },
];

export const HORARIOS = [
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
