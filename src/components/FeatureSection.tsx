import type { ReactNode } from "react";

export default function FeatureSection({
  id,
  icon,
  heading,
  description,
  mockup,
  reverse = false,
}: {
  id?: string;
  icon: ReactNode;
  heading: string;
  description: string;
  mockup: ReactNode;
  reverse?: boolean;
}) {
  return (
    <section id={id} className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          className={`grid items-center gap-12 lg:grid-cols-2 ${
            reverse ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          <div>
            <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-black/5 text-black">
              {icon}
            </div>
            <h3 className="font-display text-2xl font-semibold tracking-tight text-black sm:text-3xl">
              {heading}
            </h3>
            <p className="mt-4 max-w-md text-base leading-relaxed text-black/60">
              {description}
            </p>
          </div>
          <div>{mockup}</div>
        </div>
      </div>
    </section>
  );
}
