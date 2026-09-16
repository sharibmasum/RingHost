const bookings = [
  { time: "6:00", guest: "Chen, party of 2", source: "Widget", note: "Anniversary" },
  { time: "6:30", guest: "Osei, party of 5", source: "Phone AI", note: "" },
  { time: "7:15", guest: "Patel, party of 4", source: "Phone AI", note: "Nut allergy" },
  { time: "7:45", guest: "Nguyen, party of 3", source: "Widget", note: "" },
  { time: "8:00", guest: "Walsh, party of 2", source: "Phone AI", note: "Regular" },
];

export default function BookingDashboardMock() {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-5 card-shadow">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-black">Tonight · Fri Sep 18</span>
        <span className="rounded-full bg-black/5 px-2.5 py-1 text-xs font-medium text-black/60">
          32 / 40 covers
        </span>
      </div>

      <div className="mt-4 divide-y divide-black/5">
        {bookings.map((b) => (
          <div key={b.time + b.guest} className="flex items-center gap-3 py-2.5 text-sm">
            <span className="w-12 shrink-0 font-medium text-black/70">{b.time}</span>
            <span className="flex-1 text-black/80">{b.guest}</span>
            {b.note && (
              <span className="hidden rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-700 sm:inline-block">
                {b.note}
              </span>
            )}
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                b.source === "Phone AI"
                  ? "bg-mint/20 text-emerald-700"
                  : "bg-black/5 text-black/60"
              }`}
            >
              {b.source}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
