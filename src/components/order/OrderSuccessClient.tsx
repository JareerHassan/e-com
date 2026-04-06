"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { CartSidebar } from "@/components/CartSidebar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { OrderConfirmation } from "@/components/order/OrderConfirmation";
import { useOrders } from "@/context/OrderContext";

export function OrderSuccessClient() {
  const params = useParams();
  const orderId = typeof params.orderId === "string" ? decodeURIComponent(params.orderId) : "";
  const { getOrderById } = useOrders();
  const order = orderId ? (getOrderById(orderId) ?? null) : null;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
      <Header />
      <main className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
        {order === null && (
          <div className="mx-auto max-w-md text-center">
            <p className="text-[var(--color-text)]">We couldn&apos;t find this order.</p>
            <Link href="/" className="mt-4 inline-block text-[var(--color-primary)] underline">
              Back to home
            </Link>
          </div>
        )}
        {order && <OrderConfirmation order={order} />}
      </main>
      <Footer />
      <CartSidebar />
    </div>
  );
}
