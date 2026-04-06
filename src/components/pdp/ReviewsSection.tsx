"use client";

import { FormEvent, useState } from "react";
import type { ProductReview } from "@/data/pdpCatalog";

type Props = {
  productName: string;
  reviews: ProductReview[];
  reviewCount: number;
  onReviewsChange: (reviews: ProductReview[]) => void;
};

export function ReviewsSection({
  productName,
  reviews,
  reviewCount,
  onReviewsChange,
}: Props) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!comment.trim() || !name.trim()) return;
    const next: ProductReview = {
      id: `u-${Date.now()}`,
      name: name.trim(),
      rating,
      comment: comment.trim(),
      date: new Date().toISOString().slice(0, 10),
    };
    onReviewsChange([next, ...reviews]);
    setName("");
    setComment("");
    setRating(5);
  }

  const breakdown = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((r) => Math.round(r.rating) === stars).length;
    const pct = reviews.length ? (count / reviews.length) * 100 : 0;
    return { stars, count, pct };
  });

  const avg =
    reviews.length > 0
      ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
      : 0;

  return (
    <div className="space-y-10">
      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-muted-bg)]/50 p-6">
          <p className="text-center text-4xl font-bold text-[var(--color-text)]">
            {reviews.length > 0 ? avg.toFixed(1) : "—"}
          </p>
          <p className="mt-1 text-center text-sm text-[var(--color-text-muted)]">
            {reviews.length > 0
              ? `${reviews.length} written review${reviews.length === 1 ? "" : "s"}`
              : `${reviewCount} total ratings`}
          </p>
          <div className="mt-4 space-y-2">
            {breakdown.map((b) => (
              <div key={b.stars} className="flex items-center gap-2 text-xs">
                <span className="w-8 text-[var(--color-text-muted)]">{b.stars}★</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--color-border)]">
                  <div
                    className="h-full rounded-full bg-[var(--color-primary)] transition-all duration-500"
                    style={{ width: `${b.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <ul className="space-y-6">
          {reviews.length === 0 ? (
            <li className="rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] p-8 text-center text-sm text-[var(--color-text-muted)]">
              No written reviews yet—be the first to share your thoughts on {productName}.
            </li>
          ) : (
            reviews.map((r) => (
              <li
                key={r.id}
                className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] p-5 shadow-[var(--shadow-card)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[var(--color-text)]">{r.name}</span>
                  <time className="text-xs text-[var(--color-text-muted)]">{r.date}</time>
                </div>
                <div className="mt-2 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.round(r.rating)
                          ? "text-[var(--color-primary)]"
                          : "text-[var(--color-border)]"
                      }`}
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-3 text-sm leading-[var(--line-relaxed)] text-[var(--color-text-muted)]">
                  {r.comment}
                </p>
              </li>
            ))
          )}
        </ul>
      </div>

      <div>
        <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-[var(--color-text)]">
          Write a review
        </h3>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] p-5">
          <label className="block text-sm font-medium text-[var(--color-text)]">
            Name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] px-3 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
              placeholder="Your name"
              required
            />
          </label>
          <label className="block text-sm font-medium text-[var(--color-text)]">
            Rating
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="mt-1.5 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] px-3 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} stars
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium text-[var(--color-text)]">
            Comment
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              className="mt-1.5 w-full resize-y rounded-[var(--radius-md)] border border-[var(--color-border)] px-3 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
              placeholder={`How was your experience with ${productName}?`}
              required
            />
          </label>
          <button type="submit" className="btn-gradient rounded-full px-8 py-3 text-sm font-semibold shadow-md transition-transform hover:scale-[1.02]">
            Submit review
          </button>
        </form>
      </div>
    </div>
  );
}
