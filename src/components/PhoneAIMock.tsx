const stats = [
  { label: "Calls answered", value: "100%" },
  { label: "Avg. answer time", value: "1.2s" },
  { label: "Booked by AI", value: "18" },
  { label: "Missed → recovered", value: "6" },
];

const calls = [
  { name: "Reservation · 4 guests", time: "7:15 PM", tag: "Booked" },
  { name: "Modify booking", time: "8:00 PM", tag: "Updated" },
  { name: "Waitlist · walk-in", time: "Tonight", tag: "Texted" },
];

export default function PhoneAIMock() {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0b0c0f] p-5 card-shadow">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-white">RingHost AI · Line 1</span>
        <span className="flex items-center gap-1.5 rounded-full bg-mint/15 px-2.5 py-1 text-xs font-medium text-mint">
          <span className="h-1.5 w-1.5 rounded-full bg-mint" />
          Live
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
            <p className="text-xs text-white/40">{s.label}</p>
            <p className="mt-1 font-display text-xl font-semibold text-white">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 space-y-2">
        {calls.map((c) => (
          <div
            key={c.name}
            className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5 text-sm"
          >
            <span className="text-white/80">{c.name}</span>
            <div className="flex items-center gap-2">
              <span className="text-white/40">{c.time}</span>
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-white/70">
                {c.tag}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
