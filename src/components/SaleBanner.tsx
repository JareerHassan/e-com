"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

function getEndOfDay() {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d.getTime();
}

function formatRemaining(ms: number) {
  if (ms <= 0) return { h: 0, m: 0, s: 0 };
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return { h, m, s: sec };
}

export function SaleBanner() {
  /** SSR + first client paint: stable zeros — real timer only after mount (avoids hydration mismatch). */
  const [parts, setParts] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const end = getEndOfDay();
    const tick = () => setParts(formatRemaining(end - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const { h, m, s } = parts;

  return (
    <section
      id="banner"
      className="relative overflow-hidden border-y border-[var(--color-border)] bg-[var(--color-bg)]"
      style={{ background: "var(--gradient-banner)" }}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,62,144,0.18),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1600&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-3xl animate-slide-up-banner">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-primary)]">
            Today only
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl">
            Limited time offer · Sale · Promotion
            <span className="mt-2 block text-lg font-normal text-[var(--color-text-muted)] sm:text-xl">
              20% off today—save on your order before the clock runs out.
            </span>
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
                Ends in
              </p>
              <div className="flex gap-3 text-center">
                {[
                  { label: "Hours", value: h },
                  { label: "Min", value: m },
                  { label: "Sec", value: s },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="min-w-[4rem] rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)]/95 px-4 py-3 shadow-[var(--shadow-card)] backdrop-blur-sm"
                  >
                    <span className="block text-2xl font-bold tabular-nums text-[var(--color-text)]">
                      {String(unit.value).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-[var(--color-text-muted)]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <Link
              href="/sales"
              className="btn-gradient inline-flex items-center justify-center rounded-full px-8 py-3.5 text-base font-semibold shadow-lg transition-transform hover:scale-[1.02] sm:ml-auto"
            >
              Shop the sale
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
