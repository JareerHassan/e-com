export type FaqCategoryId =
  | "general"
  | "orders"
  | "payments"
  | "shipping"
  | "returns";

export type FaqItem = {
  id: string;
  category: FaqCategoryId;
  question: string;
  answer: string;
};

export const FAQ_CATEGORIES: { id: FaqCategoryId | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "general", label: "General" },
  { id: "orders", label: "Orders" },
  { id: "payments", label: "Payments" },
  { id: "shipping", label: "Shipping" },
  { id: "returns", label: "Returns" },
];

export const faqItems: FaqItem[] = [
  {
    id: "g1",
    category: "general",
    question: "What is Lumina?",
    answer:
      "Lumina is a modern footwear brand focused on comfort, quality, and timeless design. We sell directly online so we can invest more in materials and less in middlemen.",
  },
  {
    id: "g2",
    category: "general",
    question: "Where do you ship?",
    answer:
      "We ship to most addresses in the United States. International shipping is available to select countries—check at checkout for availability and rates.",
  },
  {
    id: "g3",
    category: "general",
    question: "How do I find my size?",
    answer:
      "Each product page includes a size guide with measurements. If you’re between sizes, we usually recommend sizing up for closed-toe styles.",
  },
  {
    id: "o1",
    category: "orders",
    question: "How do I track my order?",
    answer:
      "Once your order ships, you’ll receive an email with a tracking link. You can also view status in your account under Order History.",
  },
  {
    id: "o2",
    category: "orders",
    question: "Can I change or cancel my order?",
    answer:
      "We process orders quickly. Contact us within one hour of placing your order and we’ll do our best to adjust or cancel before it ships.",
  },
  {
    id: "o3",
    category: "orders",
    question: "Do you offer gift receipts?",
    answer:
      "Yes—select “Gift order” at checkout. The packing slip will hide prices and include a gift message if you add one.",
  },
  {
    id: "p1",
    category: "payments",
    question: "What payment methods do you accept?",
    answer:
      "We accept major credit and debit cards, Apple Pay, Google Pay, PayPal, and Shop Pay where available.",
  },
  {
    id: "p2",
    category: "payments",
    question: "Is checkout secure?",
    answer:
      "Yes. Checkout is encrypted and PCI-compliant. We never store your full card number on our servers.",
  },
  {
    id: "p3",
    category: "payments",
    question: "When will I be charged?",
    answer:
      "Your payment method is charged when your order is confirmed. For pre-orders, you may be charged at shipment—details appear on the product page.",
  },
  {
    id: "s1",
    category: "shipping",
    question: "How long does shipping take?",
    answer:
      "Standard shipping typically takes 3–5 business days after processing. Express options are shown at checkout with estimated delivery dates.",
  },
  {
    id: "s2",
    category: "shipping",
    question: "Do you offer free shipping?",
    answer:
      "Orders over $75 qualify for free standard shipping within the contiguous US. Promotions may offer free shipping at lower thresholds.",
  },
  {
    id: "s3",
    category: "shipping",
    question: "Do you ship to PO boxes?",
    answer:
      "Yes for standard delivery where carriers allow. Some express carriers require a physical address—we’ll flag that at checkout if needed.",
  },
  {
    id: "r1",
    category: "returns",
    question: "What is your return policy?",
    answer:
      "Unworn items in original condition may be returned within 30 days of delivery for a refund or exchange. Final sale items are noted on the product page.",
  },
  {
    id: "r2",
    category: "returns",
    question: "How do I start a return?",
    answer:
      "Visit our Returns portal linked in your order email, or contact support with your order number. We’ll send a prepaid label where eligible.",
  },
  {
    id: "r3",
    category: "returns",
    question: "When will I receive my refund?",
    answer:
      "Refunds are issued to your original payment method within 5–10 business days after we receive and inspect your return.",
  },
];
