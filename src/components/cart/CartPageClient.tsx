"use client";

import Image from "next/image";
import Link from "next/link";
import { CartSidebar } from "@/components/CartSidebar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { useCart } from "@/context/CartContext";
import { SHIPPING_FLAT } from "@/types/commerce";

export function CartPageClient() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const shipping = items.length > 0 ? SHIPPING_FLAT : 0;
  const total = subtotal + shipping;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
      <Header />
      <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--color-text)]">
            Your cart
          </h1>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            Review items before checkout. Delivery is calculated at checkout.
          </p>

          {items.length === 0 ? (
            <div className="mt-12 rounded-[var(--radius-xl)] border border-dashed border-[var(--color-border)] bg-[var(--color-muted-bg)]/50 px-6 py-16 text-center">
              <p className="text-[var(--color-text-muted)]">Your cart is empty.</p>
              <Link
                href="/"
                className="btn-gradient mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full px-8 text-sm font-semibold"
              >
                Continue shopping
              </Link>
            </div>
          ) : (
            <div className="mt-10 space-y-8">
              <ul className="space-y-4">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col gap-4 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] p-4 shadow-[var(--shadow-card)] sm:flex-row sm:items-center"
                  >
                    <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-muted-bg)] sm:h-24 sm:w-24">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-[var(--color-text)]">{item.name}</p>
                      <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                        {item.color} · Size {item.size}
                      </p>
                      <p className="mt-1 text-sm font-medium text-[var(--color-primary)]">
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <div className="inline-flex items-center rounded-full border border-[var(--color-border)]">
                        <button
                          type="button"
                          className="px-3 py-2 text-sm"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="min-w-[2rem] text-center text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="px-3 py-2 text-sm"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-muted-bg)]/50 p-6">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-text-muted)]">Subtotal</span>
                  <span className="font-medium text-[var(--color-text)]">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-[var(--color-text-muted)]">Delivery</span>
                  <span className="font-medium text-[var(--color-text)]">
                    ${shipping.toFixed(2)}
                  </span>
                </div>
                <div className="mt-4 flex justify-between border-t border-[var(--color-border)] pt-4 text-lg">
                  <span className="font-semibold text-[var(--color-text)]">Total</span>
                  <span className="font-bold text-[var(--color-primary)]">
                    ${total.toFixed(2)}
                  </span>
                </div>
                <Link
                  href="/checkout"
                  className="btn-gradient mt-6 flex min-h-[52px] w-full items-center justify-center rounded-full text-base font-semibold shadow-lg transition-transform hover:scale-[1.02]"
                >
                  Proceed to checkout
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <CartSidebar />
    </div>
  );
}
