import "server-only";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { cache } from "react";
import { hasDb, q } from "./db";

export type Role = "user" | "venue" | "admin";
export type SessionUser = { id: string; email: string; name: string; role: Role };

const COOKIE = "wr_session";
const secret = () => new TextEncoder().encode(process.env.AUTH_SECRET || "dev-only-secret-change-me-in-production-please");

export async function createSession(u: SessionUser) {
  const token = await new SignJWT({ email: u.email, name: u.name, role: u.role })
    .setProtectedHeader({ alg: "HS256" }).setSubject(u.id).setIssuedAt().setExpirationTime("30d").sign(secret());
  (await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 30 });
}

export async function clearSession() { (await cookies()).delete(COOKIE); }

export const currentUser = cache(async (): Promise<SessionUser | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return { id: String(payload.sub), email: String(payload.email), name: String(payload.name ?? ""), role: (payload.role as Role) ?? "user" };
  } catch { return null; }
});

export async function signUp(email: string, password: string, name: string, wantsVenue: boolean) {
  if (!hasDb) throw new Error("NO_DB");
  email = email.trim().toLowerCase();
  const exists = await q(`select 1 from users where email = $1`, [email]);
  if (exists.length) throw new Error("EXISTS");
  // the owner becomes admin: either the ADMIN_EMAIL account, or the very first account created on a fresh database
  const noAdminYet = !(await q(`select 1 from users where role = 'admin' limit 1`)).length;
  const isAdmin = (!!process.env.ADMIN_EMAIL && process.env.ADMIN_EMAIL.toLowerCase() === email) || (!process.env.ADMIN_EMAIL && noAdminYet);
  const role: Role = isAdmin ? "admin" : wantsVenue ? "venue" : "user";
  const hash = await bcrypt.hash(password, 10);
  const [u] = await q<{ id: string }>(`insert into users (email, name, password_hash, role) values ($1,$2,$3,$4) returning id`, [email, name, hash, role]);
  const user = { id: u.id, email, name, role };
  await createSession(user);
  return user;
}

export async function signIn(email: string, password: string) {
  if (!hasDb) throw new Error("NO_DB");
  const [u] = await q<{ id: string; email: string; name: string; role: Role; password_hash: string }>(`select * from users where email = $1`, [email.trim().toLowerCase()]);
  if (!u || !(await bcrypt.compare(password, u.password_hash))) throw new Error("WRONG");
  const user = { id: u.id, email: u.email, name: u.name, role: u.role };
  await createSession(user);
  return user;
}

export async function requireRole(roles: Role[]) {
  const u = await currentUser();
  return u && roles.includes(u.role) ? u : null;
}
