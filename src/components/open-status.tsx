"use client";

import { describeStatus, getStatus } from "@/lib/hours";
import { useNow } from "./use-now";

export function OpenStatus({ className = "" }: { className?: string }) {
  const now = useNow();
  const status = now ? getStatus(now) : null;

  return (
    <p className={`flex items-center gap-2.5 text-[0.95rem] font-medium ${className}`} aria-live="polite">
      <span className="status-dot" data-open={status?.open ?? false} aria-hidden="true" />
      {status ? describeStatus(status) : "Quarta a sábado, 12h às 23h. Domingo, 18h às 23h."}
    </p>
  );
}
