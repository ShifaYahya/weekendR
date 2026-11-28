import type { Metadata } from "next";
import { getDict } from "@/lib/locale";
import { AuthForm } from "@/components/AuthForm";
export const metadata: Metadata = { title: "Create account" };
export default async function Signup({ searchParams }: { searchParams: Promise<{ next?: string; role?: string }> }) {
  const { l } = await getDict(); const sp = await searchParams;
  return <AuthForm mode="signup" l={l} next={sp.next} venue={sp.role === "venue"} />;
}
