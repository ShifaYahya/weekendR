import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getDict } from "@/lib/locale";
import { requireRole } from "@/lib/auth";
import { AREAS, CATEGORIES } from "@/lib/repo";
import { EventEditor } from "@/components/EventEditor";
export const metadata: Metadata = { title: "Add an event" };
export default async function NewEvent() {
  const u = await requireRole(["venue", "admin"]);
  if (!u) redirect("/signup?role=venue&next=/business/new");
  const { l } = await getDict();
  return (
    <div className="container pt-10 max-w-4xl space-y-6">
      <h1 className="font-display font-extrabold text-4xl">{l === "ar" ? "أضف فعالية" : "Add an event"}</h1>
      <EventEditor ar={l === "ar"} areas={AREAS.map(a => ({ slug: a.slug, name: a.name[l] }))} cats={CATEGORIES.map(c => ({ slug: c.slug, name: c.name[l] }))} />
    </div>
  );
}
