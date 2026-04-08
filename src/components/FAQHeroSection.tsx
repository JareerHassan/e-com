import { HeroBreadcrumb } from "../components/Breadcrumb";


export function FAQHeroSection() {
  return (
    <>
      <HeroBreadcrumb
        bgImage="https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHNob2VzfGVufDB8fDB8fHww"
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
    //     className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-20%,rgba(255,62,144,0.12),transparent)]"
    //     aria-hidden
    //   />
    //   <div
    //     className="pointer-events-none absolute inset-0 opacity-[0.06]"
    //     style={{
    //       backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ff3e90' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
    //     }}
    //     aria-hidden
    //   />
    //   <div className="relative mx-auto max-w-3xl text-center">
    //     <h1 className="animate-fade-in font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-[var(--color-text)] sm:text-5xl">
    //       Frequently Asked Questions
    //     </h1>
    //     <p className="animate-fade-in mt-4 text-lg leading-[var(--line-relaxed)] text-[var(--color-text-muted)] sm:text-xl">
    //       Find answers to common questions about orders, shipping, returns, and
    //       more—search or browse by topic below.
    //     </p>
    //   </div>
    // </section>
  );
}
