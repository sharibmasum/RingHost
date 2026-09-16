import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FinalCTA from "@/components/FinalCTA";
import PlatformHero from "@/components/platform/PlatformHero";
import PlatformIntro from "@/components/platform/PlatformIntro";
import PlatformTrustGrid from "@/components/platform/PlatformTrustGrid";
import ScrollFeatureSpy, { type SpyFeature } from "@/components/platform/ScrollFeatureSpy";
import InstantPickupVisual from "@/components/platform/visuals/InstantPickupVisual";
import VoiceToneVisual from "@/components/platform/visuals/VoiceToneVisual";
import LiveAvailabilityVisual from "@/components/platform/visuals/LiveAvailabilityVisual";
import KnowledgeBaseVisual from "@/components/platform/visuals/KnowledgeBaseVisual";
import TelephonyVisual from "@/components/platform/visuals/TelephonyVisual";
import ReliabilityVisual from "@/components/platform/visuals/ReliabilityVisual";

export const metadata: Metadata = {
  title: "Platform — RingHost",
  description:
    "How RingHost's AI phone host, booking widget, and dashboard work together to answer every call and fill every table.",
};

function Icon({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const features: SpyFeature[] = [
  {
    label: "Instant pickup",
    icon: <Icon d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />,
    eyebrow: "Speed",
    heading: "Answered before the second ring.",
    description:
      "RingHost picks up the moment a call is busy or unanswered — diners never hit voicemail, and you never find out about a missed table after the fact.",
    linkLabel: "See the phone AI",
    visual: <InstantPickupVisual />,
  },
  {
    label: "Natural conversation",
    icon: <Icon d="M8 10h.01M12 10h.01M16 10h.01M21 12a9 9 0 1 1-4.06-7.52L21 3l-1.5 4.5A8.96 8.96 0 0 1 21 12Z" />,
    eyebrow: "Voice",
    heading: "Sounds like your restaurant, not a robot.",
    description:
      "Tone, pacing, and even bilingual greetings are tuned per restaurant, so the AI host feels like an extension of your front desk rather than an obvious script.",
    linkLabel: "Hear a sample call",
    visual: <VoiceToneVisual />,
  },
  {
    label: "Live availability",
    icon: <Icon d="M4 6h16M4 12h16M4 18h10" />,
    eyebrow: "Booking",
    heading: "Checks real tables, not a guess.",
    description:
      "Every call is grounded in your actual availability and writes straight into the same reservations table as your booking widget — no double-booking, no relaying by hand.",
    linkLabel: "See the tools",
    visual: <LiveAvailabilityVisual />,
  },
  {
    label: "Trained on your menu",
    icon: <Icon d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 4.5v15Z" />,
    eyebrow: "Knowledge",
    heading: "Knows your hours, menu, and policies.",
    description:
      "Hours, seating limits, deposit rules, and menu context are pulled from your restaurant's own profile — not a generic script written for any restaurant.",
    linkLabel: "See a restaurant profile",
    visual: <KnowledgeBaseVisual />,
  },
  {
    label: "Your existing number",
    icon: <Icon d="M6 3.5C6 2.7 6.7 2 7.5 2h2.6c.7 0 1.3.5 1.5 1.1l1 3.2c.2.6 0 1.3-.5 1.7L10.6 9.4c1.2 2.4 3.1 4.3 5.5 5.5l1.4-1.5c.4-.5 1.1-.7 1.7-.5l3.2 1c.6.2 1.1.8 1.1 1.5v2.6c0 .8-.7 1.5-1.5 1.5C12.9 19.5 4.5 11.1 4.5 5 4.5 4.2 5.2 3.5 6 3.5Z" />,
    eyebrow: "Telephony",
    heading: "No new hardware, no new number.",
    description:
      "A one-time conditional call-forwarding toggle with your carrier or VoIP provider is all it takes — the number on your door and your Google listing never changes.",
    linkLabel: "See how forwarding works",
    visual: <TelephonyVisual />,
  },
  {
    label: "Reliable by design",
    icon: <Icon d="M8.5 8.5a5 5 0 0 1 7 0M5.5 5.5a9 9 0 0 1 13 0M12 17.5v.01" />,
    eyebrow: "Uptime",
    heading: "Built so a busy night never means a busy line.",
    description:
      "The AI host is the fallback for the calls your staff can't take — not a replacement for them. If it can't help, the call can still ring through to your team.",
    linkLabel: "See the infrastructure",
    visual: <ReliabilityVisual />,
  },
];

export default function PlatformPage() {
  return (
    <>
      <Header />
      <main>
        <PlatformHero />
        <div id="how-it-works" className="bg-white">
          <PlatformIntro />
          <div className="mx-auto max-w-7xl px-6 pb-24 pt-8 lg:px-8">
            <ScrollFeatureSpy features={features} />
          </div>
        </div>
        <PlatformTrustGrid />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
