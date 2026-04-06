type Props = {
  name: string;
  price: number;
  originalPrice?: number;
  shortDescription: string;
  rating: number;
  reviewCount: number;
};

export function ProductInfo({
  name,
  price,
  originalPrice,
  shortDescription,
  rating,
  reviewCount,
}: Props) {
  const hasDiscount = originalPrice != null && originalPrice > price;
  const pct =
    hasDiscount && originalPrice
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  return (
    <div className="space-y-4">
      <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
        {name}
      </h1>

      <div className="flex flex-wrap items-center gap-3">
        <span className="text-3xl font-bold text-[var(--color-primary)]">
          ${price.toFixed(2)}
        </span>
        {hasDiscount && (
          <>
            <span className="text-xl text-[var(--color-text-muted)] line-through">
              ${originalPrice!.toFixed(2)}
            </span>
            <span className="rounded-full bg-[var(--color-primary)] px-3 py-1 text-sm font-bold text-white">
              -{pct}%
            </span>
          </>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <StarRating value={rating} />
        <span className="text-sm font-semibold text-[var(--color-text)]">
          {rating.toFixed(1)}
        </span>
        <span className="text-sm text-[var(--color-text-muted)]">
          ({reviewCount} reviews)
        </span>
      </div>

      <p className="max-w-xl text-base leading-[var(--line-relaxed)] text-[var(--color-text-muted)]">
        {shortDescription}
      </p>
    </div>
  );
}

function StarRating({ value }: { value: number }) {
  const full = Math.floor(value);
  const partial = value - full >= 0.5;
  return (
    <span className="flex items-center gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-5 w-5 ${
            i < full || (i === full && partial)
              ? "text-[var(--color-primary)]"
              : "text-[var(--color-border)]"
          }`}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </span>
  );
}
