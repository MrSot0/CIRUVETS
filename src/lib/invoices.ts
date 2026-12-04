import { db } from "./db";
import { str, num } from "./forms";
import type { SessionUser } from "./auth";

/** Crea una factura con número correlativo (reintenta si dos se crean a la vez). */
async function createInvoice(data: { vetId: string; ownerId: string; caseId: string | null; concept: string; amount: number }) {
  for (let i = 0; i < 3; i++) {
    const last = await db.invoice.aggregate({ _max: { number: true } });
    try {
      return await db.invoice.create({ data: { ...data, number: (last._max.number ?? 1000) + 1 } });
    } catch (e) {
      if (i === 2) throw e;
    }
  }
}

/** Procesa los formularios de facturación. Devuelve un mensaje de error o null. */
export async function handleInvoicePost(fd: FormData, user: SessionUser): Promise<string | null> {
  const isAdmin = user.role === "ADMIN";
  const action = str(fd, "action", 20);

  if (action === "create") {
    const caseId = str(fd, "caseId", 40) || null;
    const concept = str(fd, "concept", 200);
    const amount = num(fd, "amount");
    let ownerId = str(fd, "ownerId", 40);
    if (caseId) {
      const c = await db.case.findUnique({ where: { id: caseId } });
      if (!c || (!isAdmin && c.vetId !== user.id)) return "Solo puedes facturar tus casos.";
      ownerId = c.ownerId;
    }
    const owner = ownerId ? await db.user.findFirst({ where: { id: ownerId, role: "PROPIETARIO" } }) : null;
    if (!owner) return "Selecciona el propietario o un caso.";
    if (concept.length < 3) return "Escribe el concepto.";
    if (amount === null || amount <= 0 || amount > 100000) return "El monto no es válido.";
    await createInvoice({ vetId: user.id, ownerId, caseId, concept, amount: Math.round(amount * 100) / 100 });
    return null;
  }

  const id = str(fd, "id", 40);
  const inv = await db.invoice.findUnique({ where: { id } });
  if (!inv || (!isAdmin && inv.vetId !== user.id)) return "Factura no encontrada.";
  if (action === "pay" && inv.status === "PENDIENTE") await db.invoice.update({ where: { id }, data: { status: "PAGADA", paidAt: new Date() } });
  if (action === "void" && inv.status !== "ANULADA") await db.invoice.update({ where: { id }, data: { status: "ANULADA" } });
  return null;
}
