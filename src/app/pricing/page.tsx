import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FinalCTA from "@/components/FinalCTA";
import PricingCTA from "@/components/PricingCTA";

export const metadata: Metadata = {
  title: "Pricing — RingHost",
  description:
    "One flat monthly price for RingHost's phone AI, booking widget, and dashboard — no per-cover fees. New restaurants get 20% off the Basic plan.",
};

export default function PricingPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden">
          <div className="hero-aurora">
            <div className="hero-aurora__grain" />
          </div>
          <div className="relative mx-auto max-w-5xl px-6 pb-20 pt-24 text-center lg:px-8 lg:pt-32">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" />
              20% off the Basic plan for new restaurants
            </p>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
              One flat price.
              <br />
              No per-cover fees.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-white/70">
              Whether you book 20 tables a night or 200, the price stays the
              same — and right now, new restaurants get 20% off the Basic
              plan for their first months on RingHost.
            </p>
          </div>
        </section>

        <PricingCTA />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
