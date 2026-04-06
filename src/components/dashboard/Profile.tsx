"use client";

import { useEffect, useState } from "react";
import { useUser } from "@/context/UserContext";
import type { UserProfile } from "@/types/commerce";

export function Profile() {
  const { profile, updateProfile } = useUser();
  const [form, setForm] = useState<UserProfile>(profile);

  useEffect(() => {
    setForm(profile);
  }, [profile]);
  const [saved, setSaved] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    updateProfile(form);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
        Profile
      </h1>
      <p className="mt-2 text-sm text-[var(--color-text-muted)]">
        Update your contact details for orders and support.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-10 space-y-5 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] p-6 shadow-[var(--shadow-card)]"
      >
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
            Full name
          </span>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="mt-2 w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-[var(--color-text)] outline-none transition-shadow focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/25"
            required
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
            Email
          </span>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="mt-2 w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-[var(--color-text)] outline-none transition-shadow focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/25"
            required
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
            Phone
          </span>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            className="mt-2 w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-[var(--color-text)] outline-none transition-shadow focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/25"
            required
          />
        </label>

        {saved && (
          <p className="text-sm font-medium text-[var(--color-primary)]" role="status">
            Profile saved.
          </p>
        )}

        <button
          type="submit"
          className="btn-gradient w-full min-h-[48px] rounded-full text-sm font-semibold shadow-lg transition-transform hover:scale-[1.02]"
        >
          Save changes
        </button>
      </form>
    </div>
  );
}
