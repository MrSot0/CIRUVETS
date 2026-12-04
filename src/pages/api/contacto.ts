import type { APIRoute } from "astro";
import { db } from "../../lib/db";
import { str, isEmail, rateLimit } from "../../lib/forms";

export const prerender = false;

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json" } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!rateLimit(`contact:${clientAddress}`, 5, 10 * 60_000)) return json({ error: "Demasiados envíos. Intenta más tarde." }, 429);
  const fd = await request.formData();
  if (str(fd, "website")) return json({ ok: true }); // honeypot anti-spam
  const name = str(fd, "name", 80);
  const email = str(fd, "email", 120);
  const phone = str(fd, "phone", 30);
  const message = str(fd, "message", 2000);
  if (!name || message.length < 5) return json({ error: "Completa tu nombre y el mensaje." }, 400);
  if (!email && !phone) return json({ error: "Déjanos un correo o un teléfono para responderte." }, 400);
  if (email && !isEmail(email)) return json({ error: "El correo no es válido." }, 400);
  await db.contactMessage.create({ data: { name, email: email || null, phone: phone || null, message } });
  return json({ ok: true });
};
