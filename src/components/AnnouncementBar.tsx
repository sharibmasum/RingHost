"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AnnouncementBar() {
  const pathname = usePathname();

  if (pathname?.startsWith("/dashboard")) {
    return null;
  }

  return (
    <div className="bg-[#0b0c0f] px-6 py-2.5 text-center text-xs font-medium text-white/80">
      Launch pricing is here — new restaurants get 20% off the Basic plan.{" "}
      <Link
        href="/pricing"
        className="font-semibold text-mint underline underline-offset-2 transition hover:text-mint/80"
      >
        See pricing →
      </Link>
    </div>
  );
}
