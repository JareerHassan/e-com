"use client";

type Props = {
  onAddToCart: () => void;
  onBuyNow: () => void;
  disabled?: boolean;
  className?: string;
};

export function ActionButtons({
  onAddToCart,
  onBuyNow,
  disabled,
  className = "",
}: Props) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:items-stretch ${className}`}>
      <button
        type="button"
        onClick={onAddToCart}
        disabled={disabled}
        className="btn-gradient min-h-[52px] flex-1 rounded-full px-6 text-base font-semibold shadow-lg transition-transform duration-200 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
      >
        Add to cart
      </button>
      <button
        type="button"
        onClick={onBuyNow}
        disabled={disabled}
        className="flex min-h-[52px] flex-1 items-center justify-center rounded-full border-2 border-[var(--color-primary)] bg-transparent px-6 text-base font-semibold text-[var(--color-primary)] transition-all duration-200 hover:bg-[var(--color-primary)]/10 hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
      >
        Buy now
      </button>
    </div>
  );
}
