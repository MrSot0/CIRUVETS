# CIRUVETS

Sitio web y plataforma de CIRUVETS, cirugía veterinaria especializada en Maracaibo, San Francisco y el Zulia.

**Stack:** Astro 7 (SSR) · Tailwind CSS 4 · TypeScript · Prisma + PostgreSQL (Supabase) · despliegue en Vercel · chatbot con Google Gemini.

## Qué incluye

**Sitio público (prerenderizado, rápido para SEO)**
- Inicio: hero con vídeo (o carrusel de imágenes), servicios, nosotros, zonas, FAQ y contacto.
- Una página por servicio: `/servicios/<slug>`.
- Páginas locales: `/zonas/maracaibo`, `/zonas/san-francisco`, `/zonas/zulia`.
- SEO local: JSON-LD `VeterinaryCare`, `Service`, `FAQPage` y `BreadcrumbList`; metadatos geo; Open Graph; `sitemap-index.xml`; `robots.txt`; `llms.txt`.
- Asistente virtual (chat) con Gemini y, sin clave, un motor local de respuestas.
- Botón flotante de WhatsApp.

**Plataforma (rutas `/panel`, con sesión)**
| Rol | Puede |
|---|---|
| Propietario | Registrar mascotas, agendar y cancelar citas, abrir casos y chatear con el veterinario, ver vacunas y facturas. |
| Veterinario | Ver y tomar casos activos, conversar con propietarios, gestionar la agenda, registrar vacunas, buscar pacientes, emitir facturas y registrar pagos. |
| Administrador | Todo lo anterior, más estadísticas (usuarios, mascotas, citas, ingresos por mes y por veterinario), gestión de usuarios y roles, facturación global y mensajes del formulario web. |

El registro público siempre crea **propietarios**. Los veterinarios y administradores los crea un administrador en *Usuarios y roles*.

## Puesta en marcha

```bash
npm install
cp .env.example .env   # y completa las variables
npm run setup          # crea las tablas y los usuarios de prueba
npm run dev
```

### Variables de entorno

| Variable | Para qué |
|---|---|
| `DATABASE_URL` | Supabase, conexión *pooler* (puerto 6543, `?pgbouncer=true&connection_limit=1`). |
| `DIRECT_URL` | Supabase, conexión directa (puerto 5432), usada por `prisma db push`. |
| `AUTH_SECRET` | Secreto de al menos 32 caracteres para firmar sesiones (`openssl rand -base64 32`). |
| `PUBLIC_SITE_URL` | Dominio final, p. ej. `https://ciruvets.com` (canonical, sitemap, llms.txt). |
| `GEMINI_API_KEY` | Clave de Google AI Studio para el chatbot. Opcional. |
| `GEMINI_MODEL` | Modelo de Gemini (por defecto `gemini-2.5-flash`). Opcional. |

En Vercel, agrégalas en **Settings → Environment Variables**.

### Usuarios de prueba (`npm run db:seed`)

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | admin@ciruvets.com | `Admin12345!` (o `SEED_ADMIN_PASSWORD`) |
| Veterinario | vet@ciruvets.com | `Vet12345!` |
| Propietario | propietario@ciruvets.com | `Prop12345!` |

Cambia o desactiva estas cuentas antes de publicar.

## Personalizar

- **Datos del negocio** (teléfono, WhatsApp, dirección, coordenadas, horario, servicios, FAQ, zonas): `src/lib/site.ts`. Alimentan el sitio, el SEO, `llms.txt` y el chatbot.
- **Vídeo del hero**: coloca `public/media/hero.mp4` (y opcionalmente `hero.webm` y `hero-poster.jpg`). Si no hay vídeo, se muestra un carrusel con `public/media/cirugia-1.jpg`, `cirugia-2.jpg` y `cirugia-3.jpg`; si tampoco hay imágenes, un degradado.
- **Colores y tipografías**: `src/styles/global.css`.
- **Imagen para redes**: `public/og.png` (1200×630).

## Estructura

```
src/
  lib/        site.ts (datos), auth.ts, db.ts, schema.ts (JSON-LD), assistant.ts (chatbot), invoices.ts, stats.ts
  middleware.ts   sesión y control de acceso por rol a /panel
  pages/      index, servicios/, zonas/, login, registro, agendar, llms.txt, robots.txt, api/chat, api/contacto
  pages/panel/    propietario/, veterinario/, admin/, casos/[id]
prisma/       schema.prisma, seed.ts
```
