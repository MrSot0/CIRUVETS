import { db } from "./db";

/** Ingresos cobrados de los últimos `n` meses (opcionalmente de un veterinario). */
export async function monthlyRevenue(n = 6, vetId?: string) {
  const now = new Date();
  const from = new Date(now.getFullYear(), now.getMonth() - (n - 1), 1);
  const paid = await db.invoice.findMany({ where: { status: "PAGADA", paidAt: { gte: from }, ...(vetId ? { vetId } : {}) }, select: { amount: true, paidAt: true } });
  const fmt = new Intl.DateTimeFormat("es-VE", { month: "short" });
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(from.getFullYear(), from.getMonth() + i, 1);
    const value = paid
      .filter((p) => p.paidAt && p.paidAt.getFullYear() === d.getFullYear() && p.paidAt.getMonth() === d.getMonth())
      .reduce((s, p) => s + p.amount, 0);
    return { label: fmt.format(d).replace(".", ""), value: Math.round(value * 100) / 100 };
  });
}
