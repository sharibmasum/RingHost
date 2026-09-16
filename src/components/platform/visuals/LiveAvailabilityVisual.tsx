import MockCard from "./MockCard";

const tools = [
  { name: "Check availability", detail: "Table for 4 · Fri 7:15 PM", state: "Available" },
  { name: "Create reservation", detail: "Writes to shared bookings table", state: "Ready" },
  { name: "Send confirmation", detail: "Text to guest's number", state: "Ready" },
];

export default function LiveAvailabilityVisual() {
  return (
    <MockCard title="Tools" status="Connected">
      <div className="space-y-2">
        {tools.map((t) => (
          <div
            key={t.name}
            className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2.5"
          >
            <div>
              <p className="text-sm text-white/85">{t.name}</p>
              <p className="text-xs text-white/40">{t.detail}</p>
            </div>
            <span className="rounded-full bg-mint/15 px-2 py-0.5 text-xs font-medium text-mint">
              {t.state}
            </span>
          </div>
        ))}
      </div>
    </MockCard>
  );
}
