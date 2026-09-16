"use client";

import { useEffect, useState } from "react";
import MockCard from "./MockCard";

const openers = [
  { restaurant: "Vietnam Restaurant", line: '"Table for 4, Friday around 7?"' },
  { restaurant: "Michael's on the Thames", line: '"Can I move my 6pm to 8pm?"' },
  { restaurant: "The Springs", line: '"Anything tonight, no reservation?"' },
];

export default function InstantPickupVisual() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % openers.length), 2600);
    return () => clearInterval(id);
  }, []);

  const current = openers[i];

  return (
    <MockCard title="RingHost AI · Line 1" status="Answered in 0.8s">
      <div className="rounded-xl border border-white/5 bg-black/30 p-4">
        <p className="text-xs text-white/40">{current.restaurant}</p>
        <p className="mt-2 text-sm text-white/85 transition-opacity duration-500">
          {current.line}
        </p>
        <div className="mt-4 flex items-center gap-1.5">
          {Array.from({ length: 16 }).map((_, idx) => (
            <span
              key={idx}
              className="w-1 rounded-full bg-mint/70"
              style={{ height: `${8 + ((idx * 7) % 18)}px` }}
            />
          ))}
        </div>
      </div>
      <div className="mt-3 flex justify-center gap-1.5">
        {openers.map((_, idx) => (
          <span
            key={idx}
            className={`h-1.5 rounded-full transition-all ${
              idx === i ? "w-4 bg-mint" : "w-1.5 bg-white/20"
            }`}
          />
        ))}
      </div>
    </MockCard>
  );
}
