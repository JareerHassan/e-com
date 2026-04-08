import Image from "next/image";
import Link from "next/link";
import { HeroBreadcrumb } from "../Breadcrumb";


export function MensHeroSection() {
  return (
    <>
      <HeroBreadcrumb
        bgImage="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c2hvZXN8ZW58MHx8MHx8fDA%3D"
        items={[
          { name: "Home", href: "/" },
          { name: "Shop", href: "/shop" },
          { name: "Men's Shoes" },
        ]}
        title="Men's Collection"
        subtitle="Zero compromise."
        description="Discover men’s running shoes designed for ultimate comfort, performance, and style—perfect for every run, street, or daily wear."
      />
    </>
    // <section className="relative isolate min-h-[min(52vh,460px)] overflow-hidden">
    //   <div className="absolute inset-0">
    //     <Image
    //       src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1920&q=85"
    //       alt=""
    //       fill
    //       priority
    //       className="object-cover object-[center_25%]"
    //       sizes="100vw"
    //     />
    //     <div
    //       className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-[var(--color-primary)]/20"
    //       aria-hidden
    //     />
    //     <div
    //       className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_80%_0%,rgba(255,62,144,0.15),transparent_55%)]"
    //       aria-hidden
    //     />
    //   </div>

    //   <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-center px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
    //     <p className="animate-fade-in text-xs font-semibold uppercase tracking-[0.35em] text-white/90">
    //       Lumina Men
    //     </p>
    //     <h1 className="animate-fade-in-up mt-5 max-w-xl font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
    //       Men&apos;s Collection
    //     </h1>
    //     <p className="animate-fade-in mt-6 max-w-md text-lg font-medium text-white/90 sm:text-xl">
    //       Latest trends &amp; styles
    //     </p>
    //     <p className="animate-fade-in mt-4 max-w-lg text-sm leading-[var(--line-relaxed)] text-white/80 sm:text-base">
    //       Performance fabrics, clean silhouettes, and everyday essentials built for
    //       movement.
    //     </p>
    //     <Link
    //       href="#mens-shop"
    //       className="btn-gradient animate-fade-in mt-12 inline-flex min-h-[52px] min-w-[200px] items-center justify-center rounded-full px-10 text-base font-semibold shadow-lg transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
    //     >
    //       Shop now
    //     </Link>
    //   </div>
    // </section>
  );
}
