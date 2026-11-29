"use client";

import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        await fetch("/api/admin/logout", { method: "POST" });
        router.refresh();
      }}
      className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-stone hover:text-charcoal"
    >
      Sign out
    </button>
  );
}
