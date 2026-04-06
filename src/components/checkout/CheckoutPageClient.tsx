"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CartSidebar } from "@/components/CartSidebar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { OrderSummaryPanel } from "@/components/checkout/OrderSummaryPanel";
import { PaymentMethodStep } from "@/components/checkout/PaymentMethodStep";
import { ShippingStep } from "@/components/checkout/ShippingStep";
import { useCart } from "@/context/CartContext";
import { useOrders } from "@/context/OrderContext";
import { useUser } from "@/context/UserContext";
import type { PaymentMethod, ShippingForm } from "@/types/commerce";

const emptyShipping: ShippingForm = {
  fullName: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
};

function validateShipping(f: ShippingForm): Partial<Record<keyof ShippingForm, string>> {
  const e: Partial<Record<keyof ShippingForm, string>> = {};
  if (!f.fullName.trim()) e.fullName = "Please enter your full name.";
  if (!f.phone.trim()) e.phone = "Phone number is required.";
  if (!f.address.trim()) e.address = "Address is required.";
  if (!f.city.trim()) e.city = "City is required.";
  if (!f.postalCode.trim()) e.postalCode = "Postal code is required.";
  return e;
}

const STEPS = ["Shipping", "Payment", "Review"] as const;

export function CheckoutPageClient() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const { profile } = useUser();
  const [step, setStep] = useState(1);
  const [shipping, setShipping] = useState<ShippingForm>(emptyShipping);
  const [errors, setErrors] = useState<Partial<Record<keyof ShippingForm, string>>>({});
  const [payment, setPayment] = useState<PaymentMethod>("cod");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      setShipping((s) => ({
        ...s,
        fullName: s.fullName || profile.name,
        phone: s.phone || profile.phone,
      }));
    });
  }, [profile.name, profile.phone]);

  useEffect(() => {
    if (items.length === 0 && step === 1 && !submitting) {
      router.replace("/cart");
    }
  }, [items.length, router, step, submitting]);

  const canShowCheckout = items.length > 0 || submitting;

  function nextFromShipping() {
    const v = validateShipping(shipping);
    setErrors(v);
    if (Object.keys(v).length > 0) return;
    setStep(2);
  }

  function placeOrderClick() {
    if (items.length === 0) return;
    setSubmitting(true);
    const id = placeOrder({
      items,
      subtotal,
      shippingDetails: shipping,
      paymentMethod: payment,
    });
    clearCart();
    router.push(`/order-success/${encodeURIComponent(id)}`);
  }

  const progress = useMemo(
    () => (
      <div className="mb-10 flex items-center justify-center gap-2 sm:gap-4">
        {STEPS.map((label, i) => {
          const n = i + 1;
          const active = step === n;
          const done = step > n;
          return (
            <div key={label} className="flex items-center gap-2 sm:gap-4">
              {i > 0 && (
                <div
                  className={`h-0.5 w-6 sm:w-12 ${done || active ? "bg-[var(--color-primary)]" : "bg-[var(--color-border)]"}`}
                />
              )}
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    active
                      ? "bg-[var(--color-primary)] text-white"
                      : done
                        ? "bg-[var(--color-primary)]/20 text-[var(--color-primary)]"
                        : "bg-[var(--color-muted-bg)] text-[var(--color-text-muted)]"
                  }`}
                >
                  {n}
                </span>
                <span
                  className={`hidden text-sm font-semibold sm:inline ${active ? "text-[var(--color-primary)]" : "text-[var(--color-text-muted)]"}`}
                >
                  {label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    ),
    [step]
  );

  if (submitting) {
    return (
      <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
        <Header />
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-16">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-primary)]" />
          <p className="mt-4 text-sm text-[var(--color-text-muted)]">Placing your order…</p>
        </main>
        <Footer />
        <CartSidebar />
      </div>
    );
  }

  if (!canShowCheckout) {
    return (
      <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
        <Header />
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-16">
          <p className="text-[var(--color-text-muted)]">Redirecting to cart…</p>
          <Link href="/cart" className="mt-4 text-[var(--color-primary)] underline">
            Go to cart
          </Link>
        </main>
        <Footer />
        <CartSidebar />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
      <Header />
      <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--color-text)]">
            Checkout
          </h1>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            3 quick steps — shipping, payment, and review.
          </p>
          {progress}

          {step === 1 && (
            <div className="animate-fade-in">
              <h2 className="text-lg font-semibold text-[var(--color-text)]">
                Shipping details
              </h2>
              <div className="mt-6">
                <ShippingStep value={shipping} onChange={setShipping} errors={errors} />
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
                <Link
                  href="/cart"
                  className="min-h-[48px] rounded-full border border-[var(--color-border)] px-6 py-3 text-center text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-muted-bg)]"
                >
                  Back to cart
                </Link>
                <button
                  type="button"
                  onClick={nextFromShipping}
                  className="btn-gradient min-h-[48px] rounded-full px-8 py-3 text-sm font-semibold shadow-lg transition-transform hover:scale-[1.02]"
                >
                  Continue to payment
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fade-in">
              <h2 className="text-lg font-semibold text-[var(--color-text)]">
                Payment method
              </h2>
              <div className="mt-6">
                <PaymentMethodStep value={payment} onChange={setPayment} />
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="min-h-[48px] rounded-full border border-[var(--color-border)] px-6 py-3 text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-muted-bg)]"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="btn-gradient min-h-[48px] rounded-full px-8 py-3 text-sm font-semibold shadow-lg transition-transform hover:scale-[1.02]"
                >
                  Review order
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-fade-in space-y-8">
              <h2 className="text-lg font-semibold text-[var(--color-text)]">
                Review & place order
              </h2>
              <OrderSummaryPanel items={items} subtotal={subtotal} paymentMethod={payment} />
              <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] p-4 text-sm text-[var(--color-text-muted)]">
                <p className="font-medium text-[var(--color-text)]">Ship to</p>
                <p className="mt-2">
                  {shipping.fullName}
                  <br />
                  {shipping.phone}
                  <br />
                  {shipping.address}
                  <br />
                  {shipping.city}, {shipping.postalCode}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="min-h-[48px] rounded-full border border-[var(--color-border)] px-6 py-3 text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-muted-bg)]"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={placeOrderClick}
                  className="btn-gradient min-h-[56px] rounded-full px-10 py-4 text-base font-semibold shadow-lg transition-transform hover:scale-[1.02] disabled:opacity-60"
                >
                  Place order
                </button>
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
