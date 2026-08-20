import { z } from "zod";
import { toPlainDate } from "./slots";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export type Booking = { date: Date; slot: number; partySize: number };

export type Contact = {
  name: string;
  email: string;
  phone: string;
  notes: string;
};

/*
 * The API wants the wall-clock date and time the guest picked, as two separate
 * fields, and stamps São Paulo's offset on them itself (src/lib/
 * reservation-time.ts). Sending an instant instead — `toISOString()` — would
 * convert to UTC and the server would shift it a second time, turning a 19h30
 * table into 22h30. `date` is already a plain date; `slot` is already minutes
 * on the restaurant's clock. Neither has a timezone to lose.
 */
function toTimeField(slot: number) {
  const hours = String(Math.floor(slot / 60)).padStart(2, "0");
  const minutes = String(slot % 60).padStart(2, "0");
  return `${hours}:${minutes}:00`;
}

/** The inverse: "19:30" from the API back into minutes on the restaurant's clock. */
function fromTimeField(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours! * 60 + minutes!;
}

export function toCheckRequest({ date, slot, partySize }: Booking) {
  return { date: toPlainDate(date), time: toTimeField(slot), partySize };
}

export function toCreateRequest(booking: Booking, contact: Contact) {
  return {
    ...toCheckRequest(booking),
    customerName: contact.name,
    customerEmail: contact.email,
    customerPhone: contact.phone,
    // `notes` is collected but not sent: createReservationSchema rejects
    // unknown fields, so the API has to accept it before the UI can pass it on.
  };
}


const checkResponseSchema = z.object({
  table: z.array(z.object({ id: z.number() })),
  /*
   * Nearby times that do have a table, "HH:mm" on the restaurant's clock. The
   * API only fills this in when `table` is empty, and defaults it here so an
   * older API that doesn't send the field at all still parses.
   */
  alternativeTables: z.array(z.string()).default([]),
});

const createResponseSchema = z.object({
  reservation: z.object({ id: z.number() }),
});

const confirmResponseSchema = z.object({
  reservation: z.object({
    status: z.string(),
    reservationTime: z.iso.datetime(),
    partySize: z.number(),
    customerName: z.string(),
  }),
});

/** Failures arrive as `{ error, code }`; route-level validation omits `code`. */
const errorResponseSchema = z.object({
  error: z.string(),
  code: z.string().optional(),
});

const MESSAGES: Record<string, string> = {
  CONFLICT: "Essa mesa acabou de ser reservada. Escolha outro horário.",
  VALIDATION_ERROR: "Confira os dados informados e tente novamente.",
  NOT_FOUND: "Não encontramos essa reserva.",
  EXPIRED: "O prazo para confirmar essa reserva passou.",
};

const UNREACHABLE =
  "Não conseguimos falar com o restaurante. Verifique sua conexão.";
const UNEXPECTED = "Algo deu errado do nosso lado. Tente novamente em instantes.";

/** Validation and conflict responses carry no `code` from the route handlers. */
function codeForStatus(status: number) {
  if (status === 400) return "VALIDATION_ERROR";
  if (status === 404) return "NOT_FOUND";
  if (status === 409) return "CONFLICT";
  if (status === 410) return "EXPIRED";
  return null;
}

export type Failure = { ok: false; message: string; code: string | null };

/**
 * Every failure mode — offline, non-2xx, unreadable body — comes back as a
 * Failure rather than a throw, so callers have one shape to handle and `pending`
 * can never be left stuck by an exception escaping mid-request.
 */
async function request<T>(
  path: string,
  schema: z.ZodType<T>,
  init: RequestInit,
): Promise<{ ok: true; data: T } | Failure> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, init);
  } catch {
    return { ok: false, message: UNREACHABLE, code: null };
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const failure = errorResponseSchema.safeParse(payload);
    const code =
      (failure.success ? failure.data.code : null) ??
      codeForStatus(response.status);

    return { ok: false, message: (code && MESSAGES[code]) ?? UNEXPECTED, code };
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return { ok: false, message: UNEXPECTED, code: null };
  }

  return { ok: true, data: parsed.data };
}

function post<T>(path: string, body: unknown, schema: z.ZodType<T>) {
  return request(path, schema, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export async function checkAvailability(booking: Booking) {
  const result = await post(
    "/api/reservations/check",
    toCheckRequest(booking),
    checkResponseSchema,
  );

  if (!result.ok) return result;
  return {
    ok: true as const,
    available: result.data.table.length > 0,
    alternatives: result.data.alternativeTables.map(fromTimeField),
  };
}

/**
 * Succeeding here books the table as *pending*: the API emails a link that
 * expires in 30 minutes and only that click confirms it.
 *
 * A CONFLICT means the last free table went while the guest filled the form —
 * `/check` reserves nothing, and CreateReservation re-checks inside its
 * transaction. The caller has to send them back to pick another time.
 */
export async function createReservation(booking: Booking, contact: Contact) {
  const result = await post(
    "/api/reservations",
    toCreateRequest(booking, contact),
    createResponseSchema,
  );

  if (!result.ok) return result;
  return { ok: true as const };
}

/**
 * Redeems the token from the confirmation email. Single-use: the API clears it
 * on success, so a second visit comes back NOT_FOUND rather than confirming
 * twice. Never cached — a stored response would show a stale outcome, and the
 * result differs for every token anyway.
 */
export async function confirmReservation(token: string) {
  return request(
    `/api/reservations/confirm-reservation/${encodeURIComponent(token)}`,
    confirmResponseSchema,
    { cache: "no-store" },
  );
}
