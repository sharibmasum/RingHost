export default function CTABand() {
  return (
    <section className="bg-mint py-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row lg:px-8">
        <p className="font-display text-lg font-medium text-[#06070a]">
          See it in action
        </p>
        <a
          href="#get-started"
          className="rounded-full bg-[#06070a] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#06070a]/85"
        >
          Book a live walkthrough →
        </a>
      </div>
    </section>
  );
}
