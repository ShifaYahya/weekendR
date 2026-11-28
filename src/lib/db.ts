import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const client = url ? neon(url) : null;

export const hasDb = !!client;

/** Run a parameterized query. Returns [] when no database is configured. */
export async function q<T = Record<string, unknown>>(text: string, params: unknown[] = []): Promise<T[]> {
  if (!client) return [];
  return (await client.query(text, params)) as T[];
}
