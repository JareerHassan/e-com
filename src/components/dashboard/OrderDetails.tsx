"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { OrderTracking } from "@/components/order/OrderTracking";
import { useOrders } from "@/context/OrderContext";
import { PAYMENT_LABELS } from "@/types/commerce";

export function OrderDetails() {
  const params = useParams();
  const orderId = typeof params.orderId === "string" ? decodeURIComponent(params.orderId) : "";
  const { getOrderById } = useOrders();
  const order = orderId ? (getOrderById(orderId) ?? null) : null;

  if (order === null) {
    return (
      <div className="mx-auto max-w-md text-center">
        <p className="text-[var(--color-text)]">Order not found.</p>
        <Link href="/dashboard/orders" className="mt-4 inline-block text-[var(--color-primary)] underline">
          Back to orders
        </Link>
      </div>
    );
  }

  const addr = order.shippingDetails;

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/dashboard/orders"
        className="text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
      >
        ← All orders
      </Link>
      <h1 className="mt-4 font-[family-name:var(--font-heading)] text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
        Order details
      </h1>
      <p className="mt-1 font-mono text-sm font-semibold text-[var(--color-primary)]">{order.id}</p>
      <p className="mt-1 text-xs text-[var(--color-text-muted)]">
        {new Date(order.createdAt).toLocaleString()}
      </p>

      <div className="mt-8 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-muted-bg)]/40 p-6">
        <p className="text-sm font-semibold text-[var(--color-text)]">Delivery address</p>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          {addr.fullName}
          <br />
          {addr.phone}
          <br />
          {addr.address}
          <br />
          {addr.city}, {addr.postalCode}
        </p>
        <p className="mt-4 text-sm">
          <span className="text-[var(--color-text-muted)]">Payment: </span>
          {PAYMENT_LABELS[order.paymentMethod]}
        </p>
      </div>

      <div className="mt-8">
        <p className="text-sm font-semibold text-[var(--color-text)]">Tracking</p>
        <div className="mt-4 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
          <OrderTracking currentIndex={order.timelineIndex} />
        </div>
      </div>

      <div className="mt-8">
        <p className="text-sm font-semibold text-[var(--color-text)]">Items</p>
        <ul className="mt-4 space-y-4">
          {order.items.map((item) => (
            <li
              key={item.id}
              className="flex gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] p-3"
            >
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-muted-bg)]">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-[var(--color-text)]">{item.name}</p>
                <p className="text-xs text-[var(--color-text-muted)]">
                  {item.color} · {item.size} × {item.quantity}
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--color-primary)]">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] p-6">
        <div className="flex justify-between text-sm">
          <span className="text-[var(--color-text-muted)]">Subtotal</span>
          <span>${order.subtotal.toFixed(2)}</span>
        </div>
        <div className="mt-2 flex justify-between text-sm">
          <span className="text-[var(--color-text-muted)]">Shipping</span>
          <span>${order.shipping.toFixed(2)}</span>
        </div>
        <div className="mt-4 flex justify-between border-t border-[var(--color-border)] pt-4 text-lg font-bold">
          <span>Total</span>
          <span className="text-[var(--color-primary)]">${order.total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
