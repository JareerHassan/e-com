import Link from "next/link";

export function CallToActionSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-16 sm:py-20">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/[0.08] via-transparent to-[var(--color-primary-end)]/[0.12]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-2xl text-center">
        <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
          Ready to find your pair?
        </h2>
        <p className="mt-3 text-base leading-[var(--line-relaxed)] text-[var(--color-text-muted)]">
          Explore new arrivals and bestsellers across men&apos;s and women&apos;s.
        </p>
        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center sm:gap-4">
          <Link
            href="/#mens"
            className="btn-gradient inline-flex items-center justify-center rounded-full px-8 py-3.5 text-base font-semibold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Shop Now
          </Link>
          <Link
            href="/#womens"
            className="inline-flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-8 py-3.5 text-base font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)]/50 hover:text-[var(--color-primary)]"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </section>
  );
}
