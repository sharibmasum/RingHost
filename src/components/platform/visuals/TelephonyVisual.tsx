import MockCard from "./MockCard";

const flow = [
  "Diner calls your restaurant's number",
  "Line is busy or rings out unanswered",
  "Call forwards to RingHost automatically",
  "RingHost books it into your dashboard",
];

export default function TelephonyVisual() {
  return (
    <MockCard title="(519) 555-0142" status="Forwarding on">
      <ol className="space-y-3">
        {flow.map((step, i) => (
          <li key={step} className="flex items-start gap-3 text-sm">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs text-white/60">
              {i + 1}
            </span>
            <span className="text-white/75">{step}</span>
          </li>
        ))}
      </ol>
    </MockCard>
  );
}
