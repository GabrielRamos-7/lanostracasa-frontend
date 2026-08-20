"use client";

import { useState } from "react";
import {
  checkAvailability,
  createReservation,
  type Booking,
  type Contact,
} from "../_lib/api";
import { DEFAULT_SLOT, formatSummary, parsePlainDate } from "../_lib/slots";
import Confirmation from "./confirmation";
import ContactStep from "./contact-step";
import DetailsStep from "./details-step";

type Step = "detalhes" | "contato" | "confirmada";

const EMPTY_CONTACT: Contact = { name: "", email: "", phone: "", notes: "" };

/**
 * Holds the booking and walks it through the three steps; each step renders
 * itself.
 *
 * `today` is a plain "YYYY-MM-DD" resolved on the server in the restaurant's
 * zone, so the first render matches on both sides and the guest's own timezone
 * never gets a say in which day bookings open on.
 */
export default function Reservation({ today: todayPlain }: { today: string }) {
  const today = parsePlainDate(todayPlain);

  const [date, setDate] = useState(today);
  const [slot, setSlot] = useState(DEFAULT_SLOT);
  const [partySize, setPartySize] = useState(2);
  const [contact, setContact] = useState(EMPTY_CONTACT);

  const [step, setStep] = useState<Step>("detalhes");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** Nearby free times from the last check, in minutes. Empty until one fails. */
  const [alternatives, setAlternatives] = useState<number[]>([]);

  const booking: Booking = { date, slot, partySize };
  const summary = formatSummary(date, slot, partySize);

  /*
   * Both the message and the suggestions describe the booking that was checked,
   * so touching any part of it retires them — otherwise "não há mesas" stays on
   * screen next to a time nobody has checked yet.
   */
  function resetCheck() {
    setError(null);
    setAlternatives([]);
  }

  async function handleCheckAvailability() {
    setPending(true);
    resetCheck();

    try {
      const result = await checkAvailability(booking);

      if (!result.ok) {
        setError(result.message);
      } else if (!result.available) {
        setError("Não há mesas para esse horário. Tente outro.");
        setAlternatives(result.alternatives);
      } else {
        setStep("contato");
      }
    } finally {
      setPending(false);
    }
  }

  async function handleSubmit() {
    setPending(true);
    setError(null);

    try {
      const result = await createReservation(booking, contact);

      if (result.ok) {
        setStep("confirmada");
        return;
      }

      setError(result.message);

      // Checking availability doesn't hold the table, so the last one can go
      // while the form is being filled. Only picking a new time can fix that.
      if (result.code === "CONFLICT") setStep("detalhes");
    } finally {
      setPending(false);
    }
  }

  if (step === "confirmada") {
    return (
      <Confirmation
        summary={summary}
        name={contact.name}
        email={contact.email}
      />
    );
  }

  return (
    <div className="mx-auto mt-14 max-w-xl">
      {step === "detalhes" ? (
        <DetailsStep
          today={today}
          date={date}
          slot={slot}
          partySize={partySize}
          pending={pending}
          error={error}
          alternatives={alternatives}
          onDateChange={(next) => {
            setDate(next);
            resetCheck();
          }}
          onSlotChange={(next) => {
            setSlot(next);
            resetCheck();
          }}
          onPartyChange={(next) => {
            setPartySize(next);
            resetCheck();
          }}
          onSubmit={handleCheckAvailability}
        />
      ) : (
        <ContactStep
          summary={summary}
          contact={contact}
          pending={pending}
          error={error}
          onChange={(patch) => setContact((current) => ({ ...current, ...patch }))}
          onBack={() => {
            setStep("detalhes");
            setError(null);
          }}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}
