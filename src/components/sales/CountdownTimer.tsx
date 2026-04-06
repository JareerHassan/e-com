"use client";

import { pad2, useCountdown } from "@/components/sales/useCountdown";

type Props = {
  endIso: string;
  className?: string;
  compact?: boolean;
};

export function CountdownTimer({ endIso, className = "", compact }: Props) {
  const { days, hours, minutes, seconds, expired } = useCountdown(endIso);

  if (expired) {
    return (
      <p className={`text-sm font-semibold text-[var(--color-primary)] ${className}`}>
        Sale ended
      </p>
    );
  }

  const blocks = compact
    ? [
        { label: "d", value: days },
        { label: "h", value: hours },
        { label: "m", value: minutes },
        { label: "s", value: seconds },
      ]
    : [
        { label: "Days", value: days },
        { label: "Hrs", value: hours },
        { label: "Min", value: minutes },
        { label: "Sec", value: seconds },
      ];

  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-2 sm:gap-3 ${className}`}
      role="timer"
      aria-live="polite"
    >
      {blocks.map((b) => (
        <div
          key={b.label}
          className={`rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] text-center shadow-sm ${
            compact ? "min-w-[2.5rem] px-1.5 py-1" : "min-w-[3.25rem] px-2 py-2 sm:min-w-[3.75rem]"
          }`}
        >
          <p
            className={`font-[family-name:var(--font-heading)] font-bold tabular-nums text-[var(--color-text)] ${
              compact ? "text-sm" : "text-lg sm:text-xl"
            }`}
          >
            {compact ? b.value : pad2(b.value)}
          </p>
          <p className="text-[10px] font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
            {b.label}
          </p>
        </div>
      ))}
    </div>
  );
}
