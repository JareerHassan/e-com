"use client";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export function SearchFAQSection({ value, onChange }: Props) {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <label htmlFor="faq-search" className="sr-only">
          Search questions
        </label>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <input
            id="faq-search"
            type="search"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search your question…"
            autoComplete="off"
            className="w-full rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] py-3.5 pl-12 pr-5 text-[var(--color-text)] shadow-sm outline-none transition-shadow placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/25"
          />
        </div>
      </div>
    </section>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  );
}
