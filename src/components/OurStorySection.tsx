import Image from "next/image";

export function OurStorySection() {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] shadow-[var(--shadow-card)] lg:aspect-square">
          <Image
            src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNob2VzfGVufDB8fDB8fHww"
            alt="Lumina design studio and product craftsmanship"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
            Our story
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
            Built for motion. Made to last.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-[var(--line-relaxed)] text-[var(--color-text-muted)]">
            <p>
              Lumina began with a simple belief: everyday shoes should feel as
              good as they look. From our first prototype to today&apos;s
              collections, we obsess over materials, fit, and responsible
              sourcing—so you can focus on where you&apos;re going, not what
              you&apos;re wearing.
            </p>
            <p>
              <span className="font-semibold text-[var(--color-primary)]">
                Mission:
              </span>{" "}
              Deliver premium comfort and timeless design at a fair price—with
              transparency at every step.
            </p>
            <p>
              <span className="font-semibold text-[var(--color-primary)]">
                Vision:
              </span>{" "}
              A world where thoughtful design and sustainable practices are the
              default, not the exception.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
