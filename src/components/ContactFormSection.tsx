"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";

type FieldErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

export function ContactFormSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState(false);

  function validate(): boolean {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    if (!subject.trim()) next.subject = "Please enter a subject.";
    if (!message.trim()) next.message = "Please enter a message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSent(true);
    setErrors({});
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    window.setTimeout(() => setSent(false), 5000);
  }

  const inputClass =
    "w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-[var(--color-text)] outline-none transition-colors placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/25";

  return (
    <section
      id="contact-form"
      className="border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
            Send a message
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Get in touch
          </h2>
          <p className="mt-3 text-[var(--color-text-muted)]">
            Fill out the form and our team will get back to you shortly.
          </p>

          <form onSubmit={onSubmit} className="mt-8 space-y-5" noValidate>
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "err-name" : undefined}
              />
              {errors.name && (
                <p id="err-name" className="mt-1.5 text-sm text-red-600">
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "err-email" : undefined}
              />
              {errors.email && (
                <p id="err-email" className="mt-1.5 text-sm text-red-600">
                  {errors.email}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={inputClass}
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? "err-subject" : undefined}
              />
              {errors.subject && (
                <p id="err-subject" className="mt-1.5 text-sm text-red-600">
                  {errors.subject}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`${inputClass} min-h-[140px] resize-y`}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "err-message" : undefined}
              />
              {errors.message && (
                <p id="err-message" className="mt-1.5 text-sm text-red-600">
                  {errors.message}
                </p>
              )}
            </div>
            <button
              type="submit"
              className="btn-gradient w-full rounded-full py-3.5 text-base font-semibold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] sm:w-auto sm:min-w-[200px] sm:px-10"
            >
              Send message
            </button>
            {sent && (
              <p className="text-sm font-medium text-[var(--color-primary)]" role="status">
                Thanks—your message has been sent. We’ll be in touch soon.
              </p>
            )}
          </form>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-muted-bg)] shadow-[var(--shadow-card)] lg:aspect-auto lg:min-h-[520px]">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85"
            alt="Lumina customer care workspace"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" aria-hidden />
        </div>
      </div>
    </section>
  );
}
