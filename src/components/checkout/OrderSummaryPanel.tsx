"use client";

import Image from "next/image";
import type { CartItem } from "@/context/CartContext";
import { PAYMENT_LABELS } from "@/types/commerce";
import type { PaymentMethod } from "@/types/commerce";
import { SHIPPING_FLAT } from "@/types/commerce";

type Props = {
  items: CartItem[];
  subtotal: number;
  paymentMethod: PaymentMethod;
};

export function OrderSummaryPanel({ items, subtotal, paymentMethod }: Props) {
  const shipping = SHIPPING_FLAT;
  const total = subtotal + shipping;

  return (
    <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-muted-bg)]/40 p-6">
      <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-[var(--color-text)]">
        Order summary
      </h3>
      <ul className="mt-4 divide-y divide-[var(--color-border)]">
        {items.map((item) => (
          <li key={item.id} className="flex gap-3 py-3 first:pt-0">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-muted-bg)]">
              <Image
                src={item.image}
                alt=""
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-[var(--color-text)] line-clamp-2">
                {item.name}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">
                {item.color} · {item.size} × {item.quantity}
              </p>
              <p className="text-sm font-semibold text-[var(--color-primary)]">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-4 space-y-2 border-t border-[var(--color-border)] pt-4 text-sm">
        <div className="flex justify-between">
          <span className="text-[var(--color-text-muted)]">Payment</span>
          <span className="text-[var(--color-text)]">{PAYMENT_LABELS[paymentMethod]}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[var(--color-text-muted)]">Subtotal</span>
          <span className="font-medium text-[var(--color-text)]">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[var(--color-text-muted)]">Shipping</span>
          <span className="font-medium text-[var(--color-text)]">${shipping.toFixed(2)}</span>
        </div>
        <div className="flex justify-between border-t border-[var(--color-border)] pt-3 text-base">
          <span className="font-semibold text-[var(--color-text)]">Total</span>
          <span className="font-bold text-[var(--color-primary)]">${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
