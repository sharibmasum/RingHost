import Link from "next/link";
import type { ReactNode } from "react";

export default function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#0b0c0f]">
      <div className="flex w-full flex-col justify-center px-6 py-16 lg:w-1/2 lg:px-16">
        <div className="mx-auto w-full max-w-sm">
          <Link href="/" className="mb-10 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 3.5C6 2.7 6.7 2 7.5 2h2.6c.7 0 1.3.5 1.5 1.1l1 3.2c.2.6 0 1.3-.5 1.7L10.6 9.4c1.2 2.4 3.1 4.3 5.5 5.5l1.4-1.5c.4-.5 1.1-.7 1.7-.5l3.2 1c.6.2 1.1.8 1.1 1.5v2.6c0 .8-.7 1.5-1.5 1.5C12.9 19.5 4.5 11.1 4.5 5 4.5 4.2 5.2 3.5 6 3.5Z"
                  fill="#06070a"
                />
              </svg>
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-white">
              RingHost
            </span>
          </Link>

          <h1 className="font-display text-2xl font-semibold tracking-tight text-white">
            {title}
          </h1>
          <p className="mt-2 text-sm text-white/50">{subtitle}</p>

          <div className="mt-8">{children}</div>
        </div>
      </div>

      <div className="relative hidden w-1/2 overflow-hidden lg:flex lg:items-center lg:justify-center">
        <div className="hero-aurora">
          <div className="hero-aurora__grain" />
        </div>
        <div className="dot-grid absolute inset-0" />

        <div className="relative mx-16 max-w-md rounded-2xl border border-white/10 bg-black/40 p-8 backdrop-blur-md">
          <p className="text-lg font-medium leading-snug text-white">
            &ldquo;We used to lose a table every busy Friday to a call nobody
            could pick up. RingHost answers every time — it&apos;s like
            hiring a host who never clocks out.&rdquo;
          </p>
          <div className="mt-6">
            <p className="text-sm font-semibold text-white">Maria Novak</p>
            <p className="text-sm text-white/50">
              Owner, Rosalind&apos;s Kitchen
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
