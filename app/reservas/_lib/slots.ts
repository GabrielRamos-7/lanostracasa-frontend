import { RESTAURANT_TIME_ZONE, formatHour } from "../../_data/restaurant";

/** Bookings step by half hour. */
const SLOT_STEP = 30;

/** The bookable range, in minutes from midnight. */
const FIRST_SLOT = 12 * 60;
const LAST_SLOT = 23 * 60;

/** Where the time stepper starts. */
export const DEFAULT_SLOT = 19 * 60 + 30;

export const MIN_PARTY = 1;
export const MAX_PARTY = 12;
/** How far ahead the restaurant takes bookings. */
export const MAX_DAYS_AHEAD = 30;


export const SLOTS = Array.from(
  { length: (LAST_SLOT - FIRST_SLOT) / SLOT_STEP + 1 },
  (_, index) => FIRST_SLOT + index * SLOT_STEP,
);

/** The bookable range, as the line printed under the CTA. */
export const BOOKING_WINDOW = `Reservas das ${formatHour(FIRST_SLOT)} às ${formatHour(LAST_SLOT)}`;


export function parsePlainDate(plain: string) {
  const [year, month, day] = plain.split("-").map(Number);
  return new Date(year!, month! - 1, day!, 12);
}

export function toPlainDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}


export function restaurantToday() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: RESTAURANT_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const find = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${find("year")}-${find("month")}-${find("day")}`;
}

export function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function daysBetween(from: Date, to: Date) {
  return Math.round((to.getTime() - from.getTime()) / 86_400_000);
}

const dateLabel = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

export function formatDate(date: Date) {
  return dateLabel.format(date);
}

export function formatSlot(minutes: number) {
  const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
  const rest = String(minutes % 60).padStart(2, "0");
  return `${hours}h${rest}`;
}

function formatParty(partySize: number) {
  return `${partySize} ${partySize === 1 ? "pessoa" : "pessoas"}`;
}

export function formatSummary(date: Date, slot: number, partySize: number) {
  return `${formatDate(date)} · ${formatSlot(slot)} · ${formatParty(partySize)}`;
}

/*
 * The confirmed reservation comes back from the API as a real instant, so
 * unlike everywhere else in this flow it has to be *converted* to a wall clock
 * rather than read off one. Pinned to the restaurant's zone: a guest opening
 * the email abroad should still see the hour they booked, not that hour
 * translated into wherever they happen to be.
 */
const instantParts = new Intl.DateTimeFormat("pt-BR", {
  timeZone: RESTAURANT_TIME_ZONE,
  weekday: "long",
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function formatInstantSummary(iso: string, partySize: number) {
  const parts = instantParts.formatToParts(new Date(iso));
  const find = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";

  const day = `${find("weekday")}, ${find("day")} de ${find("month")}`;
  const slot = Number(find("hour")) * 60 + Number(find("minute"));

  return `${day} · ${formatSlot(slot)} · ${formatParty(partySize)}`;
}
