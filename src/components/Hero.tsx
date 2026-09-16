import CallDemo from "./CallDemo";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="hero-aurora">
        <div className="hero-aurora__grain" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-20 lg:px-8 lg:pt-28">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-mint" />
            The AI superhost for restaurants
          </p>

          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Every call answered.
            <br />
            Day or night.
          </h1>

          <p className="mt-4 max-w-lg text-sm text-white/60">
            No busy signal, no voicemail, no missed
            table. It&apos;s trained on your hours, your menu, and your
            policies, so it sounds like your restaurant. 
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#get-started"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0b0c0f] transition hover:bg-white/90"
            >
              Get started
            </a>
            <a
              href="#contact-sales"
              className="rounded-full border border-white/15 bg-black/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-black/50"
            >
              Contact sales
            </a>
          </div>
        </div>

        <div className="mt-14">
          <CallDemo />
        </div>
      </div>
    </section>
  );
}
