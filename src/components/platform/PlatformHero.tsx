export default function PlatformHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-aurora hero-aurora--warm">
        <div className="hero-aurora__grain" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 pb-20 pt-24 text-center lg:px-8 lg:pt-32">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
          Platform
        </p>
        <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
          Every call answered.
          <br />
          Every table filled.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/70">
          One platform behind the phone AI, the booking widget, and the
          dashboard your staff already use — built so nothing about a
          reservation ever falls through the cracks.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="/#get-started"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0b0c0f] transition hover:bg-white/90"
          >
            Get started
          </a>
          <a
            href="#how-it-works"
            className="rounded-full border border-white/15 bg-black/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-black/50"
          >
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
}
