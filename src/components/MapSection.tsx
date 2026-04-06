export function MapSection() {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-muted-bg)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-[family-name:var(--font-heading)] text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
          Visit our showroom
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-center text-sm text-[var(--color-text-muted)]">
          120 Hudson Street, Suite 400 — New York, NY 10013
        </p>
        <div className="mt-8 overflow-hidden rounded-[var(--radius-xl)] shadow-[var(--shadow-card)]">
          <iframe
            title="Lumina location map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.4669999472906!2d-74.00893092346698!3d40.72328837139382!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2598b988b1737%3A0xad1f01e58801eab4!2sHudson%20St%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
            className="aspect-[16/10] min-h-[280px] w-full border-0 sm:min-h-[360px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
