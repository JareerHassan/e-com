"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/#home", label: "Home", sectionId: "home" as const },
  { href: "/mens", label: "Men", sectionId: null },
  { href: "/womens", label: "Women", sectionId: null },
  { href: "/sales", label: "Sales", sectionId: null },
  { href: "/about", label: "About", sectionId: null },
  { href: "/faq", label: "FAQ", sectionId: null },
  { href: "/contact", label: "Contact", sectionId: null },
] as const;

const sectionOrder = [
  "home",
  "mens",
  "womens",
  "banner",
  "features",
  "testimonials",
  "newsletter",
] as const;

const sectionToHash: Record<(typeof sectionOrder)[number], string> = {
  home: "#home",
  mens: "#mens",
  womens: "#womens",
  banner: "#banner",
  features: "#features",
  testimonials: "#testimonials",
  newsletter: "#newsletter",
};

export function Header() {
  const pathname = usePathname();
  const { itemCount, setCartOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollHash, setScrollHash] = useState("#home");

  const handleScroll = useCallback(() => {
    if (pathname !== "/") return;
    const scrollY = window.scrollY + 100;
    for (let i = sectionOrder.length - 1; i >= 0; i--) {
      const id = sectionOrder[i];
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollY) {
        setScrollHash(sectionToHash[id]);
        break;
      }
    }
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;
    const t = window.setTimeout(handleScroll, 0);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname, handleScroll]);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function isNavActive(href: string) {
    if (href === "/about") return pathname === "/about";
    if (href === "/faq") return pathname === "/faq";
    if (href === "/contact") return pathname === "/contact";
    if (href === "/sales") return pathname === "/sales";
    if (href === "/womens") return pathname === "/womens";
    if (href === "/mens") return pathname === "/mens";
    if (pathname !== "/") return false;
    if (href === "/#home") return scrollHash === "#home";
    const hash = href.includes("#") ? href.slice(href.indexOf("#")) : "";
    return hash !== "" && scrollHash === hash;
  }

  return (
    <header
      className="sticky top-0 z-40 w-full border-b border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur-md"
      style={{ boxShadow: "var(--shadow-header)" }}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center text-xl font-bold tracking-tight"
        >
          <span className="text-gradient">LUMINA</span>
        </Link>

        <nav className="hidden min-w-0 flex-1 justify-center gap-0.5 md:flex lg:gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const active = isNavActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                data-active={active ? "true" : "false"}
                className={`nav-link-underline relative whitespace-nowrap px-2 py-2 text-xs font-medium transition-colors lg:px-3 lg:text-sm ${
                  active
                    ? "text-[var(--color-primary)]"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
          <Link
            href="/cart"
            className="hidden rounded-full px-3 py-2 text-xs font-semibold text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)] sm:inline"
          >
            Cart
          </Link>
          <Link
            href="/dashboard"
            className="hidden rounded-full px-3 py-2 text-xs font-semibold text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)] md:inline"
          >
            Account
          </Link>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text)] transition-transform hover:scale-105 md:h-10 md:w-10"
            aria-label="Open cart"
          >
            <CartIcon className="h-6 w-6 md:h-5 md:w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-primary)] px-1 text-xs font-semibold text-white">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-lg md:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <CloseIcon className="h-6 w-6" />
            ) : (
              <MenuIcon className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-x-0 top-[57px] z-30 max-h-[calc(100vh-57px)] overflow-y-auto border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-4 shadow-lg transition-all duration-300 md:hidden ${
          mobileOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={`m-${link.label}`}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                isNavActive(link.href)
                  ? "bg-[var(--color-muted-bg)] text-[var(--color-primary)]"
                  : "text-[var(--color-text)] hover:bg-[var(--color-muted-bg)] hover:text-[var(--color-primary)]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--color-border)] pt-4">
          <Link
            href="/cart"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-muted-bg)]"
          >
            Cart
          </Link>
          <Link
            href="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-muted-bg)]"
          >
            Account
          </Link>
        </div>
        <div className="mt-4 flex items-center gap-3 border-t border-[var(--color-border)] pt-4">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
            <Image
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&q=80"
              alt=""
              fill
              className="object-cover"
              sizes="56px"
            />
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--color-text)]">
              Quick cart
            </p>
            <button
              type="button"
              onClick={() => {
                setCartOpen(true);
                setMobileOpen(false);
              }}
              className="text-sm text-[var(--color-primary)]"
            >
              View bag ({itemCount})
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

function CartIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.118 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
      />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
