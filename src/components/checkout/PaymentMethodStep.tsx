"use client";

import type { PaymentMethod } from "@/types/commerce";
import { PAYMENT_LABELS } from "@/types/commerce";

const OPTIONS: { id: PaymentMethod; note?: string }[] = [
  { id: "cod", note: "Pay when your order arrives" },
  { id: "bank_transfer", note: "Details on confirmation page" },
  { id: "jazzcash", note: "Mobile wallet (Pakistan)" },
  { id: "easypaisa", note: "Mobile wallet (Pakistan)" },
  { id: "card", note: "Visa, Mastercard (demo)" },
];

type Props = {
  value: PaymentMethod;
  onChange: (m: PaymentMethod) => void;
};

export function PaymentMethodStep({ value, onChange }: Props) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-[var(--color-text-muted)]">
        Choose how you&apos;d like to pay. COD and mobile wallets are available for
        Pakistan.
      </p>
      <ul className="space-y-2">
        {OPTIONS.map((opt) => {
          const active = value === opt.id;
          return (
            <li key={opt.id}>
              <button
                type="button"
                onClick={() => onChange(opt.id)}
                className={`flex w-full items-start gap-3 rounded-[var(--radius-xl)] border-2 px-4 py-4 text-left transition-all duration-200 ${
                  active
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5 shadow-md ring-1 ring-[var(--color-primary)]/25"
                    : "border-[var(--color-border)] hover:border-[var(--color-primary)]/40"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                    active
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)]"
                      : "border-[var(--color-border)]"
                  }`}
                >
                  {active && <span className="h-2 w-2 rounded-full bg-white" />}
                </span>
                <span>
                  <span className="font-semibold text-[var(--color-text)]">
                    {PAYMENT_LABELS[opt.id]}
                  </span>
                  {opt.note && (
                    <span className="mt-0.5 block text-xs text-[var(--color-text-muted)]">
                      {opt.note}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
