"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const reviews = [
  {
    name: "Aisha Khan",
    role: "Marathon runner",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    text: "Most comfortable trainers I’ve owned. The cushion feels plush without being bulky—perfect for long training blocks.",
    rating: 5,
  },
  {
    name: "Marcus Chen",
    role: "Designer",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    text: "Clean silhouette, premium materials, and they still look new after months of daily wear. Worth every dollar.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Fitness coach",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    text: "My clients ask about them constantly. Great grip, true to size, and the checkout experience was seamless.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => {
      setI((x) => (x + 1) % reviews.length);
    }, 7000);
    return () => clearInterval(t);
  }, []);

  const r = reviews[i];

  return (
    <section
      id="testimonials"
      className="border-t border-[var(--color-border)] bg-[var(--color-muted-bg)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
            Loved by customers
          </h2>
          <p className="mt-3 text-base text-[var(--color-text-muted)]">
            Real reviews from real people—no scripts, just honest feedback.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <article
            key={r.name}
            className="animate-slide-fade rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] p-8 shadow-[var(--shadow-card)] sm:p-10"
          >
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full ring-2 ring-[var(--color-primary)]/30">
                <Image
                  src={r.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <div className="flex justify-center gap-0.5 sm:justify-start">
                  {Array.from({ length: r.rating }).map((_, k) => (
                    <Star key={k} className="h-5 w-5 text-[var(--color-primary)]" />
                  ))}
                </div>
                <p className="mt-4 text-lg leading-[var(--line-relaxed)] text-[var(--color-text)]">
                  “{r.text}”
                </p>
                <p className="mt-4 font-semibold text-[var(--color-text)]">
                  {r.name}
                </p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {r.role}
                </p>
              </div>
            </div>
          </article>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setI((x) => (x - 1 + reviews.length) % reviews.length)
              }
              className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] p-3 text-[var(--color-text)] shadow-sm transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              aria-label="Previous review"
            >
              <ChevronLeftIcon />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setI(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === i
                      ? "w-8 bg-[var(--color-primary)]"
                      : "w-2 bg-[var(--color-border)] hover:bg-[var(--color-primary)]/40"
                  }`}
                  aria-label={`Go to review ${idx + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setI((x) => (x + 1) % reviews.length)}
              className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] p-3 text-[var(--color-text)] shadow-sm transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              aria-label="Next review"
            >
              <ChevronRightIcon />
            </button>
          </div>

          <p className="mt-8 text-center text-sm text-[var(--color-text-muted)]">
            Video testimonials coming soon—stay tuned on our social channels.
          </p>
        </div>
      </div>
    </section>
  );
}

function Star({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  );
}
