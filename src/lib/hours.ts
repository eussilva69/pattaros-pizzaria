// Horário de funcionamento da Pattaro's, no fuso de Arujá (America/Sao_Paulo).
// Índice do dia: 0 = domingo ... 6 = sábado. Minutos desde a meia-noite.

export type Shift = { open: number; close: number };

export const SCHEDULE: ReadonlyArray<Shift | null> = [
  { open: 18 * 60, close: 23 * 60 }, // domingo
  null, // segunda
  null, // terça
  { open: 12 * 60, close: 23 * 60 }, // quarta
  { open: 12 * 60, close: 23 * 60 }, // quinta
  { open: 12 * 60, close: 23 * 60 }, // sexta
  { open: 12 * 60, close: 23 * 60 }, // sábado
];

export const WEEKDAYS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

export type Status =
  | { open: true; closesAt: string }
  | { open: false; day: string; opensAt: string };

const TIME_ZONE = "America/Sao_Paulo";
const WEEKDAY_INDEX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function partsInSaoPaulo(date: Date) {
  const parts = Object.fromEntries(formatter.formatToParts(date).map((p) => [p.type, p.value]));
  return {
    weekday: WEEKDAY_INDEX[parts.weekday],
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

export function weekdayInSaoPaulo(date: Date): number {
  return partsInSaoPaulo(date).weekday;
}

export function formatHour(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, "0")}`;
}

export function getStatus(date: Date): Status {
  const { weekday, minutes } = partsInSaoPaulo(date);
  const today = SCHEDULE[weekday];

  if (today && minutes >= today.open && minutes < today.close) {
    return { open: true, closesAt: formatHour(today.close) };
  }
  if (today && minutes < today.open) {
    return { open: false, day: "hoje", opensAt: formatHour(today.open) };
  }
  for (let ahead = 1; ahead <= 7; ahead++) {
    const next = SCHEDULE[(weekday + ahead) % 7];
    if (next) {
      const day = ahead === 1 ? "amanhã" : WEEKDAYS[(weekday + ahead) % 7];
      return { open: false, day, opensAt: formatHour(next.open) };
    }
  }
  throw new Error("SCHEDULE não tem nenhum dia aberto");
}

export function describeStatus(status: Status): string {
  if (status.open) return `Aberto agora, até as ${status.closesAt}`;
  if (status.day === "hoje") return `Abre hoje às ${status.opensAt}`;
  return `Fechado agora. Abre ${status.day} às ${status.opensAt}`;
}
