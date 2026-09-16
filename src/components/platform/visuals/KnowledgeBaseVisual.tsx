import MockCard from "./MockCard";

const rows = [
  { label: "Hours", value: "Tue–Sun, 5–10pm" },
  { label: "Seating", value: "40 covers · 6 tops max" },
  { label: "Menu", value: "Vietnamese · full a la carte" },
  { label: "Policies", value: "Deposit for parties of 6+" },
];

export default function KnowledgeBaseVisual() {
  return (
    <MockCard title="Restaurant profile" status="Synced">
      <div className="divide-y divide-white/5">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between py-2.5 text-sm">
            <span className="text-white/40">{r.label}</span>
            <span className="text-white/80">{r.value}</span>
          </div>
        ))}
      </div>
    </MockCard>
  );
}
