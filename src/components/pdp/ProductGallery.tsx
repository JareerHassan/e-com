"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  images: string[];
  productName: string;
};

export function ProductGallery({ images, productName }: Props) {
  const [active, setActive] = useState(0);
  const main = images[active] ?? images[0];

  return (
    <div className="space-y-4">
      <div className="group relative aspect-square overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-muted-bg)] shadow-[var(--shadow-card)] sm:aspect-[4/5] lg:aspect-square">
        <Image
          key={main}
          src={main}
          alt={productName}
          fill
          priority
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-thin sm:flex-wrap sm:overflow-visible">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-[var(--radius-lg)] border-2 transition-all duration-200 sm:h-24 sm:w-24 ${
                i === active
                  ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/25"
                  : "border-[var(--color-border)] hover:border-[var(--color-primary)]/50"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover"
                sizes="96px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
