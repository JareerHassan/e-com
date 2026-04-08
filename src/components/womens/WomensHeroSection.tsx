import Image from "next/image";
import Link from "next/link";
import { HeroBreadcrumb } from "../Breadcrumb";

export function WomensHeroSection() {
  return (
    <>
       <HeroBreadcrumb
        bgImage="https://images.unsplash.com/photo-1630386474440-8f2e6d752a98?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        items={[
          { name: "Home", href: "/" },
          { name: "Shop", href: "/shop" },
          { name: "Women's Shoes" },
        ]}
        title="Women's Collection"
        subtitle="Elegance meets style"
        description="Discover women’s running shoes designed for ultimate comfort, performance, and style—perfect for every run, street, or daily wear."
      />
    
    </>
    // <section className="relative isolate min-h-[min(52vh,480px)] overflow-hidden">
    //   <div className="absolute inset-0">
    //     <Image
    //       src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=85"
    //       alt=""
    //       fill
    //       priority
    //       className="object-cover object-[center_25%]"
    //       sizes="100vw"
    //     />
    //     <div
    //       className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/35 to-[var(--color-primary)]/25"
    //       aria-hidden
    //     />
    //     <div
    //       className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,rgba(255,62,144,0.2),transparent_55%)]"
    //       aria-hidden
    //     />
    //   </div>

    //   <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-center px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
    //     <p className="animate-fade-in text-xs font-semibold uppercase tracking-[0.35em] text-white/90">
    //       Lumina Women
    //     </p>
    //     <h1 className="animate-fade-in-up mt-5 max-w-xl font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
    //       Women&apos;s Collection
    //     </h1>
    //     <p className="animate-fade-in mt-6 max-w-md text-lg font-medium text-white/90 sm:text-xl">
    //       Elegance meets style
    //     </p>
    //     <p className="animate-fade-in mt-4 max-w-lg text-sm leading-[var(--line-relaxed)] text-white/80 sm:text-base">
    //       Soft silhouettes, refined textures, and pieces designed to move with
    //       you—from day to night.
    //     </p>
    //     <Link
    //       href="#womens-shop"
    //       className="btn-gradient animate-fade-in mt-12 inline-flex min-h-[52px] min-w-[200px] items-center justify-center rounded-full px-10 text-base font-semibold shadow-lg transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
    //     >
    //       Shop now
    //     </Link>
    //   </div>
    // </section>
  );
}
