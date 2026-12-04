import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import type { AstroCookies } from "astro";

export const ROLES = ["PROPIETARIO", "VETERINARIO", "ADMIN"] as const;
export type Role = (typeof ROLES)[number];

export type SessionUser = { id: string; name: string; email: string; role: Role };

const COOKIE = "ciruvets_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 días

function secret() {
  const s = import.meta.env.AUTH_SECRET ?? process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error("AUTH_SECRET debe tener al menos 32 caracteres");
  return new TextEncoder().encode(s);
}

export const hashPassword = (pw: string) => bcrypt.hash(pw, 10);
export const verifyPassword = (pw: string, hash: string) => bcrypt.compare(pw, hash);

export async function createSession(cookies: AstroCookies, user: SessionUser) {
  const token = await new SignJWT({ name: user.name, email: user.email, role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
  cookies.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: import.meta.env.PROD,
    path: "/",
    maxAge: MAX_AGE,
  });
}

export function destroySession(cookies: AstroCookies) {
  cookies.delete(COOKIE, { path: "/" });
}

export async function readSession(cookies: AstroCookies): Promise<SessionUser | null> {
  const token = cookies.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    if (!payload.sub || !ROLES.includes(payload.role as Role)) return null;
    return { id: payload.sub, name: String(payload.name), email: String(payload.email), role: payload.role as Role };
  } catch {
    return null;
  }
}

export const ROLE_HOME: Record<Role, string> = {
  PROPIETARIO: "/panel/propietario",
  VETERINARIO: "/panel/veterinario",
  ADMIN: "/panel/admin",
};

export const ROLE_LABEL: Record<Role, string> = {
  PROPIETARIO: "Propietario",
  VETERINARIO: "Veterinario",
  ADMIN: "Administrador",
};

/** Ruta interna segura para redirigir después del login (evita open redirects). */
export function safeNext(next: string | null | undefined, fallback: string) {
  if (!next || !next.startsWith("/") || next.startsWith("//")) return fallback;
  return next;
}
