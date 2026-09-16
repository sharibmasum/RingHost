import MockCard from "./MockCard";

const sliders = [
  { label: "Wait for pauses", value: 65 },
  { label: "Interruption sensitivity", value: 40 },
  { label: "Warmth", value: 80 },
];

export default function VoiceToneVisual() {
  return (
    <MockCard title="Host voice · Maya">
      <div className="flex items-center gap-2">
        {["Warm", "Efficient", "Bilingual (EN/VI)"].map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/70"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 space-y-4">
        {sliders.map((s) => (
          <div key={s.label}>
            <div className="flex justify-between text-xs text-white/50">
              <span>{s.label}</span>
              <span>{s.value}%</span>
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-white/10">
              <div
                className="h-1.5 rounded-full bg-mint"
                style={{ width: `${s.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </MockCard>
  );
}
