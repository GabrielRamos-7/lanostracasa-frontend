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

/**
 * Every hour on this page is the restaurant's wall clock, never the visitor's
 * and never the server's. A guest booking from Lisbon picks 19h30 in São Paulo,
 * so the calendar has to be resolved in this zone explicitly.
 *
 * The API states the same fact as a fixed `-03:00` offset (src/lib/
 * reservation-time.ts) — keep the two in step.
 */
export const RESTAURANT_TIME_ZONE = "America/Sao_Paulo";

/*
 * Opening hours live here as numbers so the reservation slots and the horários
 * table can't drift apart — the booking form reads the same rows the contact
 * section prints. Minutes from midnight, restaurant time.
 *
 * `lastSeating` is the final order the kitchen takes, which is when bookings
 * stop; `close` is when the room empties. They differ at dinner.
 */
export type Service = { open: number; close: number; lastSeating: number };

export type DayGroup = {
  label: string;
  /** Day-of-week numbers as returned by Date.getDay() — 0 is Sunday. */
  days: number[];
  almoco: Service | null;
  jantar: Service | null;
};

const DAY_GROUPS: DayGroup[] = [
  {
    label: "Segunda",
    days: [1],
    almoco: null,
    jantar: { open: 19 * 60, close: 23 * 60, lastSeating: 22 * 60 },
  },
  {
    label: "Terça a Sexta",
    days: [2, 3, 4, 5],
    almoco: { open: 12 * 60, close: 15 * 60, lastSeating: 15 * 60 },
    jantar: { open: 18 * 60, close: 23 * 60 + 30, lastSeating: 22 * 60 },
  },
  {
    label: "Sábado e Domingo",
    days: [0, 6],
    almoco: { open: 12 * 60 + 30, close: 15 * 60 + 30, lastSeating: 15 * 60 + 30 },
    jantar: { open: 18 * 60, close: 23 * 60 + 30, lastSeating: 22 * 60 },
  },
];

/** "12h", "15h30" — the way hours are written across the site. */
export function formatHour(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours}h` : `${hours}h${String(rest).padStart(2, "0")}`;
}

function describeService(service: Service | null) {
  if (!service) return "Fechado";

  const range = `${formatHour(service.open)} às ${formatHour(service.close)}`;
  return service.lastSeating < service.close
    ? `${range} (último pedido às ${formatHour(service.lastSeating)})`
    : range;
}

export const HORARIOS = [
  {
    periodo: "ALMOÇO",
    linhas: DAY_GROUPS.map((group) => ({
      dias: group.label,
      horas: describeService(group.almoco),
    })),
  },
  {
    periodo: "JANTAR",
    linhas: DAY_GROUPS.map((group) => ({
      dias: group.label,
      horas: describeService(group.jantar),
    })),
  },
];
