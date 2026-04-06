import Image from "next/image";

const looks = [
  {
    src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=85",
    title: "Garden party",
  },
  {
    src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=85",
    title: "City nights",
  },
  {
    src: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=85",
    title: "Weekend ease",
  },
  {
    src: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=85",
    title: "Minimal layers",
  },
];

export function StyleInspirationSection() {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-primary)]">
            Lookbook
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
            Style inspiration
          </h2>
          <p className="mt-3 text-sm text-[var(--color-text-muted)] sm:text-base">
            See how we&apos;d style this season—tap through for ideas before you shop.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {looks.map((look) => (
            <a
              key={look.title}
              href="#womens-shop"
              className="group relative aspect-[3/4] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-muted-bg)] shadow-[var(--shadow-card)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
            >
              <Image
                src={look.src}
                alt=""
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-[family-name:var(--font-heading)] text-lg font-semibold text-white drop-shadow-md">
                  {look.title}
                </p>
                <p className="mt-1 text-xs font-medium text-white/85">Shop the edit</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
