"use client";

const STEPS = [
  { key: "placed", label: "Order placed" },
  { key: "processing", label: "Processing" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
] as const;

type Props = {
  /** 0–3 active index */
  currentIndex: number;
};

export function OrderTracking({ currentIndex }: Props) {
  return (
    <div className="w-full">
      <div className="flex w-full items-start gap-0">
        {STEPS.map((s, i) => {
          const done = i < currentIndex;
          const active = i === currentIndex;
          return (
            <div key={s.key} className="flex min-w-0 flex-1 items-center last:flex-none">
              <div className="flex w-full min-w-0 flex-col items-center">
                <div className="flex w-full items-center">
                  {i > 0 && (
                    <div
                      className={`h-0.5 min-w-[8px] flex-1 transition-colors duration-500 ${
                        i <= currentIndex ? "bg-[var(--color-primary)]" : "bg-[var(--color-border)]"
                      }`}
                    />
                  )}
                  <span
                    className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 ${
                      active
                        ? "scale-110 bg-[var(--color-primary)] text-white shadow-lg ring-4 ring-[var(--color-primary)]/25"
                        : done
                          ? "bg-[var(--color-primary)]/20 text-[var(--color-primary)]"
                          : "bg-[var(--color-muted-bg)] text-[var(--color-text-muted)]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  {i < STEPS.length - 1 && (
                    <div
                      className={`h-0.5 min-w-[8px] flex-1 transition-colors duration-500 ${
                        i < currentIndex ? "bg-[var(--color-primary)]" : "bg-[var(--color-border)]"
                      }`}
                    />
                  )}
                </div>
                <span
                  className={`mt-2 max-w-[4.5rem] text-center text-[10px] font-medium leading-tight sm:max-w-none sm:text-xs ${
                    active || done ? "text-[var(--color-text)]" : "text-[var(--color-text-muted)]"
                  }`}
                >
                  {s.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
