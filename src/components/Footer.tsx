const columns = [
  {
    title: "Product",
    links: [
      { label: "Phone AI", href: "/phone-ai" },
      { label: "Platform", href: "/platform" },
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "mailto:hello@ringhost.ai" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0b0c0f] pt-16">
      <div className="mx-auto max-w-7xl px-6 pb-10 lg:px-8">
        <div className="flex flex-col justify-between gap-12 sm:flex-row">
          <div>
            <div className="flex items-center gap-2">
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
            </div>
            <p className="mt-4 max-w-xs text-sm text-white/40">
              Phone AI, a booking widget, and one dashboard for independent
              restaurants — starting in London, Ontario.
            </p>
          </div>

          <div className="flex gap-16">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="text-sm text-white/60 transition hover:text-white">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} RingHost. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-white/40">
            <a href="#" className="transition hover:text-white/70">
              Privacy Policy
            </a>
            <a href="#" className="transition hover:text-white/70">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
