"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface BreadcrumbItem {
    name: string;
    href?: string;
}

interface HeroBreadcrumbProps {
    items: BreadcrumbItem[];
    title: string;
    subtitle?: string;
    description?: string;
    bgImage: string;
  
}

export function HeroBreadcrumb({
    items,
    title,
    subtitle,
    description,
    bgImage,
   
}: HeroBreadcrumbProps) {
    const [parallax, setParallax] = useState(0);
    const heroRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const onScroll = () => {
            if (!heroRef.current) return;
            const rect = heroRef.current.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) return;
            const y = Math.min(window.scrollY, 400);
            setParallax(y * 0.08);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <section
            ref={heroRef}
            className="relative min-h-[72vh] w-full overflow-hidden sm:min-h-[78vh]"
        >
            {/* Background Image */}
            <div
                className="absolute inset-0 will-change-transform"
                style={{ transform: `translateY(${parallax}px)` }}
            >
                <Image
                    src={bgImage}
                    alt={title}
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/30" aria-hidden />
            </div>

            {/* Content */}
            <div className="relative z-10 mx-auto flex min-h-[50vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">


                {/* Title */}
                <h1 className="animate-fade-in-up font-[family-name:var(--font-heading)] text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    {title}
                    {subtitle && <span className="mt-1 block text-white">{subtitle}</span>}
                </h1>

                {/* Description */}
                {description && (
                    <p className="animate-fade-in mt-5 max-w-lg text-lg leading-[var(--line-relaxed)] text-white/90">
                        {description}
                    </p>
                )}

            </div>
        </section>
    );
}