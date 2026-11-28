import { notFound, redirect } from "next/navigation";
import { getDict } from "@/lib/locale";
import { requireRole } from "@/lib/auth";
import { AREAS, CATEGORIES, allEvents } from "@/lib/repo";
import { EventEditor } from "@/components/EventEditor";
export default async function EditEvent({ params }: { params: Promise<{ id: string }> }) {
  const u = await requireRole(["venue", "admin"]);
  if (!u) redirect("/login?next=/business");
  const { id } = await params;
  const e = (await allEvents(true)).find(x => x.id === id);
  if (!e || (u.role !== "admin" && e.ownerId !== u.id)) notFound();
  const { l } = await getDict();
  return (
    <div className="container pt-10 max-w-4xl space-y-6">
      <h1 className="font-display font-extrabold text-4xl">{l === "ar" ? "تعديل الفعالية" : "Edit event"}</h1>
      <p className="text-muted">{l === "ar" ? "التعديلات من الأماكن ترجع للمراجعة قبل النشر." : "Edits by venues go back to review before they're published."}</p>
      <EventEditor initial={e} ar={l === "ar"} areas={AREAS.map(a => ({ slug: a.slug, name: a.name[l] }))} cats={CATEGORIES.map(c => ({ slug: c.slug, name: c.name[l] }))} />
    </div>
  );
}
