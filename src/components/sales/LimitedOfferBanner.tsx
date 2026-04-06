"use client";

import Link from "next/link";
import { CountdownTimer } from "@/components/sales/CountdownTimer";
import { LIMITED_OFFER_END_ISO } from "@/data/sales";

export function LimitedOfferBanner() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--color-border)]">
      <div className="absolute inset-0 bg-[var(--gradient-banner)]" aria-hidden />
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1600&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between lg:gap-12">
          <div className="max-w-xl text-center lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
              Don&apos;t miss out
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
              Hurry! Offer ends soon
            </h2>
            <p className="mt-3 text-sm text-[var(--color-text-muted)] sm:text-base">
              Extra markdowns on cart favorites when you checkout before the timer
              expires.
            </p>
            <Link
              href="#top-deals"
              className="btn-gradient mt-6 inline-flex min-h-[48px] min-w-[180px] items-center justify-center rounded-full px-8 text-sm font-semibold shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.98] sm:text-base"
            >
              Shop top deals
            </Link>
          </div>
          <div className="w-full max-w-md rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)]/90 px-5 py-6 shadow-[var(--shadow-card)] backdrop-blur-sm">
            <p className="text-center text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Ends in
            </p>
            <CountdownTimer endIso={LIMITED_OFFER_END_ISO} className="mt-3" />
          </div>
        </div>
      </div>
    </section>
  );
}
