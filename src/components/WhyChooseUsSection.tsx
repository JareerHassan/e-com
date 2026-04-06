function SparkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    </svg>
  );
}

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c-4.5 0-8-3.5-8-8 0-6 8-13 8-13s8 7 8 13c0 4.5-3.5 8-8 8z" />
    </svg>
  );
}

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  );
}

function BoltIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  );
}

const items = [
  {
    title: "Design-led quality",
    description:
      "Every silhouette is refined for fit, cushioning, and durability—tested in the real world, not just the lab.",
    icon: SparkIcon,
  },
  {
    title: "Responsible materials",
    description:
      "We prioritize recycled content, ethical partners, and packaging that minimizes waste wherever we can.",
    icon: LeafIcon,
  },
  {
    title: "Customer-first support",
    description:
      "Fast shipping, easy returns, and humans who actually read your messages. We’re here when you need us.",
    icon: HeartIcon,
  },
  {
    title: "Always improving",
    description:
      "Seasonal drops and community feedback shape our roadmap—so the next pair is even better than the last.",
    icon: BoltIcon,
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-muted-bg)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
            Why choose Lumina
          </h2>
          <p className="mt-3 text-base text-[var(--color-text-muted)]">
            The principles behind every pair we ship.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <article
              key={item.title}
              className="group rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[var(--shadow-card-hover)]"
            >
              <div className="mb-4 text-[var(--color-primary)] transition-transform duration-300 group-hover:scale-110">
                <item.icon className="h-10 w-10" />
              </div>
              <h3 className="text-lg font-semibold text-[var(--color-text)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-[var(--line-relaxed)] text-[var(--color-text-muted)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
