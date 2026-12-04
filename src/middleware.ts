import { defineMiddleware } from "astro:middleware";
import { readSession, ROLE_HOME, type Role } from "./lib/auth";
import { db } from "./lib/db";

// Qué roles pueden entrar a cada sección del panel. ADMIN entra a todo.
const ACCESS: [prefix: string, roles: Role[]][] = [
  ["/panel/admin", ["ADMIN"]],
  ["/panel/veterinario", ["VETERINARIO", "ADMIN"]],
  ["/panel/propietario", ["PROPIETARIO", "ADMIN"]],
  ["/panel", ["PROPIETARIO", "VETERINARIO", "ADMIN"]],
];

export const onRequest = defineMiddleware(async (ctx, next) => {
  ctx.locals.user = null;
  const path = ctx.url.pathname;
  const isPanel = path === "/panel" || path.startsWith("/panel/");

  // Las páginas prerenderizadas no tienen cookies; solo leemos sesión en rutas dinámicas.
  if (!ctx.isPrerendered) {
    const session = await readSession(ctx.cookies);
    if (session && isPanel) {
      // En el panel verificamos contra la BD: rol actualizado y cuenta activa.
      const u = await db.user.findUnique({ where: { id: session.id }, select: { role: true, active: true, name: true } });
      ctx.locals.user = u && u.active ? { ...session, role: u.role as Role, name: u.name } : null;
    } else {
      ctx.locals.user = session;
    }
  }

  if (isPanel) {
    const user = ctx.locals.user;
    if (!user) return ctx.redirect(`/login?next=${encodeURIComponent(path + ctx.url.search)}`);
    const rule = ACCESS.find(([p]) => path === p || path.startsWith(p + "/"));
    if (rule && !rule[1].includes(user.role)) return ctx.redirect(ROLE_HOME[user.role]);
  }

  return next();
});
