const categories = [
  "Family-run kitchens",
  "Neighborhood spots",
  "Fixed-menu & tasting rooms",
  "Full-service dining rooms",
  "Phone-first restaurants",
];

export default function TrustBar() {
  return (
    <section className="border-b border-black/5 bg-white py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-black/40">
          Built for the restaurants OpenTable&apos;s marketplace was never built for
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {categories.map((c) => (
            <span
              key={c}
              className="rounded-full border border-black/10 px-4 py-2 text-sm text-black/60"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
