import { HeroBreadcrumb } from "../components/Breadcrumb";

export function AboutHeroSection() {
  return (
    <>
     <HeroBreadcrumb
                bgImage="https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c2hvZXN8ZW58MHx8MHx8fDA%3D"
                items={[
                  { name: "Home", href: "/" },
                  { name: "Shop", href: "/shop" },
                  { name: "Women's Shoes" },
                ]}
                title="About Us"
                subtitle="Elegance meets style"
                description="Discover women’s running shoes designed for ultimate comfort, performance, and style—perfect for every run, street, or daily wear."
              />
    </>
    // <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-20 sm:py-24 lg:py-28">
    //   <div
    //     className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(255,62,144,0.14),transparent)]"
    //     aria-hidden
    //   />
    //   <div
    //     className="pointer-events-none absolute inset-0 opacity-[0.35]"
    //     style={{
    //       backgroundImage:
    //         "url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80)",
    //       backgroundSize: "cover",
    //       backgroundPosition: "center",
    //     }}
    //     aria-hidden
    //   />
    //   <div className="absolute inset-0 bg-gradient-to-b from-white/92 via-white/88 to-white" aria-hidden />

    //   <div className="relative mx-auto max-w-3xl text-center">
    //     <p className="animate-fade-in text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
    //       Lumina
    //     </p>
    //     <h1 className="mt-3 font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl">
    //       About Us
    //     </h1>
    //     <p className="animate-fade-in mt-6 text-lg leading-[var(--line-relaxed)] text-[var(--color-text-muted)] sm:text-xl">
    //       We design footwear and experiences that feel effortless—blending{" "}
    //       <span className="font-semibold text-[var(--color-primary)]">
    //         performance, comfort, and modern style
    //       </span>{" "}
    //       for people who move through life with intention.
    //     </p>
    //   </div>
    // </section>
  );
}
