import { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md bg-brand-600 px-2 py-0.5 text-[11px] font-semibold text-white shadow-sm">
      {children}
    </span>
  );
}
