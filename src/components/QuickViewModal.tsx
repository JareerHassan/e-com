"use client";

import Link from "next/link";

type Props = {
  productName: string | null;
  onClose: () => void;
  browseHref: string;
};

export function QuickViewModal({ productName, onClose, browseHref }: Props) {
  if (!productName) return null;

  return (
    <div
      role="dialog"
      aria-modal
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        aria-label="Close"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-md animate-fade-in rounded-[var(--radius-xl)] bg-[var(--color-bg)] p-6 shadow-2xl">
        <h3
          id="quick-view-title"
          className="text-lg font-semibold text-[var(--color-text)]"
        >
          Quick view
        </h3>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          {productName} — add your full catalog and routing here. This is a
          lightweight preview modal.
        </p>
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="btn-gradient flex-1 rounded-full py-3 text-sm font-semibold"
          >
            Close
          </button>
          <Link
            href={browseHref}
            onClick={onClose}
            className="flex flex-1 items-center justify-center rounded-full border border-[var(--color-border)] py-3 text-sm font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)]"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
