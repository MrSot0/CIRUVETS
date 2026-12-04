// Datos iniciales: un administrador, un veterinario y un propietario de prueba.
// Uso: npm run db:seed   (cambia las contraseñas después del primer ingreso)
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function upsertUser(email: string, name: string, role: string, password: string, extra: Record<string, string> = {}) {
  const passwordHash = await bcrypt.hash(password, 10);
  return db.user.upsert({ where: { email }, update: {}, create: { email, name, role, passwordHash, ...extra } });
}

async function main() {
  const admin = await upsertUser("admin@ciruvets.com", "Administrador CIRUVETS", "ADMIN", process.env.SEED_ADMIN_PASSWORD || "Admin12345!");
  const vet = await upsertUser("vet@ciruvets.com", "María González", "VETERINARIO", "Vet12345!", { specialty: "Traumatología y cirugía", phone: "0414-0000001" });
  const owner = await upsertUser("propietario@ciruvets.com", "Carlos Pérez", "PROPIETARIO", "Prop12345!", { phone: "0414-0000002" });

  if ((await db.pet.count({ where: { ownerId: owner.id } })) === 0) {
    const max = await db.pet.create({ data: { ownerId: owner.id, name: "Max", species: "Perro", breed: "Labrador", sex: "Macho", weightKg: 28, birthDate: new Date("2021-03-10") } });
    await db.pet.create({ data: { ownerId: owner.id, name: "Luna", species: "Gato", breed: "Mestiza", sex: "Hembra", sterilized: true, weightKg: 4.2 } });
    await db.vaccine.create({ data: { petId: max.id, name: "Antirrábica", appliedAt: new Date(Date.now() - 300 * 864e5), nextDue: new Date(Date.now() + 65 * 864e5) } });
    await db.appointment.create({ data: { ownerId: owner.id, petId: max.id, service: "traumatologia", date: new Date(Date.now() + 3 * 864e5), notes: "Cojea de la pata trasera derecha" } });
    const c = await db.case.create({ data: { ownerId: owner.id, petId: max.id, vetId: vet.id, status: "EN_ATENCION", urgency: "MEDIA", title: "Cojera pata trasera", description: "Desde hace 4 días cojea de la pata trasera derecha después de jugar en el parque." } });
    await db.message.createMany({ data: [
      { caseId: c.id, authorId: vet.id, body: "Hola Carlos, soy la Dra. María. ¿Max apoya la pata al caminar?" },
      { caseId: c.id, authorId: owner.id, body: "A ratos sí, pero cuando corre la levanta." },
    ] });
    await db.invoice.create({ data: { number: 1001, vetId: vet.id, ownerId: owner.id, caseId: c.id, concept: "Consulta traumatológica y radiografías", amount: 45, status: "PAGADA", paidAt: new Date() } });
  }
  console.log("Seed listo:", { admin: admin.email, vet: vet.email, owner: owner.email });
}

main().finally(() => db.$disconnect());
