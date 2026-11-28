import { redirect } from "next/navigation";
import Link from "next/link";
import { getDict } from "@/lib/locale";
import { currentUser } from "@/lib/auth";
import { logoutAction } from "@/app/login/actions";
import { AlertsForm } from "@/components/AlertsForm";
import { CATEGORIES } from "@/lib/repo";
import { hasDb, q } from "@/lib/db";

export default async function Account() {
  const u = await currentUser();
  if (!u) redirect("/login?next=/account");
  const { l, d } = await getDict();
  const alerts = hasDb ? (await q<{ category: string }>(`select category from alerts where user_id = $1`, [u.id])).map(r => r.category) : [];
  return (
    <div className="container pt-10 max-w-3xl space-y-6">
      <h1 className="font-display font-extrabold text-4xl">{u.name || u.email}</h1>
      <div className="flex flex-wrap gap-2"><Link href="/saved" className="btn-ghost btn-sm">{d.nav.saved}</Link>{u.role !== "user" && <Link href={u.role === "admin" ? "/admin" : "/business"} className="btn-ghost btn-sm">{u.role === "admin" ? d.nav.admin : d.nav.business}</Link>}
        <form action={logoutAction}><button className="btn-ghost btn-sm">{d.nav.signOut}</button></form></div>
      <section className="card p-5 space-y-3">
        <h2 className="font-display font-extrabold text-xl">{l === "ar" ? "تنبيهات الفعاليات الجديدة" : "New event alerts"}</h2>
        <p className="text-sm text-muted">{l === "ar" ? "نرسل لك إيميل لما تنضاف فعالية جديدة في التصنيفات اللي تختارها. اختياراتك تحسّن ترشيحاتك أيضًا." : "We email you when a new event is added in the categories you pick. Your picks also tune your recommendations."}</p>
        <AlertsForm cats={CATEGORIES.map(c => ({ slug: c.slug, name: c.name[l] }))} initial={alerts} saveLabel={d.common.save} />
      </section>
    </div>
  );
}
