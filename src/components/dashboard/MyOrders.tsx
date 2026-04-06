"use client";

import Link from "next/link";
import { useOrders } from "@/context/OrderContext";

export function MyOrders() {
  const { orders } = useOrders();

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
        My orders
      </h1>
      <p className="mt-2 text-sm text-[var(--color-text-muted)]">
        Track and review your recent purchases.
      </p>

      {orders.length === 0 ? (
        <div className="mt-10 rounded-[var(--radius-xl)] border border-dashed border-[var(--color-border)] bg-[var(--color-muted-bg)]/50 px-6 py-14 text-center">
          <p className="text-[var(--color-text-muted)]">You haven&apos;t placed an order yet.</p>
          <Link
            href="/"
            className="btn-gradient mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full px-8 text-sm font-semibold"
          >
            Start shopping
          </Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {orders.map((o) => (
            <li
              key={o.id}
              className="flex flex-col gap-4 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] p-5 shadow-[var(--shadow-card)] transition-transform hover:scale-[1.01] sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-mono text-sm font-semibold text-[var(--color-primary)]">{o.id}</p>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                  {new Date(o.createdAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
                <p className="mt-2 text-sm text-[var(--color-text)]">
                  {o.items.length} item{o.items.length === 1 ? "" : "s"}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                <StatusBadge status={o.status} />
                <span className="text-lg font-bold text-[var(--color-text)]">${o.total.toFixed(2)}</span>
                <Link
                  href={`/dashboard/orders/${encodeURIComponent(o.id)}`}
                  className="btn-gradient inline-flex min-h-[44px] items-center justify-center rounded-full px-5 text-sm font-semibold shadow-md transition-transform hover:scale-[1.02]"
                >
                  View details
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const delivered = status === "delivered";
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        delivered
          ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)]"
          : "bg-[var(--color-muted-bg)] text-[var(--color-text-muted)]"
      }`}
    >
      {delivered ? "Delivered" : "Pending"}
    </span>
  );
}
