const bullets = [
  "Booking widget for your own website",
  "Unified dashboard for phone + widget reservations",
  "AI phone host with conditional call forwarding",
  "Guest CRM, waitlist, and review requests included",
];

export default function PricingCTA() {
  return (
    <section id="pricing" className="bg-[#f5f5f2] py-24">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/40">
          What&apos;s included
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-black sm:text-4xl">
          The Basic plan, at 20% off right now.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-black/60">
          We&apos;re onboarding restaurants one at a time in London, Ontario
          right now — talk to us and we&apos;ll set the whole thing up with
          you in person, discount included.
        </p>

        <ul className="mx-auto mt-8 flex max-w-md flex-col gap-2 text-left">
          {bullets.map((b) => (
            <li key={b} className="flex items-center gap-3 text-sm text-black/70">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/30 text-emerald-700">
                ✓
              </span>
              {b}
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <a
            href="#contact-sales"
            className="inline-block rounded-full bg-[#0b0c0f] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0b0c0f]/85"
          >
            Talk to us about pricing
          </a>
        </div>
      </div>
    </section>
  );
}
