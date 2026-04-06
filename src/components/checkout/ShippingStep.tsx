"use client";

import type { ShippingForm } from "@/types/commerce";

type Props = {
  value: ShippingForm;
  onChange: (v: ShippingForm) => void;
  errors: Partial<Record<keyof ShippingForm, string>>;
};

export function ShippingStep({ value, onChange, errors }: Props) {
  function field<K extends keyof ShippingForm>(key: K, val: ShippingForm[K]) {
    onChange({ ...value, [key]: val });
  }

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="fullName" className="text-sm font-medium text-[var(--color-text)]">
          Full name
        </label>
        <input
          id="fullName"
          value={value.fullName}
          onChange={(e) => field("fullName", e.target.value)}
          className="mt-1.5 w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
          autoComplete="name"
        />
        {errors.fullName && (
          <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
        )}
      </div>
      <div>
        <label htmlFor="phone" className="text-sm font-medium text-[var(--color-text)]">
          Phone number
        </label>
        <input
          id="phone"
          type="tel"
          value={value.phone}
          onChange={(e) => field("phone", e.target.value)}
          placeholder="+92 3XX XXXXXXX"
          className="mt-1.5 w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
          autoComplete="tel"
        />
        {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
      </div>
      <div>
        <label htmlFor="address" className="text-sm font-medium text-[var(--color-text)]">
          Address
        </label>
        <textarea
          id="address"
          value={value.address}
          onChange={(e) => field("address", e.target.value)}
          rows={3}
          className="mt-1.5 w-full resize-y rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
        />
        {errors.address && (
          <p className="mt-1 text-xs text-red-600">{errors.address}</p>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="city" className="text-sm font-medium text-[var(--color-text)]">
            City
          </label>
          <input
            id="city"
            value={value.city}
            onChange={(e) => field("city", e.target.value)}
            className="mt-1.5 w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
          />
          {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
        </div>
        <div>
          <label htmlFor="postal" className="text-sm font-medium text-[var(--color-text)]">
            Postal code
          </label>
          <input
            id="postal"
            value={value.postalCode}
            onChange={(e) => field("postalCode", e.target.value)}
            className="mt-1.5 w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
          />
          {errors.postalCode && (
            <p className="mt-1 text-xs text-red-600">{errors.postalCode}</p>
          )}
        </div>
      </div>
    </div>
  );
}
