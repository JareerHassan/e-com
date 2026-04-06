"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=320&q=80";

type FullScreenLoaderProps = {
  /** When false, fades out then calls onExitComplete */
  visible: boolean;
  onExitComplete?: () => void;
  productImageSrc?: string;
  productAlt?: string;
};

/**
 * Full-screen brand loader: gradient ring + product image + label.
 * Pair with AppInitialLoader for first paint, or control `visible` yourself.
 */
export function FullScreenLoader({
  visible,
  onExitComplete,
  productImageSrc = DEFAULT_IMAGE,
  productAlt = "Featured product",
}: FullScreenLoaderProps) {
  const completedRef = useRef(false);

  const handleTransitionEnd = useCallback(
    (e: React.TransitionEvent<HTMLDivElement>) => {
      if (e.target !== e.currentTarget) return;
      if (e.propertyName !== "opacity" || visible || completedRef.current) return;
      completedRef.current = true;
      onExitComplete?.();
    },
    [visible, onExitComplete]
  );

  useEffect(() => {
    if (visible) completedRef.current = false;
  }, [visible]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy={visible}
      aria-hidden={!visible}
      onTransitionEnd={handleTransitionEnd}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--color-bg)] transition-opacity duration-500 ease-out motion-reduce:transition-none ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="animate-loader-entrance motion-reduce:animate-none flex flex-col items-center px-6">
        <div className="relative mx-auto h-[96px] w-[96px] sm:h-[128px] sm:w-[128px] lg:h-[152px] lg:w-[152px]">
          <div
            className="pointer-events-none absolute inset-0 -z-10 scale-125 rounded-full bg-[var(--color-primary)]/25 blur-2xl motion-reduce:opacity-40"
            aria-hidden
          />
          <div
            className="absolute inset-0 animate-loader-ring rounded-full bg-[conic-gradient(from_0deg,var(--color-primary),var(--color-primary-end),var(--color-primary))] p-[3px] shadow-[0_16px_48px_rgba(255,62,144,0.18)] motion-reduce:animate-none"
            aria-hidden
          >
            <div className="h-full w-full rounded-full bg-[var(--color-bg)]" />
          </div>
          <div className="absolute inset-[7px] z-10 overflow-hidden rounded-full bg-[var(--color-muted-bg)] shadow-[0_8px_32px_rgba(0,0,0,0.08)] sm:inset-[9px] lg:inset-[10px]">
            <div className="animate-loader-product relative h-full w-full motion-reduce:animate-none">
              <Image
                src={productImageSrc}
                alt={productAlt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 96px, (max-width: 1024px) 128px, 152px"
                priority
              />
            </div>
          </div>
          <div
            className="pointer-events-none absolute -bottom-2 left-1/2 z-0 h-4 w-[58%] -translate-x-1/2 rounded-[100%] bg-black/[0.07] blur-md"
            aria-hidden
          />
        </div>

        <p className="mt-8 text-center text-sm font-medium tracking-wide text-[var(--color-primary)] sm:text-base">
          Loading your experience...
        </p>
      </div>
    </div>
  );
}

type AppInitialLoaderProps = {
  children: ReactNode;
  /** Minimum time the loader stays visible (ms) for a smooth reveal */
  minVisibleMs?: number;
};

/**
 * Shows the full-screen loader until `window` load + minimum duration, then fades out.
 */
export function AppInitialLoader({
  children,
  minVisibleMs = 720,
}: AppInitialLoaderProps) {
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);
  const startedAt = useRef<number | null>(null);

  useEffect(() => {
    startedAt.current = performance.now();
    let timeoutId: number | undefined;

    const hide = () => {
      const start = startedAt.current ?? performance.now();
      const elapsed = performance.now() - start;
      const wait = Math.max(0, minVisibleMs - elapsed);
      timeoutId = window.setTimeout(() => setVisible(false), wait);
    };

    if (document.readyState === "complete") {
      hide();
    } else {
      window.addEventListener("load", hide, { once: true });
    }

    return () => {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      window.removeEventListener("load", hide);
    };
  }, [minVisibleMs]);

  return (
    <>
      {children}
      {mounted && (
        <FullScreenLoader
          visible={visible}
          onExitComplete={() => setMounted(false)}
        />
      )}
    </>
  );
}

/** Alias for `FullScreenLoader` (Loader.jsx-style name). */
export { FullScreenLoader as Loader };
