"use client";

import { useState } from "react";
import type { FaqItem } from "@/data/faq";

type Props = {
  items: FaqItem[];
};

export function FAQAccordionSection({ items }: Props) {
  const [openId, setOpenId] = useState<string | null>(() => items[0]?.id ?? null);

  if (items.length === 0) {
    return (
      <section className="border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-16 sm:px-6 lg:px-8">
        <p className="mx-auto max-w-2xl text-center text-[var(--color-text-muted)]">
          No questions match your search. Try different keywords or pick another
          category.
        </p>
      </section>
    );
  }

  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-3">
        {items.map((item) => {
          const open = openId === item.id;
          return (
            <div
              key={item.id}
              className={`overflow-hidden rounded-[var(--radius-xl)] border transition-colors duration-200 ${
                open
                  ? "border-[var(--color-primary)]/35 bg-[var(--color-primary)]/[0.06] shadow-[var(--shadow-card)]"
                  : "border-[var(--color-border)] bg-[var(--color-bg)] hover:border-[var(--color-primary)]/25 hover:bg-[var(--color-muted-bg)]/50"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(open ? null : item.id)}
                className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                aria-expanded={open}
                aria-controls={`faq-panel-${item.id}`}
                id={`faq-trigger-${item.id}`}
              >
                <span className="pr-2 text-base font-semibold leading-snug text-[var(--color-text)] sm:text-lg">
                  {item.question}
                </span>
                <span
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] text-lg font-medium leading-none text-[var(--color-primary)] transition-transform duration-200"
                  aria-hidden
                >
                  {open ? "−" : "+"}
                </span>
              </button>
              <div
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    className="border-t border-[var(--color-border)]/80 px-5 pb-5 pt-3 text-sm leading-[var(--line-relaxed)] text-[var(--color-text-muted)] sm:px-6 sm:pb-6 sm:text-base"
                  >
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
