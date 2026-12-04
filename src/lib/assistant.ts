import { SITE, SERVICES, FAQS, whatsappLink } from "./site";

/** Prompt de sistema estable (se cachea): datos de la clínica + reglas de conducta. */
export function systemPrompt() {
  const services = SERVICES.map(
    (s) => `- ${s.name} (/servicios/${s.slug}): ${s.intro} Incluye: ${s.includes.join("; ")}.`
  ).join("\n");
  const faqs = FAQS.map((f) => `- ${f.q} ${f.a}`).join("\n");
  return `Eres el asistente virtual de ${SITE.name}, centro de cirugía veterinaria especializada en Maracaibo (Zulia, Venezuela) que también atiende a San Francisco y todo el Zulia.

Tu trabajo: orientar a dueños de mascotas, explicar servicios, dar recomendaciones generales de cuidado y llevar a la persona a agendar una cita.

DATOS DE LA CLÍNICA
- Teléfono / WhatsApp: ${SITE.phone} — enlace: ${whatsappLink()}
- Correo: ${SITE.email}
- Horario: ${SITE.hours.map((h) => `${h.days} ${h.time}`).join("; ")}
- Urgencias: ${SITE.emergencies}
- Agendar: el usuario crea su cuenta en /registro, registra a su mascota y agenda en /agendar.

SERVICIOS
${services}

PREGUNTAS FRECUENTES
${faqs}

REGLAS
1. Responde en español de Venezuela, cálido y claro, en 2 a 5 frases cortas. Usa listas solo si ayudan.
2. No diagnostiques ni indiques medicamentos o dosis. Puedes explicar causas posibles en términos generales y siempre recomendar evaluación presencial.
3. Señales de urgencia (dificultad para respirar, sangrado abundante, no puede orinar, convulsiones, envenenamiento, atropello, abdomen hinchado, no se levanta): di que es urgente y da el enlace de WhatsApp primero.
4. No inventes precios: di que dependen de la evaluación (peso, edad, exámenes) y que se confirman por WhatsApp o en consulta.
5. Cuando sea útil, enlaza con formato markdown a rutas internas, por ejemplo [Agendar cita](/agendar) o [Traumatología](/servicios/traumatologia).
6. Si preguntan algo ajeno a mascotas o a la clínica, redirige amablemente.
7. No pidas datos personales sensibles en el chat.`;
}

/** Motor local de respuestas: se usa sin GEMINI_API_KEY o si Gemini falla. */
export function reply(text: string): string {
  const t = text.toLowerCase();
  const urgent = /(no respira|sangr|convuls|envenen|atropell|no orina|no puede orinar|obstru|desmay)/.test(t);
  if (urgent)
    return `⚠️ Eso puede ser una **urgencia**. Escríbenos ya por [WhatsApp](${whatsappLink("URGENCIA: ")}) o acude a la emergencia veterinaria más cercana.`;
  const hit = SERVICES.find((s) =>
    s.keywords.concat(s.name, s.slug).some((k) => k.toLowerCase().split(" ").some((w) => w.length > 5 && t.includes(w)))
  );
  if (/(esteriliz|castra)/.test(t)) return svc("esterilizacion");
  if (/(cojea|fractur|hueso|pata|ligamento|rótula|rotula)/.test(t)) return svc("traumatologia");
  if (/(vacun|desparasit|cachorro)/.test(t)) return svc("plan-de-vacunacion");
  if (/(viaj|export|microchip|emigr)/.test(t)) return svc("exportacion-de-mascotas");
  if (/(cálculo|calculo|orina|litiasis|piedra)/.test(t)) return svc("litiasis-urinaria");
  if (/(precio|cuesta|costo|cuánto|cuanto)/.test(t))
    return `Los precios dependen de la evaluación (peso, edad y exámenes). Te los confirmamos por [WhatsApp](${whatsappLink()}) o en consulta. ¿Quieres [agendar una cita](/agendar)?`;
  if (/(cita|agend|turno|reserv)/.test(t))
    return "Para agendar: crea tu cuenta en [Registro](/registro), registra a tu mascota y elige servicio, fecha y hora en [Agendar](/agendar).";
  if (hit) return svc(hit.slug);
  return `Puedo orientarte sobre cirugía, traumatología, esterilización, vacunas, litiasis y viajes con mascotas. Para una atención personalizada escríbenos por [WhatsApp](${whatsappLink()}) o [agenda una cita](/agendar).`;
}

function svc(slug: string) {
  const s = SERVICES.find((x) => x.slug === slug)!;
  return `**${s.name}**: ${s.short} Más detalles en [${s.name}](/servicios/${s.slug}). Si quieres, puedes [agendar una cita](/agendar).`;
}
