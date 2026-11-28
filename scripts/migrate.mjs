// Creates the database schema. Runs before every build; safe to run many times.
// Without DATABASE_URL it does nothing and the site runs from the built-in data.
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
if (!url) {
  console.log("[migrate] No DATABASE_URL set; skipping (site will use built-in data).");
  process.exit(0);
}
const sql = neon(url);

const statements = [
  `create extension if not exists pg_trgm`,
  `create table if not exists users (
     id uuid primary key default gen_random_uuid(),
     email text unique not null,
     name text not null default '',
     password_hash text not null,
     role text not null default 'user' check (role in ('user','venue','admin')),
     prefs jsonb not null default '{}'::jsonb,
     created_at timestamptz not null default now())`,
  `create table if not exists places (
     id text primary key, slug text unique not null, data jsonb not null,
     status text not null default 'published', owner_id uuid references users(id) on delete set null,
     featured boolean not null default false, created_at timestamptz not null default now(), updated_at timestamptz not null default now())`,
  `create table if not exists events (
     id text primary key, slug text unique not null, data jsonb not null,
     status text not null default 'published', owner_id uuid references users(id) on delete set null,
     featured boolean not null default false, sponsored boolean not null default false,
     starts_at timestamptz not null, ends_at timestamptz not null, dedupe_key text,
     created_at timestamptz not null default now(), updated_at timestamptz not null default now())`,
  `create index if not exists events_time_idx on events (status, ends_at, starts_at)`,
  `create index if not exists events_dedupe_trgm on events using gin (dedupe_key gin_trgm_ops)`,
  `create table if not exists favorites (
     user_id uuid references users(id) on delete cascade, item_type text not null, item_id text not null,
     created_at timestamptz not null default now(), primary key (user_id, item_type, item_id))`,
  `create table if not exists interactions (
     id bigserial primary key, item_type text not null, item_id text not null, kind text not null,
     user_id uuid, created_at timestamptz not null default now())`,
  `create index if not exists interactions_item_idx on interactions (item_type, item_id, kind, created_at)`,
  `create table if not exists subscribers (
     email text primary key, lang text not null default 'en', categories text[] not null default '{}',
     created_at timestamptz not null default now(), unsubscribed boolean not null default false)`,
  `create table if not exists outbox (
     id bigserial primary key, to_email text not null, subject text not null, html text not null,
     kind text not null, status text not null default 'queued', error text,
     created_at timestamptz not null default now(), sent_at timestamptz)`,
  `create table if not exists reminders (
     id bigserial primary key, user_id uuid references users(id) on delete cascade, event_id text not null,
     remind_at timestamptz not null, kind text not null, sent boolean not null default false,
     unique (user_id, event_id, kind))`,
  `create table if not exists alerts (
     user_id uuid references users(id) on delete cascade, category text not null, primary key (user_id, category))`,
  `create table if not exists campaigns (
     id bigserial primary key, owner_id uuid references users(id) on delete cascade, item_type text not null, item_id text not null,
     placement text not null, budget_sar integer not null default 0, starts_on date not null, ends_on date not null,
     status text not null default 'pending', created_at timestamptz not null default now())`,
  `create table if not exists newsletters (
     id bigserial primary key, title text not null, intro text not null default '', item_ids text[] not null default '{}',
     html text not null default '', status text not null default 'draft', scheduled_for date,
     created_at timestamptz not null default now(), sent_at timestamptz)`,
  `create table if not exists feeds (
     id bigserial primary key, url text unique not null, label text not null default '', kind text not null default 'ics',
     last_run timestamptz, last_status text)`,
  `create table if not exists social_posts (
     id bigserial primary key, event_id text not null unique, caption_en text not null, caption_ar text not null,
     created_at timestamptz not null default now())`,
  `create table if not exists jobs_log (
     id bigserial primary key, job text not null, summary jsonb not null default '{}'::jsonb, ran_at timestamptz not null default now())`,
  `create table if not exists meta (key text primary key, value text not null)`
];

for (const s of statements) await sql.query(s);
console.log(`[migrate] Schema ready (${statements.length} statements).`);
