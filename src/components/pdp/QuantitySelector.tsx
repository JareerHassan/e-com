"use client";

type Props = {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
};

export function QuantitySelector({ value, onChange, min = 1, max = 99 }: Props) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
        Quantity
      </p>
      <div className="mt-3 inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] shadow-sm">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          className="flex h-11 w-11 items-center justify-center rounded-l-full text-lg font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-muted-bg)]"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="min-w-[2.5rem] text-center text-sm font-semibold tabular-nums text-[var(--color-text)]">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          className="flex h-11 w-11 items-center justify-center rounded-r-full text-lg font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-muted-bg)]"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
    </div>
  );
}
