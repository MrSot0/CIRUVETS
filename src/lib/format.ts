const TZ = "America/Caracas";

export const fmtDate = (d: Date | string | null | undefined) =>
  d ? new Intl.DateTimeFormat("es-VE", { dateStyle: "medium", timeZone: TZ }).format(new Date(d)) : "—";

export const fmtDateTime = (d: Date | string | null | undefined) =>
  d ? new Intl.DateTimeFormat("es-VE", { dateStyle: "medium", timeStyle: "short", timeZone: TZ }).format(new Date(d)) : "—";

export const fmtMoney = (n: number) =>
  new Intl.NumberFormat("es-VE", { style: "currency", currency: "USD" }).format(n);

/** Convierte "YYYY-MM-DDTHH:mm" (hora de Venezuela, UTC-4) a Date. */
export function parseLocalDateTime(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return null;
  const d = new Date(`${value}:00-04:00`);
  return isNaN(d.getTime()) ? null : d;
}

export function ageFrom(birth: Date | null) {
  if (!birth) return "—";
  const months = Math.floor((Date.now() - new Date(birth).getTime()) / (30.44 * 864e5));
  if (months < 12) return `${months} meses`;
  const y = Math.floor(months / 12);
  return `${y} año${y === 1 ? "" : "s"}`;
}

type Tone = "gray" | "amber" | "teal" | "green" | "red" | "blue";
export const TONE: Record<Tone, string> = {
  gray: "bg-slate-100 text-slate-700",
  amber: "bg-amber-100 text-amber-800",
  teal: "bg-brand-100 text-brand-900",
  green: "bg-emerald-100 text-emerald-800",
  red: "bg-red-100 text-red-700",
  blue: "bg-sky-100 text-sky-800",
};

export const STATUS: Record<string, { label: string; tone: Tone }> = {
  // citas
  PENDIENTE: { label: "Pendiente", tone: "amber" },
  CONFIRMADA: { label: "Confirmada", tone: "blue" },
  COMPLETADA: { label: "Completada", tone: "green" },
  CANCELADA: { label: "Cancelada", tone: "gray" },
  // casos
  ABIERTO: { label: "Abierto", tone: "amber" },
  EN_ATENCION: { label: "En atención", tone: "teal" },
  CERRADO: { label: "Cerrado", tone: "gray" },
  // facturas
  PAGADA: { label: "Pagada", tone: "green" },
  ANULADA: { label: "Anulada", tone: "gray" },
  // urgencia
  BAJA: { label: "Baja", tone: "gray" },
  MEDIA: { label: "Media", tone: "amber" },
  ALTA: { label: "Alta", tone: "red" },
};

/** Horarios de cita disponibles (hora de Venezuela) según el día de la semana. */
export function slotsFor(dateStr: string): string[] {
  const d = new Date(`${dateStr}T12:00:00-04:00`);
  if (isNaN(d.getTime())) return [];
  const dow = d.getUTCDay(); // 0 domingo
  if (dow === 0) return [];
  const end = dow === 6 ? 12.5 : 17.5;
  const out: string[] = [];
  for (let h = 8; h <= end; h += 0.5) out.push(`${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`);
  return out;
}

export const ALL_SLOTS = slotsFor("2026-01-05"); // lunes: lista completa para el selector

/** Fecha YYYY-MM-DD de hoy en Venezuela. */
export const todayVE = () => new Date(Date.now() - 4 * 3600e3).toISOString().slice(0, 10);
