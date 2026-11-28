"use client";
import Link from "next/link";
import { useActionState } from "react";
import { loginAction, signupAction, type AuthState } from "@/app/login/actions";
import { DICTS } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { Logo } from "./Logo";

export function AuthForm({ mode, l, next, venue }: { mode: "login" | "signup"; l: Locale; next?: string; venue?: boolean }) {
  const d = DICTS[l];
  const [state, action, pending] = useActionState<AuthState, FormData>(mode === "login" ? loginAction : signupAction, {});
  const errs: Record<string, string> = {
    WRONG: d.auth.wrong, EXISTS: d.auth.exists, SHORT: l === "ar" ? "كلمة المرور 8 أحرف على الأقل." : "Use at least 8 characters for the password.",
    NO_DB: l === "ar" ? "الحسابات تتفعل بعد ربط قاعدة البيانات." : "Accounts open once the database is connected.", ERR: d.common.error
  };
  return (
    <div className="container py-14 grid place-items-center">
      <form action={action} className="card w-full max-w-md p-6 md:p-8 space-y-4 shadow-soft">
        <Logo l={l} />
        <h1 className="font-display font-extrabold text-3xl">{mode === "login" ? d.auth.signIn : d.auth.signUp}</h1>
        <input type="hidden" name="next" value={next ?? ""} />
        {mode === "signup" && <div><label htmlFor="name" className="label">{d.auth.name}</label><input id="name" name="name" autoComplete="name" className="input" /></div>}
        <div><label htmlFor="email" className="label">{d.auth.email}</label><input id="email" name="email" type="email" required autoComplete="email" className="input" /></div>
        <div><label htmlFor="password" className="label">{d.auth.password}</label><input id="password" name="password" type="password" required minLength={mode === "signup" ? 8 : undefined} autoComplete={mode === "login" ? "current-password" : "new-password"} className="input" /></div>
        {mode === "signup" && (
          <fieldset><legend className="label">{d.auth.role}</legend>
            <div className="grid grid-cols-2 gap-2">
              <label className="chip justify-center has-[:checked]:bg-plum has-[:checked]:text-cream cursor-pointer"><input type="radio" name="role" value="user" defaultChecked={!venue} className="sr-only" />{d.auth.roleUser}</label>
              <label className="chip justify-center has-[:checked]:bg-plum has-[:checked]:text-cream cursor-pointer"><input type="radio" name="role" value="venue" defaultChecked={venue} className="sr-only" />{d.auth.roleVenue}</label>
            </div></fieldset>
        )}
        {state.error && <p role="alert" className="rounded-xl bg-pink/10 p-3 text-sm text-pink-ink">{errs[state.error] ?? d.common.error}</p>}
        <button className="btn-primary w-full" disabled={pending}>{pending ? d.common.loading : mode === "login" ? d.auth.signIn : d.auth.signUp}</button>
        <p className="text-sm text-muted text-center">{mode === "login" ? <>{d.auth.noAccount} <Link className="font-bold text-pink-ink" href={`/signup${next ? `?next=${encodeURIComponent(next)}` : ""}`}>{d.auth.signUp}</Link></> : <>{d.auth.haveAccount} <Link className="font-bold text-pink-ink" href="/login">{d.auth.signIn}</Link></>}</p>
      </form>
    </div>
  );
}
