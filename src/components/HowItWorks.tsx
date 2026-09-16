const steps = [
  {
    step: "01",
    title: "Keep your number, keep your phone",
    description:
      "No new hardware and no porting. You flip on conditional call forwarding — a one-time toggle with your carrier or VoIP provider.",
  },
  {
    step: "02",
    title: "RingHost picks up what staff can't",
    description:
      "When a line is busy or rings out unanswered, the call forwards to RingHost's AI host, which already knows your hours, tables, and menu.",
  },
  {
    step: "03",
    title: "It books straight into your dashboard",
    description:
      "The reservation lands in the same shared table as your widget bookings — no double entry, no separate system to check.",
  },
];

export default function HowItWorks() {
  return (
    <section id="phone-ai-how" className="bg-[#0b0c0f] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">
          Phone AI
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Works with the number you already have.
        </h2>

        <div className="mt-14 grid gap-10 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="border-t border-white/10 pt-6">
              <span className="font-display text-sm text-mint">{s.step}</span>
              <h3 className="mt-3 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
