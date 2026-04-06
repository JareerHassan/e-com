"use client";

import Link from "next/link";
import { useOrders } from "@/context/OrderContext";
import { useUser } from "@/context/UserContext";

export function DashboardHome() {
  const { profile } = useUser();
  const { orders } = useOrders();

  const total = orders.length;
  const pending = orders.filter((o) => o.status !== "delivered").length;
  const completed = orders.filter((o) => o.status === "delivered").length;

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
        Welcome back, {profile.name.split(" ")[0]}
      </h1>
      <p className="mt-2 text-sm text-[var(--color-text-muted)]">
        Here&apos;s a quick snapshot of your Lumina account.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <StatCard label="Total orders" value={total} />
        <StatCard label="Pending" value={pending} accent="muted" />
        <StatCard label="Completed" value={completed} accent="primary" />
      </div>

      <div className="mt-10 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-muted-bg)]/40 p-6">
        <p className="text-sm font-semibold text-[var(--color-text)]">Quick links</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/dashboard/orders"
            className="btn-gradient inline-flex min-h-[44px] items-center justify-center rounded-full px-6 text-sm font-semibold shadow-md transition-transform hover:scale-[1.02]"
          >
            View orders
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[var(--color-border)] px-6 text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-muted-bg)]"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  accent = "default",
}: {
  label: string;
  value: number;
  accent?: "default" | "muted" | "primary";
}) {
  const valueClass =
    accent === "primary"
      ? "text-[var(--color-primary)]"
      : accent === "muted"
        ? "text-[var(--color-text)]"
        : "text-[var(--color-text)]";

  return (
    <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] p-5 shadow-[var(--shadow-card)] transition-transform hover:scale-[1.02] hover:shadow-[var(--shadow-card-hover)]">
      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
        {label}
      </p>
      <p className={`mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold ${valueClass}`}>
        {value}
      </p>
    </div>
  );
}
