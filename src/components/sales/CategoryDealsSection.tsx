import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    title: "Men",
    href: "/#mens",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=900&q=80",
    sub: "Up to 40% off",
  },
  {
    title: "Women",
    href: "/#womens",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900&q=80",
    sub: "Up to 45% off",
  },
  {
    title: "Accessories",
    href: "/sales#top-deals",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=900&q=80",
    sub: "Bundles & more",
  },
] as const;

export function CategoryDealsSection() {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
            Shop by category
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
            Deals for everyone
          </h2>
          <p className="mt-3 text-sm text-[var(--color-text-muted)] sm:text-base">
            Jump into curated picks—each category is packed with limited-time markdowns.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className="group relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-muted-bg)] sm:aspect-[3/4]">
                <Image
                  src={c.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-90 transition-opacity duration-300 group-hover:from-black/85" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-left">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
                    {c.sub}
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold text-white">
                    {c.title}
                  </h3>
                  <span className="btn-gradient mt-4 inline-flex w-fit min-h-[44px] items-center justify-center rounded-full px-6 text-sm font-semibold transition-transform group-hover:scale-[1.03]">
                    Shop now
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
