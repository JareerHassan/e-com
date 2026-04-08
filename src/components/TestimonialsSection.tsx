"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";

const reviews = [
  {
    name: "Aisha Khan",
    role: "Marathon Runner",
    company: "Nike Trail Team",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    text: "Most comfortable trainers I’ve owned. The cushion feels plush without being bulky—perfect for long training blocks and recovery runs alike.",
    rating: 5,
  },
  {
    name: "Marcus Chen",
    role: "Lead Designer",
    company: "Studio Linear",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    text: "Clean silhouette, premium materials, and they still look new after months of daily wear. A rare intersection of form and function.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Fitness Coach",
    company: "Equinox",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    text: "My clients ask about them constantly. Great grip, true to size, and the checkout experience was seamless. Highly recommended.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleSetIndex = useCallback((newIndex: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setIndex(newIndex);
      setIsTransitioning(false);
    }, 300);
  }, []);

  const next = useCallback(() => {
    handleSetIndex((index + 1) % reviews.length);
  }, [index, handleSetIndex]);

  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, [next]);

  const r = reviews[index];

  return (
    <section className="bg-[var(--color-bg)] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:items-center lg:gap-x-16">
          
          {/* Left Side: Branding & Context */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="h-px w-8 bg-[var(--color-primary)]"></span>
              <span className="text-sm font-bold tracking-widest uppercase text-[var(--color-primary)]">
                Voice of the Community
              </span>
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl">
              Trusted by the world&apos;s most dedicated athletes.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[var(--color-text-muted)] max-w-md">
              We don&apos;t just make gear; we power ambitions. See how our community is performing in the wild.
            </p>
            
            {/* Nav Controls moved to left for desktop "Dashboard" feel */}
            <div className="mt-10 hidden lg:flex items-center gap-4">
              <NavButton onClick={() => handleSetIndex((index - 1 + reviews.length) % reviews.length)} direction="left" />
              <div className="flex gap-2 mx-2">
                {reviews.map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-1 transition-all duration-500 rounded-full ${i === index ? 'w-8 bg-[var(--color-primary)]' : 'w-2 bg-[var(--color-border)]'}`} 
                  />
                ))}
              </div>
              <NavButton onClick={next} direction="right" />
            </div>
          </div>

          {/* Right Side: The Featured Testimonial */}
          <div className="relative">
            {/* Background Decorative Quote Mark */}
            <span className="absolute -top-12 -left-8 text-[12rem] font-serif leading-none text-[var(--color-primary)] opacity-[0.08] select-none">
              &ldquo;
            </span>

            <div className={`relative transition-all duration-300 ease-out ${isTransitioning ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'}`}>
              <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg)] p-8 shadow-2xl shadow-black/5 lg:p-12">
                
                <div className="flex items-center gap-1 mb-8">
                  {[...Array(r.rating)].map((_, i) => (
                    <StarIcon key={i} className="h-5 w-5 text-amber-500 fill-current" />
                  ))}
                </div>

                <blockquote className="text-xl font-medium leading-9 text-[var(--color-text)] sm:text-2xl sm:leading-10">
                  {r.text}
                </blockquote>

                <div className="mt-10 flex items-center gap-x-6 border-t border-[var(--color-border)] pt-8">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-[var(--color-bg)] ring-offset-2 ring-offset-[var(--color-primary)]/20">
                    <Image
                      src={r.image}
                      alt={r.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-base font-bold text-[var(--color-text)]">{r.name}</div>
                    <div className="text-sm text-[var(--color-text-muted)]">{r.role} at <span className="text-[var(--color-primary)]">{r.company}</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Controls */}
            <div className="mt-8 flex justify-center gap-4 lg:hidden">
               <NavButton onClick={() => handleSetIndex((index - 1 + reviews.length) % reviews.length)} direction="left" />
               <NavButton onClick={next} direction="right" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function NavButton({ onClick, direction }: { onClick: () => void, direction: 'left' | 'right' }) {
  return (
    <button
      onClick={onClick}
      className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] transition-all hover:bg-[var(--color-text)] hover:text-[var(--color-bg)] hover:scale-105 active:scale-95 shadow-sm"
    >
      {direction === 'left' ? <ChevronLeftIcon /> : <ChevronRightIcon />}
    </button>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>;
}

function ChevronRightIcon() {
  return <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>;
}