import Link from "next/link";

const navLinks = [
  { label: "Platform", href: "/platform" },
  { label: "Phone AI", href: "/phone-ai" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mint">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 3.5C6 2.7 6.7 2 7.5 2h2.6c.7 0 1.3.5 1.5 1.1l1 3.2c.2.6 0 1.3-.5 1.7L10.6 9.4c1.2 2.4 3.1 4.3 5.5 5.5l1.4-1.5c.4-.5 1.1-.7 1.7-.5l3.2 1c.6.2 1.1.8 1.1 1.5v2.6c0 .8-.7 1.5-1.5 1.5C12.9 19.5 4.5 11.1 4.5 5 4.5 4.2 5.2 3.5 6 3.5Z"
                fill="#06070a"
              />
            </svg>
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-black">
            RingHost
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-black/70 transition hover:text-black"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden rounded-full bg-black/5 px-4 py-2 text-sm font-medium text-black transition hover:bg-black/10 sm:inline-block"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-[#0b0c0f] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#0b0c0f]/85"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
