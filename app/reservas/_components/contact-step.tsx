import type { Contact } from "../_lib/api";
import { ErrorNote, primaryButton } from "./ui";

const field =
  "mt-2 w-full border-b border-verde/30 bg-transparent pb-2 font-sans text-base text-verde transition-colors placeholder:text-verde/35 focus:border-verde focus:outline-none";
const fieldLabel =
  "font-nav text-xs font-semibold uppercase tracking-[0.28em] text-verde/55";

/** Everything that isn't a digit is punctuation the mask puts back itself. */
function onlyDigits(value: string) {
  return value.replace(/\D/g, "").slice(0, 11);
}

/*
 * Paints "(11) 90000-0000" over the bare digits held in state — the guest reads
 * a formatted number, the API receives an unformatted one.
 *
 * A separator is only drawn once a digit follows it. Emitting it eagerly would
 * trap the caret: deleting the last digit of "(11) " would leave "(11)", which
 * strips back to the same two digits and redraws the space, so backspace would
 * do nothing at all.
 */
function formatPhone(digits: string) {
  if (digits.length <= 2) return digits && `(${digits}`;

  // Mobile numbers carry an extra digit, so the dash sits one place later.
  const dash = digits.length > 10 ? 7 : 6;
  const head = `(${digits.slice(0, 2)}) ${digits.slice(2, dash)}`;
  const tail = digits.slice(dash);

  return tail ? `${head}-${tail}` : head;
}

/*
 * Validation is the browser's: `required`, the input types, and the phone
 * pattern cover everything the API checks, and the form can't submit until they
 * pass. `format`/`parse` let a field display something other than it stores.
 */
const FIELDS: {
  key: keyof Contact;
  id: string;
  label: string;
  type: string;
  autoComplete: string;
  required: boolean;
  placeholder: string;
  inputMode?: "tel";
  pattern?: string;
  title?: string;
  format?: (stored: string) => string;
  parse?: (typed: string) => string;
}[] = [
  {
    key: "name",
    id: "nome",
    label: "Nome completo",
    type: "text",
    autoComplete: "name",
    required: true,
    placeholder: "Como devemos chamá-lo",
  },
  {
    key: "email",
    id: "email",
    label: "Email",
    type: "email",
    autoComplete: "email",
    required: true,
    placeholder: "seu@email.com",
  },
  {
    key: "phone",
    id: "telefone",
    label: "Celular",
    type: "tel",
    autoComplete: "tel",
    required: true,
    placeholder: "(11) 90000-0000",
    inputMode: "tel",
    pattern: "\\(\\d{2}\\) \\d{4,5}-\\d{4}",
    title: "Informe DDD e número, como (11) 90000-0000",
    format: formatPhone,
    parse: onlyDigits,
  },
  {
    key: "notes",
    id: "observacoes",
    label: "Observações",
    type: "text",
    autoComplete: "off",
    required: false,
    placeholder: "Aniversário, restrições alimentares, cadeirinha...",
  },
];

/** Step two: who the table is for. */
export default function ContactStep({
  summary,
  contact,
  pending,
  error,
  onChange,
  onBack,
  onSubmit,
}: {
  summary: string;
  contact: Contact;
  pending: boolean;
  error: string | null;
  onChange: (patch: Partial<Contact>) => void;
  onBack: () => void;
  onSubmit: () => void;
}) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="border border-verde/25 p-6 md:p-10"
    >
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onBack}
          aria-label="Voltar para data e horário"
          className="flex h-9 w-9 shrink-0 items-center justify-center border border-verde/30 text-verde transition-colors hover:border-verde hover:bg-verde hover:text-marfim focus-visible:outline-none"
        >
          <svg viewBox="0 0 32 32" fill="currentColor" className="h-3.5 w-3.5">
            <path d="M32 15H3.41l8.29-8.29-1.41-1.42-10 10a1 1 0 0 0 0 1.41l10 10 1.41-1.41L3.41 17H32z" />
          </svg>
        </button>
        <p className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-verde/70">
          {summary}
        </p>
      </div>

      <div className="dotted-rule mt-6 text-verde/40" />

      <div className="mt-8 space-y-7">
        {FIELDS.map((input) => (
          <div key={input.key}>
            <label htmlFor={input.id} className={fieldLabel}>
              {input.label}
              {!input.required && <span className="normal-case"> (opcional)</span>}
            </label>
            <input
              id={input.id}
              name={input.id}
              type={input.type}
              required={input.required}
              autoComplete={input.autoComplete}
              inputMode={input.inputMode}
              pattern={input.pattern}
              title={input.title}
              value={
                input.format
                  ? input.format(contact[input.key])
                  : contact[input.key]
              }
              onChange={(event) =>
                onChange({
                  [input.key]: input.parse
                    ? input.parse(event.target.value)
                    : event.target.value,
                })
              }
              placeholder={input.placeholder}
              className={field}
            />
          </div>
        ))}
      </div>

      <ErrorNote message={error} />

      <button type="submit" disabled={pending} className={primaryButton}>
        {pending ? "ENVIANDO..." : "FINALIZAR RESERVA"}
      </button>
    </form>
  );
}
