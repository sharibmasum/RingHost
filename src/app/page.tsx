import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import MissionQuote from "@/components/MissionQuote";
import FeatureSection from "@/components/FeatureSection";
import BookingDashboardMock from "@/components/BookingDashboardMock";
import CTABand from "@/components/CTABand";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const calendarIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <rect x="3.5" y="4.5" width="17" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M3.5 9.5h17M8 2.5v4M16 2.5v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <MissionQuote />

        <FeatureSection
          id="dashboard"
          icon={calendarIcon}
          heading="One dashboard for every reservation."
          description="Phone bookings and widget bookings land in the same shared table, so your host stand always shows the real picture for the night — no separate system to reconcile."
          mockup={<BookingDashboardMock />}
        />

        <CTABand />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
