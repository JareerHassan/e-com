"use client";

import Link from "next/link";
import type { OrderRecord } from "@/types/commerce";
import { PAYMENT_LABELS } from "@/types/commerce";
import { OrderTracking } from "@/components/order/OrderTracking";

type Props = {
  order: OrderRecord;
};

export function OrderConfirmation({ order }: Props) {
  return (
    <div className="mx-auto max-w-lg text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-primary)]/15 text-3xl">
        🎉
      </div>
      <h1 className="mt-6 font-[family-name:var(--font-heading)] text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
        Order placed successfully
      </h1>
      <p className="mt-2 text-sm text-[var(--color-text-muted)]">
        Thank you! We&apos;ve received your order and will send updates to your phone.
      </p>
      <div className="mt-8 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-muted-bg)]/50 p-5 text-left">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
          Order ID
        </p>
        <p className="mt-1 font-mono text-lg font-bold text-[var(--color-primary)]">{order.id}</p>
        <p className="mt-4 text-xs text-[var(--color-text-muted)]">
          {new Date(order.createdAt).toLocaleString()}
        </p>
        <p className="mt-2 text-sm text-[var(--color-text)]">
          Payment: {PAYMENT_LABELS[order.paymentMethod]}
        </p>
        <p className="mt-4 text-sm">
          <span className="text-[var(--color-text-muted)]">Total </span>
          <span className="text-xl font-bold text-[var(--color-primary)]">
            ${order.total.toFixed(2)}
          </span>
        </p>
      </div>
      <div className="mt-8 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] p-5">
        <p className="text-left text-sm font-semibold text-[var(--color-text)]">Items</p>
        <ul className="mt-3 space-y-2 text-left text-sm text-[var(--color-text-muted)]">
          {order.items.map((i) => (
            <li key={i.id}>
              {i.name} × {i.quantity} — ${(i.price * i.quantity).toFixed(2)}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8">
        <p className="text-left text-sm font-semibold text-[var(--color-text)]">Status</p>
        <div className="mt-4">
          <OrderTracking currentIndex={order.timelineIndex} />
        </div>
      </div>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          href={`/dashboard/orders/${encodeURIComponent(order.id)}`}
          className="btn-gradient inline-flex min-h-[48px] items-center justify-center rounded-full px-8 text-sm font-semibold shadow-md transition-transform hover:scale-[1.02]"
        >
          Track order
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[var(--color-border)] px-8 text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-muted-bg)]"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
