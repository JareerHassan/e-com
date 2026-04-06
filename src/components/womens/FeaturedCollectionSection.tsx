import Image from "next/image";
import Link from "next/link";

export function FeaturedCollectionSection() {
  return (
    <section className="border-y border-[var(--color-border)] bg-[linear-gradient(180deg,#fff5fb_0%,#ffffff_55%)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[var(--radius-xl)] shadow-[var(--shadow-card)] lg:rounded-2xl">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[280px] lg:min-h-[420px]">
              <Image
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&q=85"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent lg:bg-gradient-to-r lg:from-black/40 lg:via-transparent lg:to-transparent" />
            </div>
            <div className="flex flex-col justify-center bg-[var(--color-bg)] px-8 py-12 sm:px-12 lg:py-16">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
                Featured
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
                Summer collection
              </h2>
              <p className="mt-4 max-w-md text-sm leading-[var(--line-relaxed)] text-[var(--color-text-muted)] sm:text-base">
                Airy linens, soft palettes, and silhouettes made for warm evenings.
                Curated to pair effortlessly with our footwear and accessories.
              </p>
              <Link
                href="#womens-shop"
                className="btn-gradient mt-10 inline-flex w-fit min-h-[48px] items-center justify-center rounded-full px-8 text-sm font-semibold shadow-lg transition-transform duration-300 hover:scale-[1.03] sm:text-base"
              >
                Explore collection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
