import Link from "next/link";

export function FeaturedBanner() {
  return (
    <section className="relative overflow-hidden border-y border-[var(--color-border)]">
      <div className="absolute inset-0 bg-[var(--gradient-banner)]" aria-hidden />
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1600&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-primary)]">
            Limited time
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
            Exclusive men&apos;s deals
          </h2>
          <p className="mt-4 text-sm leading-[var(--line-relaxed)] text-[var(--color-text-muted)] sm:text-base">
            Extra savings on bestsellers and new drops—stack with member offers at
            checkout.
          </p>
          <Link
            href="/sales"
            className="btn-gradient mt-8 inline-flex min-h-[48px] min-w-[200px] items-center justify-center rounded-full px-8 text-sm font-semibold shadow-lg transition-transform duration-300 hover:scale-[1.03] sm:text-base"
          >
            View deals
          </Link>
        </div>
      </div>
    </section>
  );
}
