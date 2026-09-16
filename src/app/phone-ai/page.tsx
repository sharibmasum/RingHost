import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FinalCTA from "@/components/FinalCTA";
import FeatureSection from "@/components/FeatureSection";
import PhoneAIMock from "@/components/PhoneAIMock";
import HowItWorks from "@/components/HowItWorks";

export const metadata: Metadata = {
  title: "Phone AI — RingHost",
  description:
    "RingHost's AI host answers every inbound call, 24 hours a day, and books the table itself — tuned to your restaurant's hours, menu, and policies.",
};

const phoneIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M6 3.5C6 2.7 6.7 2 7.5 2h2.6c.7 0 1.3.5 1.5 1.1l1 3.2c.2.6 0 1.3-.5 1.7L10.6 9.4c1.2 2.4 3.1 4.3 5.5 5.5l1.4-1.5c.4-.5 1.1-.7 1.7-.5l3.2 1c.6.2 1.1.8 1.1 1.5v2.6c0 .8-.7 1.5-1.5 1.5C12.9 19.5 4.5 11.1 4.5 5 4.5 4.2 5.2 3.5 6 3.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

export default function PhoneAIPage() {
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
              Phone AI
            </p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
              Every call answered.
              <br />
              Every single day.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-white/70">
              RingHost picks up every inbound call around the clock and
              responds to guests instantly — no busy signal, no voicemail.
              It&apos;s trained on your restaurant&apos;s own hours, menu, and
              policies, so it sounds like your team, not a generic script.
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

        <FeatureSection
          icon={phoneIcon}
          heading="An AI host that answers every call."
          description="When a table's on a run or the line's already busy, RingHost's AI host picks up, knows your hours and menu, and books straight into the same system your front desk uses — no lost leads, no voicemail."
          mockup={<PhoneAIMock />}
        />

        <div id="how-it-works">
          <HowItWorks />
        </div>
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
