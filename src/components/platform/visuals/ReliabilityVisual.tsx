import MockCard from "./MockCard";

const tiles = [
  { label: "Built for", value: "99.9% uptime" },
  { label: "Answer target", value: "< 1s" },
  { label: "Fallback", value: "Rings staff too" },
  { label: "Locations", value: "1 → many" },
];

export default function ReliabilityVisual() {
  return (
    <MockCard title="Infrastructure">
      <div className="grid grid-cols-2 gap-3">
        {tiles.map((t) => (
          <div key={t.label} className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
            <p className="text-xs text-white/40">{t.label}</p>
            <p className="mt-1 font-display text-lg font-semibold text-white">{t.value}</p>
          </div>
        ))}
      </div>
    </MockCard>
  );
}
