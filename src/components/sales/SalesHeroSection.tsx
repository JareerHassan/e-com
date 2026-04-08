import Image from "next/image";
import Link from "next/link";
import { CountdownTimer } from "@/components/sales/CountdownTimer";
import { MEGA_SALE_END_ISO } from "@/data/sales";
import { HeroBreadcrumb } from "../Breadcrumb";


export function SalesHeroSection() {
  return (
    <>
      <HeroBreadcrumb
            bgImage="https://images.unsplash.com/photo-1605408499391-6368c628ef42?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNob3NlfGVufDB8fDB8fHww"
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
    // <section className="relative isolate min-h-[min(70vh,520px)] overflow-hidden">
    //   <div className="absolute inset-0">
    //     <Image
    //       src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1920&q=85"
    //       alt=""
    //       fill
    //       priority
    //       className="object-cover object-center"
    //       sizes="100vw"
    //     />
    //     <div
    //       className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-[var(--color-primary)]/35"
    //       aria-hidden
    //     />
    //     <div
    //       className="absolute inset-0 bg-[var(--gradient-soft)] opacity-90 mix-blend-soft-light"
    //       aria-hidden
    //     />
    //   </div>

    //   <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
    //     <p className="animate-fade-in text-xs font-semibold uppercase tracking-[0.25em] text-white/90">
    //       Limited time
    //     </p>
    //     <h1 className="animate-fade-in-up mt-3 max-w-4xl font-[family-name:var(--font-heading)] text-4xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
    //       Mega Sale / Limited Time Offers
    //     </h1>
    //     <p className="animate-fade-in mt-4 text-2xl font-bold text-white sm:text-3xl">
    //       Up to <span className="text-gradient">50% OFF</span>
    //     </p>
    //     <p className="animate-fade-in mt-3 max-w-xl text-sm leading-[var(--line-relaxed)] text-white/85 sm:text-base">
    //       Stack member rewards with sale prices. Ends when the timer hits zero—don&apos;t
    //       sit on your favorites.
    //     </p>

    //     <div className="animate-fade-in mt-8 w-full max-w-lg rounded-[var(--radius-xl)] border border-white/20 bg-black/25 px-4 py-5 backdrop-blur-md sm:px-6">
    //       <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
    //         Offer ends in
    //       </p>
    //       <CountdownTimer endIso={MEGA_SALE_END_ISO} className="mt-3" />
    //     </div>

    //     <Link
    //       href="#flash-sale"
    //       className="btn-gradient animate-fade-in mt-10 inline-flex min-h-[52px] min-w-[200px] items-center justify-center rounded-full px-10 text-base font-semibold shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.98]"
    //     >
    //       Shop now
    //     </Link>
    //   </div>
    // </section>
  );
}
