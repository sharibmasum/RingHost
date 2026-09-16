import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FinalCTA from "@/components/FinalCTA";
import FeatureGrid from "@/components/FeatureGrid";

export const metadata: Metadata = {
  title: "Features — RingHost",
  description:
    "Everything RingHost includes for independent restaurants — deposits, waitlists, review requests, a guest CRM, and one flat price.",
};

export default function FeaturesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden">
          <div className="hero-aurora">
            <div className="hero-aurora__grain" />
          </div>
          <div className="relative mx-auto max-w-5xl px-6 pb-20 pt-24 text-center lg:px-8 lg:pt-32">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
              Features
            </p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
              Everything included.
              <br />
              Nothing per-cover.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-white/70">
              Deposits, waitlists, review requests, and a guest CRM — built
              for how independent restaurants actually run, all under one
              flat monthly price.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="/#get-started"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0b0c0f] transition hover:bg-white/90"
              >
                Get started
              </a>
              <a
                href="/pricing"
                className="rounded-full border border-white/15 bg-black/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-black/50"
              >
                See pricing
              </a>
            </div>
          </div>
        </section>

        <FeatureGrid />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
