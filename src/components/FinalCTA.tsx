export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#0b0c0f] py-24">
      <div className="hero-aurora opacity-60">
        <div className="hero-aurora__grain" />
      </div>
      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Stop losing tables to a busy signal.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-white/70">
          Free first month for pilot restaurants — we&apos;ll set up your
          call forwarding in person and tune the AI host to your menu and
          hours.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            id="get-started"
            href="#contact-sales"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0b0c0f] transition hover:bg-white/90"
          >
            Get started
          </a>
          <a
            id="contact-sales"
            href="mailto:hello@ringhost.ai"
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Contact sales
          </a>
        </div>
      </div>
    </section>
  );
}
