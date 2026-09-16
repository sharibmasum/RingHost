"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type SpyFeature = {
  label: string;
  icon: ReactNode;
  eyebrow: string;
  heading: string;
  description: string;
  linkLabel: string;
  visual: ReactNode;
};

export default function ScrollFeatureSpy({ features }: { features: SpyFeature[] }) {
  const [active, setActive] = useState(0);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            setActive(idx);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    blockRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [features.length]);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr] lg:gap-16">
      <div className="min-w-0 lg:sticky lg:top-28 lg:h-fit">
        <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
          {features.map((f, i) => (
            <li key={f.label} className="shrink-0 lg:shrink">
              <button
                type="button"
                onClick={() =>
                  blockRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" })
                }
                className={`flex w-full items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-left text-sm transition lg:whitespace-normal ${
                  active === i
                    ? "bg-black/[0.04] font-semibold text-black"
                    : "text-black/40 hover:text-black/70"
                }`}
              >
                <span className={active === i ? "text-black" : "text-black/30"}>{f.icon}</span>
                {f.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="min-w-0 flex flex-col gap-24 lg:gap-32">
        {features.map((f, i) => (
          <div
            key={f.label}
            ref={(el) => {
              blockRefs.current[i] = el;
            }}
            data-index={i}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/40">
              {f.eyebrow}
            </p>
            <h3 className="mt-3 max-w-lg font-display text-2xl font-semibold tracking-tight text-black sm:text-3xl">
              {f.heading}
            </h3>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-black/60">
              {f.description}
            </p>
            <a
              href="#get-started"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-black/60 underline decoration-black/20 underline-offset-4 transition hover:text-black"
            >
              {f.linkLabel} →
            </a>
            <div className="mt-8">{f.visual}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
