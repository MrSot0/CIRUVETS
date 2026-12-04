import type { APIRoute } from "astro";
import { SITE, SERVICES, FAQS, ZONES } from "../lib/site";

export const prerender = true;

export const GET: APIRoute = () => {
  const u = (p: string) => new URL(p, SITE.url).toString();
  const body = `# ${SITE.name}

> ${SITE.description}

${SITE.name} es un centro de cirugía veterinaria especializada ubicado en ${SITE.address.city}, estado ${SITE.address.region}, Venezuela. Atiende perros y gatos de Maracaibo, San Francisco y todo el Zulia. Las citas se agendan en línea creando una cuenta; propietarios, veterinarios y administradores tienen paneles separados.

- Teléfono / WhatsApp: ${SITE.phone}
- Correo: ${SITE.email}
- Horario: ${SITE.hours.map((h) => `${h.days} ${h.time}`).join("; ")}
- Urgencias: ${SITE.emergencies}

## Servicios

${SERVICES.map((s) => `- [${s.name}](${u(`/servicios/${s.slug}`)}): ${s.short}`).join("\n")}

## Zonas atendidas

${ZONES.map((z) => `- [${z.title}](${u(`/zonas/${z.slug}`)}): ${z.text}`).join("\n")}

## Agendar y contacto

- [Agendar cita](${u("/agendar")}): requiere crear una cuenta de propietario y registrar a la mascota.
- [Registro](${u("/registro")})
- [Contacto](${u("/#contacto")})

## Preguntas frecuentes

${FAQS.map((f) => `- **${f.q}** ${f.a}`).join("\n")}

## Optional

- [Sitemap](${u("/sitemap-index.xml")})
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
};
