"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { CartSidebar } from "@/components/CartSidebar";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { useUser } from "@/context/UserContext";

export function DashboardShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { isLoggedIn } = useUser();
  const [mobileOpen, setMobileOpen] = useState(false);
  /** Avoid redirect UI until session is synced from localStorage (matches SSR tree). */
  const [sessionReady, setSessionReady] = useState(false);

  useEffect(() => {
    queueMicrotask(() => setSessionReady(true));
  }, []);

  useEffect(() => {
    if (!sessionReady || isLoggedIn) return;
    router.replace("/");
  }, [sessionReady, isLoggedIn, router]);

  if (!sessionReady) {
    return <DashboardChrome mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}>{children}</DashboardChrome>;
  }

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-bg)] px-4">
        <p className="text-sm text-[var(--color-text-muted)]">Redirecting…</p>
      </div>
    );
  }

  return (
    <DashboardChrome mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}>{children}</DashboardChrome>
  );
}

type ChromeProps = {
  children: ReactNode;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
};

function DashboardChrome({ children, mobileOpen, setMobileOpen }: ChromeProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
      <Header />
      <div className="flex flex-1 flex-col md:flex-row">
        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-4 py-3 md:hidden">
          <span className="font-[family-name:var(--font-heading)] text-sm font-bold text-[var(--color-text)]">
            My account
          </span>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm font-semibold text-[var(--color-text)]"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
          >
            <IconMenu className="h-5 w-5" />
            Menu
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1">
          {mobileOpen && (
            <div
              role="presentation"
              className="fixed inset-0 z-40 bg-black/40 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
          )}
          <div
            className={`fixed inset-y-0 left-0 z-50 w-[min(100%,280px)] max-w-[85vw] transform border-r border-[var(--color-border)] bg-[var(--color-bg)] shadow-xl transition-transform duration-300 ease-out md:static md:z-0 md:flex md:max-w-none md:translate-x-0 md:shadow-none ${
              mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
            }`}
          >
            <DashboardSidebar onNavigate={() => setMobileOpen(false)} />
          </div>

          <main className="min-h-[60vh] w-full flex-1 px-4 py-8 sm:px-6 lg:px-10">{children}</main>
        </div>
      </div>
      <Footer />
      <CartSidebar />
    </div>
  );
}

function IconMenu({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
  );
}
