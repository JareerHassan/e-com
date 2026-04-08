import { HeroBreadcrumb } from "../components/Breadcrumb";


export function ContactHeroSection() {
  return (
    <>
     <HeroBreadcrumb
        bgImage="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fHNob2VzfGVufDB8fDB8fHww"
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
    // <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-16 sm:py-20">
    //   <div
    //     className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-15%,rgba(255,62,144,0.14),transparent)]"
    //     aria-hidden
    //   />
    //   <div
    //     className="pointer-events-none absolute inset-0 opacity-[0.35]"
    //     style={{
    //       backgroundImage:
    //         "url(https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80)",
    //       backgroundSize: "cover",
    //       backgroundPosition: "center",
    //     }}
    //     aria-hidden
    //   />
    //   <div className="absolute inset-0 bg-gradient-to-b from-white/93 via-white/90 to-white" aria-hidden />

    //   <div className="relative mx-auto max-w-3xl text-center">
    //     <h1 className="animate-fade-in font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-[var(--color-text)] sm:text-5xl">
    //       Contact Us
    //     </h1>
    //     <p className="animate-fade-in mt-4 text-lg leading-[var(--line-relaxed)] text-[var(--color-text-muted)] sm:text-xl">
    //       We&apos;d love to hear from you
    //     </p>
    //   </div>
    // </section>
  );
}
