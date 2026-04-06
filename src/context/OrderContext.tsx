"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem } from "@/context/CartContext";
import type {
  OrderRecord,
  PaymentMethod,
  ShippingForm,
} from "@/types/commerce";
import { SHIPPING_FLAT } from "@/types/commerce";

const STORAGE_KEY = "lumina_orders";

function loadOrders(): OrderRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as OrderRecord[]) : [];
  } catch {
    return [];
  }
}

function persistOrders(orders: OrderRecord[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

function makeOrderId() {
  return `LM-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

type OrderContextValue = {
  orders: OrderRecord[];
  placeOrder: (input: {
    items: CartItem[];
    subtotal: number;
    shippingDetails: ShippingForm;
    paymentMethod: PaymentMethod;
  }) => string;
  getOrderById: (id: string) => OrderRecord | undefined;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<OrderRecord[]>(() => loadOrders());

  const placeOrder = useCallback(
    (input: {
      items: CartItem[];
      subtotal: number;
      shippingDetails: ShippingForm;
      paymentMethod: PaymentMethod;
    }) => {
      const shipping = SHIPPING_FLAT;
      const total = input.subtotal + shipping;
      const id = makeOrderId();
      const record: OrderRecord = {
        id,
        createdAt: new Date().toISOString(),
        items: input.items.map((i) => ({ ...i })),
        subtotal: input.subtotal,
        shipping,
        total,
        shippingDetails: { ...input.shippingDetails },
        paymentMethod: input.paymentMethod,
        status: "pending",
        timelineIndex: 0,
      };
      setOrders((prev) => {
        const next = [record, ...prev];
        persistOrders(next);
        return next;
      });
      return id;
    },
    []
  );

  const getOrderById = useCallback(
    (id: string) =>
      orders.find((o) => o.id === id) ?? loadOrders().find((o) => o.id === id),
    [orders]
  );

  const value = useMemo(
    () => ({
      orders,
      placeOrder,
      getOrderById,
    }),
    [orders, placeOrder, getOrderById]
  );

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrders must be used within OrderProvider");
  return ctx;
}
