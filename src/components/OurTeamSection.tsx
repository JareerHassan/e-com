import Image from "next/image";

const team = [
  {
    name: "Sofia Reyes",
    role: "Founder & Creative Director",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    linkedin: "#",
    x: "#",
  },
  {
    name: "James Okonkwo",
    role: "Head of Product",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    linkedin: "#",
    x: "#",
  },
  {
    name: "Nina Park",
    role: "Sustainability Lead",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    linkedin: "#",
    x: "#",
  },
  {
    name: "Alex Morgan",
    role: "Customer Experience",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    linkedin: "#",
    x: "#",
  },
];

export function OurTeamSection() {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
            Meet the team
          </h2>
          <p className="mt-3 text-base text-[var(--color-text-muted)]">
            The people shaping product, community, and care at Lumina.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <article
              key={member.name}
              className="group text-center transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative mx-auto aspect-square max-w-[280px] overflow-hidden rounded-[var(--radius-xl)] shadow-[var(--shadow-card)] transition-shadow duration-300 group-hover:shadow-[var(--shadow-card-hover)]">
                <Image
                  src={member.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
              </div>
              <h3 className="mt-4 font-semibold text-[var(--color-text)]">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                {member.role}
              </p>
              <div className="mt-3 flex justify-center gap-3">
                <a
                  href={member.linkedin}
                  className="text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)]"
                  aria-label={`${member.name} on LinkedIn`}
                >
                  <LinkedInIcon />
                </a>
                <a
                  href={member.x}
                  className="text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)]"
                  aria-label={`${member.name} on X`}
                >
                  <XIcon />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LinkedInIcon() {
  return (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
