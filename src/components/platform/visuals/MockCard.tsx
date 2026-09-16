import type { ReactNode } from "react";

export default function MockCard({
  title,
  status,
  children,
}: {
  title: string;
  status?: string;
  children: ReactNode;
}) {
  return (
    <div className="w-full max-w-md min-w-0 rounded-2xl border border-white/10 bg-[#0b0c0f] p-5 card-shadow">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-white">{title}</span>
        {status && (
          <span className="flex items-center gap-1.5 rounded-full bg-mint/15 px-2.5 py-1 text-xs font-medium text-mint">
            <span className="h-1.5 w-1.5 rounded-full bg-mint" />
            {status}
          </span>
        )}
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}
