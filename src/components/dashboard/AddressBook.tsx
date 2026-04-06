"use client";

import { useState } from "react";
import { useUser } from "@/context/UserContext";
import type { SavedAddress } from "@/types/commerce";

const empty: Omit<SavedAddress, "id"> = {
  label: "Home",
  fullName: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
};

export function AddressBook() {
  const { addresses, addAddress, updateAddress, deleteAddress } = useUser();
  const [editingId, setEditingId] = useState<string | "new" | null>(null);
  const [form, setForm] = useState<Omit<SavedAddress, "id">>(empty);

  function openNew() {
    setEditingId("new");
    setForm(empty);
  }

  function openEdit(a: SavedAddress) {
    setEditingId(a.id);
    setForm({
      label: a.label,
      fullName: a.fullName,
      phone: a.phone,
      address: a.address,
      city: a.city,
      postalCode: a.postalCode,
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editingId === "new") {
      addAddress(form);
    } else if (editingId) {
      updateAddress(editingId, form);
    }
    setEditingId(null);
    setForm(empty);
  }

  function handleDelete(id: string) {
    if (typeof window !== "undefined" && window.confirm("Remove this address?")) {
      deleteAddress(id);
      if (editingId === id) setEditingId(null);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
            Addresses
          </h1>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            Save delivery addresses for faster checkout.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="btn-gradient min-h-[48px] shrink-0 rounded-full px-6 text-sm font-semibold shadow-md transition-transform hover:scale-[1.02]"
        >
          Add new address
        </button>
      </div>

      {editingId !== null && (
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-4 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-muted-bg)]/40 p-6"
        >
          <p className="font-semibold text-[var(--color-text)]">
            {editingId === "new" ? "New address" : "Edit address"}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">Label</span>
              <input
                value={form.label}
                onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
                className="mt-1 w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/25"
                required
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">Full name</span>
              <input
                value={form.fullName}
                onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                className="mt-1 w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/25"
                required
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">Phone</span>
              <input
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                className="mt-1 w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/25"
                required
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">City</span>
              <input
                value={form.city}
                onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                className="mt-1 w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/25"
                required
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">Address</span>
              <input
                value={form.address}
                onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                className="mt-1 w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/25"
                required
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">Postal code</span>
              <input
                value={form.postalCode}
                onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value }))}
                className="mt-1 w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/25"
                required
              />
            </label>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="submit" className="btn-gradient rounded-full px-6 py-2 text-sm font-semibold">
              Save
            </button>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="rounded-full border border-[var(--color-border)] px-6 py-2 text-sm font-semibold text-[var(--color-text)]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {addresses.map((a) => (
          <li
            key={a.id}
            className="flex flex-col rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] p-5 shadow-[var(--shadow-card)] transition-transform hover:scale-[1.01]"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
              {a.label}
            </span>
            <p className="mt-2 text-sm font-medium text-[var(--color-text)]">{a.fullName}</p>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              {a.phone}
              <br />
              {a.address}
              <br />
              {a.city}, {a.postalCode}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => openEdit(a)}
                className="rounded-full border border-[var(--color-border)] px-4 py-2 text-xs font-semibold text-[var(--color-text)] hover:bg-[var(--color-muted-bg)]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(a.id)}
                className="rounded-full border border-[var(--color-border)] px-4 py-2 text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {addresses.length === 0 && editingId === null && (
        <p className="mt-8 text-center text-sm text-[var(--color-text-muted)]">
          No saved addresses yet. Add one to speed up checkout.
        </p>
      )}
    </div>
  );
}
