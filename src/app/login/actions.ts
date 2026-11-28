"use server";
import { redirect } from "next/navigation";
import { clearSession, signIn, signUp } from "@/lib/auth";

export type AuthState = { error?: string };
const safeNext = (n: FormDataEntryValue | null) => { const s = String(n ?? ""); return s.startsWith("/") && !s.startsWith("//") ? s : ""; };

export async function loginAction(_: AuthState, f: FormData): Promise<AuthState> {
  let role = "user";
  try { role = (await signIn(String(f.get("email")), String(f.get("password")))).role; }
  catch (e) { return { error: (e as Error).message === "NO_DB" ? "NO_DB" : "WRONG" }; }
  redirect(safeNext(f.get("next")) || (role === "admin" ? "/admin" : role === "venue" ? "/business" : "/"));
}

export async function signupAction(_: AuthState, f: FormData): Promise<AuthState> {
  const pw = String(f.get("password") ?? "");
  if (pw.length < 8) return { error: "SHORT" };
  let role = "user";
  try { role = (await signUp(String(f.get("email")), pw, String(f.get("name") ?? ""), f.get("role") === "venue")).role; }
  catch (e) { const m = (e as Error).message; return { error: m === "EXISTS" || m === "NO_DB" ? m : "ERR" }; }
  redirect(safeNext(f.get("next")) || (role === "admin" ? "/admin" : role === "venue" ? "/business" : "/"));
}

export async function logoutAction() { await clearSession(); redirect("/"); }
