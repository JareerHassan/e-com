"use client";

type Color = { name: string; hex: string };

type Props = {
  sizes: string[];
  colors: Color[];
  selectedSize: string;
  selectedColorHex: string;
  onSizeChange: (size: string) => void;
  onColorChange: (hex: string) => void;
};

export function VariantSelector({
  sizes,
  colors,
  selectedSize,
  selectedColorHex,
  onSizeChange,
  onColorChange,
}: Props) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
          Size
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {sizes.map((size) => {
            const active = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => onSizeChange(size)}
                className={`min-h-[44px] min-w-[48px] rounded-full px-4 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? "scale-[1.02] bg-[var(--color-primary)] text-white shadow-md ring-2 ring-[var(--color-primary)]/30"
                    : "border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-primary)]/50"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
          Color
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          {colors.map((c) => {
            const active = selectedColorHex === c.hex;
            return (
              <button
                key={c.hex}
                type="button"
                title={c.name}
                onClick={() => onColorChange(c.hex)}
                className={`relative h-11 w-11 rounded-full border-2 transition-all duration-200 hover:scale-110 ${
                  active
                    ? "scale-110 border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/35"
                    : "border-[var(--color-border)]"
                }`}
                style={{ backgroundColor: c.hex }}
              >
                <span className="sr-only">{c.name}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-sm text-[var(--color-text)]">
          {colors.find((c) => c.hex === selectedColorHex)?.name ?? ""}
        </p>
      </div>
    </div>
  );
}
