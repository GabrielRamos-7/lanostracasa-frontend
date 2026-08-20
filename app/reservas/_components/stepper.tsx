const arrowLeft =
  "M15.293 3.293 6.586 12l8.707 8.707 1.414-1.414L9.414 12l7.293-7.293-1.414-1.414z";
const arrowRight =
  "M7.293 4.707 14.586 12l-7.293 7.293 1.414 1.414L17.414 12 8.707 3.293 7.293 4.707z";

function StepArrow({
  path,
  label,
  onClick,
  disabled,
}: {
  path: string;
  label: string;
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex h-11 w-11 shrink-0 items-center justify-center border border-verde/30 text-verde transition-colors hover:border-verde hover:bg-verde hover:text-marfim focus-visible:border-verde focus-visible:bg-verde focus-visible:text-marfim focus-visible:outline-none disabled:pointer-events-none disabled:opacity-25"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d={path} />
      </svg>
    </button>
  );
}

export default function Stepper({
  label,
  value,
  onPrev,
  onNext,
  canPrev,
  canNext,
}: {
  label: string;
  value: string;
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
}) {
  return (
    <div className="border-t border-verde/20 px-4 py-7 first:border-t-0">
      <p className="text-center font-nav text-xs font-semibold uppercase tracking-[0.28em] text-verde/55">
        {label}
      </p>
      <div className="mt-4 flex items-center justify-center gap-5 md:gap-8">
        <StepArrow
          path={arrowLeft}
          label={`${label}: anterior`}
          onClick={onPrev}
          disabled={!canPrev}
        />
        <span className="min-w-[11rem] text-center font-script text-3xl leading-tight text-bordo md:min-w-[16rem] md:text-4xl">
          {value}
        </span>
        <StepArrow
          path={arrowRight}
          label={`${label}: próximo`}
          onClick={onNext}
          disabled={!canNext}
        />
      </div>
    </div>
  );
}
