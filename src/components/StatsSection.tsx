"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Customers served", value: 120000, suffix: "+" },
  { label: "Products sold", value: 450000, suffix: "+" },
  { label: "Average rating", value: 48, suffix: "/5", scale: 10 },
  { label: "Years of experience", value: 12, suffix: "+" },
];

function useCountUp(target: number, enabled: boolean, duration = 1400) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    let start: number | null = null;
    const step = (t: number) => {
      if (start === null) start = t;
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - (1 - p) ** 3;
      setN(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    const id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [target, enabled, duration]);
  return n;
}

function StatBlock({
  label,
  value,
  suffix,
  scale = 1,
}: {
  label: string;
  value: number;
  suffix: string;
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) setVisible(true);
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const display = useCountUp(value, visible);
  const show =
    scale !== 1 ? (display / scale).toFixed(1) : display.toLocaleString();

  return (
    <div ref={ref} className="text-center">
      <p className="font-[family-name:var(--font-heading)] text-4xl font-bold tabular-nums text-[var(--color-text)] sm:text-5xl">
        {visible ? (
          <>
            {show}
            <span className="text-[var(--color-primary)]">{suffix}</span>
          </>
        ) : (
          <span className="text-[var(--color-text-muted)]">—</span>
        )}
      </p>
      <p className="mt-2 text-sm font-medium text-[var(--color-text-muted)]">
        {label}
      </p>
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl">
          Lumina by the numbers
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-center text-sm text-[var(--color-text-muted)]">
          Trusted by a growing community worldwide.
        </p>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <StatBlock
              key={s.label}
              label={s.label}
              value={s.value}
              suffix={s.suffix}
              scale={"scale" in s ? s.scale : 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
