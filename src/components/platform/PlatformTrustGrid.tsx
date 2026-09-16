const items = [
  {
    title: "Dedicated onboarding",
    description: "We set up your call forwarding in person and tune the AI host to your menu and hours.",
  },
  {
    title: "PCI-compliant payments",
    description: "No-show deposits run through Stripe — RingHost never stores card details itself.",
  },
  {
    title: "Your data stays yours",
    description: "No diner marketplace and no cross-restaurant data sharing. Guest info belongs to you.",
  },
  {
    title: "Human backup, always",
    description: "Staff can pick up, override, or take over any call the AI is handling, any time.",
  },
  {
    title: "Works with what you have",
    description: "No new hardware, no POS replacement — RingHost sits alongside your existing setup.",
  },
  {
    title: "Built to grow with you",
    description: "Start with one line and one location; the same dashboard scales to a multi-location group.",
  },
];

export default function PlatformTrustGrid() {
  return (
    <section className="bg-[#f5f5f2] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/40">
          Built to be trusted
        </p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight text-black sm:text-4xl">
          Everything a restaurant needs to hand off the phone.
        </h2>

        <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.title}>
              <h3 className="font-medium text-black">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-black/60">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
