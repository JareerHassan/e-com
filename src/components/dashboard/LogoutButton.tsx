"use client";

import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";

type Props = {
  onDone?: () => void;
};

export function LogoutButton({ onDone }: Props) {
  const router = useRouter();
  const { logout } = useUser();

  function handleClick() {
    logout();
    onDone?.();
    router.push("/");
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] px-3 py-3 text-sm font-semibold text-[var(--color-text)] transition-colors hover:bg-[var(--color-muted-bg)] hover:text-[var(--color-primary)]"
    >
      <IconLogout className="h-5 w-5" />
      Logout
    </button>
  );
}

function IconLogout({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"
      />
    </svg>
  );
}
