"use client";

import { SCHEDULE, WEEKDAYS, formatHour, weekdayInSaoPaulo } from "@/lib/hours";
import { useNow } from "./use-now";

// Segunda primeiro, domingo por último: é como o cliente lê a semana.
const ORDER = [1, 2, 3, 4, 5, 6, 0];

export function HoursList() {
  const now = useNow();
  const today = now ? weekdayInSaoPaulo(now) : null;

  return (
    <dl className="divide-y divide-dashed divide-ink/20 border-y border-dashed border-ink/20">
      {ORDER.map((day) => {
        const shift = SCHEDULE[day];
        const isToday = day === today;
        return (
          <div
            key={day}
            className={`flex items-baseline justify-between gap-4 px-1 py-2.5 ${isToday ? "font-semibold text-red" : ""}`}
          >
            <dt className="capitalize">
              {WEEKDAYS[day]}
              {isToday && <span className="ml-2 text-sm font-medium">(hoje)</span>}
            </dt>
            <dd className={`tabular-nums ${shift ? "" : "text-ink/65"}`}>
              {shift ? `${formatHour(shift.open)} às ${formatHour(shift.close)}` : "Fechado"}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
