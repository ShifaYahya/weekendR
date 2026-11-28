import type { Metadata } from "next";
import { getDict } from "@/lib/locale";
import { AuthForm } from "@/components/AuthForm";
export const metadata: Metadata = { title: "Sign in" };
export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { l } = await getDict();
  return <AuthForm mode="login" l={l} next={(await searchParams).next} />;
}
