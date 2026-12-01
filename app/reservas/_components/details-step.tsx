import {
  BOOKING_WINDOW,
  MAX_DAYS_AHEAD,
  MAX_PARTY,
  MIN_PARTY,
  SLOTS,
  addDays,
  daysBetween,
  formatDate,
  formatSlot,
} from "../_lib/slots";
import Stepper from "./stepper";
import { ErrorNote, primaryButton } from "./ui";

/**
 * Step one: when, and how many. Each stepper hands the parent the value it
 * lands on rather than a direction, because the bookable times depend on the
 * weekday and this is where that list is already in hand.
 */
export default function DetailsStep({
  today,
  date,
  slot,
  partySize,
  pending,
  error,
  alternatives,
  onDateChange,
  onSlotChange,
  onPartyChange,
  onSubmit,
}: {
  today: Date;
  date: Date;
  slot: number;
  partySize: number;
  pending: boolean;
  error: string | null;
  alternatives: number[];
  onDateChange: (next: Date) => void;
  onSlotChange: (next: number) => void;
  onPartyChange: (next: number) => void;
  onSubmit: () => void;
}) {
  const daysAhead = daysBetween(today, date);
  const slotIndex = SLOTS.indexOf(slot);

  return (
    <>
      <div className="border border-verde/25">
        <Stepper
          label="Data"
          value={formatDate(date)}
          onPrev={() => onDateChange(addDays(date, -1))}
          onNext={() => onDateChange(addDays(date, 1))}
          canPrev={daysAhead > 0}
          canNext={daysAhead < MAX_DAYS_AHEAD}
        />

        <Stepper
          label="Horário"
          value={formatSlot(slot)}
          onPrev={() => onSlotChange(SLOTS[slotIndex - 1]!)}
          onNext={() => onSlotChange(SLOTS[slotIndex + 1]!)}
          canPrev={slotIndex > 0}
          canNext={slotIndex >= 0 && slotIndex < SLOTS.length - 1}
        />

        <Stepper
          label="Pessoas"
          value={`${partySize}`}
          onPrev={() => onPartyChange(partySize - 1)}
          onNext={() => onPartyChange(partySize + 1)}
          canPrev={partySize > MIN_PARTY}
          canNext={partySize < MAX_PARTY}
        />
      </div>

      <ErrorNote message={error} />

      <button
        type="button"
        onClick={onSubmit}
        disabled={pending}
        className={primaryButton}
      >
        {pending ? "VERIFICANDO..." : "VERIFICAR DISPONIBILIDADE"}
      </button>

      
      {alternatives.length > 0 && (
        <div className="mt-8 text-center">
          <p className="font-nav text-xs uppercase tracking-[0.28em] text-verde/55">
            Horários livres por perto
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">

            {alternatives.map((alternative) => (
              <button
                key={alternative}
                type="button"
                onClick={() => onSlotChange(alternative)}
                className="border border-verde bg-verde/10 px-6 py-3 font-display text-2xl font-light uppercase leading-none text-verde transition-colors hover:bg-verde hover:text-marfim focus-visible:bg-verde focus-visible:text-marfim focus-visible:outline-none"
              >
                {formatSlot(alternative)}
              </button>
            ))}
          </div>
        </div>
      )}

      <p className="mt-6 text-center text-xs leading-relaxed text-verde/50">
        {BOOKING_WINDOW}
      </p>
    </>
  );
}
