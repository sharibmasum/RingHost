const features = [
  {
    title: "No-show deposits",
    description: "Optional card-on-file deposits via Stripe for larger parties and peak nights.",
  },
  {
    title: "Waitlist & text-back",
    description: "Full tonight? Add walk-ins to a live waitlist and text them the moment a table opens.",
  },
  {
    title: "Automated review requests",
    description: "A follow-up text after the visit, timed to catch guests while the meal is still fresh.",
  },
  {
    title: "Guest CRM",
    description: "Notes tied to a phone number — regulars, allergies, and occasions your host would remember.",
  },
  {
    title: "Occasion & dietary notes",
    description: "Diners can flag birthdays, anniversaries, or dietary needs right on the booking.",
  },
  {
    title: "One flat price",
    description: "No per-cover fees, ever — the pricing model stays the same whether you book 20 tables or 200.",
  },
];

export default function FeatureGrid() {
  return (
    <section id="features" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/40">
          Everything included
        </p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight text-black sm:text-4xl">
          Built for how independent restaurants actually run.
        </h2>

        <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="flex gap-4">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-mint" />
              <div>
                <h3 className="font-medium text-black">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-black/60">
                  {f.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
