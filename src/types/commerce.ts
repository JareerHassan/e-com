import type { CartItem } from "@/context/CartContext";

export type PaymentMethod =
  | "cod"
  | "bank_transfer"
  | "jazzcash"
  | "easypaisa"
  | "card";

export type ShippingForm = {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
};

export type OrderStatus = "pending" | "processing" | "shipped" | "delivered";

export type OrderRecord = {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingDetails: ShippingForm;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  /** 0–3 for timeline: placed, processing, shipped, delivered */
  timelineIndex: number;
};

export type UserProfile = {
  name: string;
  email: string;
  phone: string;
};

export type SavedAddress = {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
};

export const SHIPPING_FLAT = 4.99;

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  cod: "Cash on Delivery (COD)",
  bank_transfer: "Bank Transfer",
  jazzcash: "JazzCash",
  easypaisa: "Easypaisa",
  card: "Credit / Debit Card",
};
