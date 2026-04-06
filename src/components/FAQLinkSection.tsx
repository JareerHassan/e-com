import Link from "next/link";

export function FAQLinkSection() {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-muted-bg)] px-4 py-12 sm:py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[var(--color-text)] sm:text-2xl">
          Check our FAQs for quick answers
        </h2>
        <p className="mt-2 text-sm text-[var(--color-text-muted)] sm:text-base">
          Orders, shipping, returns, and payments—browse topics before you
          write to us.
        </p>
        <Link
          href="/faq"
          className="btn-gradient mt-6 inline-flex min-h-[48px] min-w-[180px] items-center justify-center rounded-full px-8 py-3.5 text-base font-semibold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Go to FAQs
        </Link>
      </div>
    </section>
  );
}
