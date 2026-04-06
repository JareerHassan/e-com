"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/context/CartContext";

export function CartSidebar() {
  const {
    items,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeItem,
    subtotal,
  } = useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    if (cartOpen) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [cartOpen, setCartOpen]);

  return (
    <>
      <div
        role="presentation"
        className={`fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          cartOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setCartOpen(false)}
        aria-hidden={!cartOpen}
      />
      <aside
        className={`fixed right-0 top-0 z-[60] flex h-full w-full max-w-full flex-col bg-[var(--color-bg)] shadow-2xl transition-transform duration-300 ease-out sm:max-w-md ${
          cartOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!cartOpen}
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
          <h2 className="text-lg font-semibold text-[var(--color-text)]">
            Your bag
          </h2>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="rounded-lg p-2 text-[var(--color-text-muted)] hover:bg-[var(--color-muted-bg)] hover:text-[var(--color-text)]"
            aria-label="Close cart"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <p className="text-center text-[var(--color-text-muted)]">
              Your cart is empty. Add the Lumina Air Runner Pro to get started.
            </p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] p-3"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-muted-bg)]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[var(--color-text)] line-clamp-2">
                      {item.name}
                    </p>
                    <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                      {item.color} · Size {item.size}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[var(--color-primary)]">
                      ${item.price.toFixed(2)} each
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="inline-flex items-center rounded-md border border-[var(--color-border)]">
                        <button
                          type="button"
                          className="px-2 py-1 text-sm"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          aria-label="Decrease"
                        >
                          −
                        </button>
                        <span className="min-w-[1.5rem] text-center text-sm">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="px-2 py-1 text-sm"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          aria-label="Increase"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-sm text-[var(--color-text-muted)] underline hover:text-[var(--color-primary)]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[var(--color-border)] px-5 py-4">
          <div className="mb-4 flex justify-between text-base">
            <span className="text-[var(--color-text-muted)]">Subtotal</span>
            <span className="font-semibold text-[var(--color-text)]">
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <Link
            href="/checkout"
            onClick={() => setCartOpen(false)}
            className={`btn-gradient flex w-full items-center justify-center rounded-full py-4 text-center text-base font-semibold transition-transform hover:scale-[1.02] ${
              items.length === 0 ? "pointer-events-none opacity-50" : ""
            }`}
            aria-disabled={items.length === 0}
          >
            Checkout
          </Link>
          <Link
            href="/cart"
            onClick={() => setCartOpen(false)}
            className="mt-3 block w-full rounded-full border border-[var(--color-border)] py-3 text-center text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-muted-bg)]"
          >
            View full cart
          </Link>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="mt-2 w-full py-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
          >
            Continue shopping
          </button>
        </div>
      </aside>
    </>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
