-- Pioneer Cabinets — initial schema
-- Run in Supabase → SQL Editor (or `supabase db push`).
-- All tables are locked down with RLS and NO public policies:
-- only the server (service-role key, used in API routes) can read/write.

create extension if not exists "pgcrypto";

-- ─────────────────────────────────────────────────────────────
-- Leads (quote requests + consultation requests)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.leads (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  type            text not null check (type in ('quote', 'consultation')),
  status          text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'won', 'lost', 'spam')),
  full_name       text not null,
  email           text not null,
  phone           text not null,
  zip             text not null,
  budget          text,
  timeline        text,
  preferred_contact text,
  details         text,
  photo_paths     text[] not null default '{}',
  -- Envision Your Kitchen hand-off
  visualizer_generation_id uuid,
  visualizer_source_path   text,
  visualizer_result_path   text,
  visualizer_selections    jsonb,
  -- Attribution
  source_page     text,
  utm             jsonb,
  consent         boolean not null default false,
  ip_hash         text,
  user_agent      text
);
create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_visualizer_idx on public.leads (visualizer_generation_id);

-- ─────────────────────────────────────────────────────────────
-- Envision Your Kitchen — visitors, sources, generations
-- ─────────────────────────────────────────────────────────────
create table if not exists public.visualizer_visitors (
  id            uuid primary key,              -- random id stored in an httpOnly cookie
  created_at    timestamptz not null default now(),
  email         text,
  email_consent boolean not null default false,
  unlocked_at   timestamptz,
  ip_hash       text
);

create table if not exists public.visualizer_sources (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  visitor_id    uuid not null references public.visualizer_visitors (id) on delete cascade,
  storage_path  text not null,
  is_example    boolean not null default false,
  width         int,
  height        int,
  bytes         int,
  consent       boolean not null default false,
  deleted_at    timestamptz
);
create index if not exists visualizer_sources_visitor_idx on public.visualizer_sources (visitor_id);

create table if not exists public.visualizer_generations (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  visitor_id    uuid not null references public.visualizer_visitors (id) on delete cascade,
  source_id     uuid not null references public.visualizer_sources (id) on delete cascade,
  status        text not null default 'queued' check (status in ('queued', 'processing', 'finalizing', 'completed', 'failed')),
  provider      text not null,
  model         text,
  demo          boolean not null default false,
  selections    jsonb not null,
  prompt        text,
  result_path   text,
  error         text,
  estimated_cost_usd numeric(10, 4) not null default 0,
  usage         jsonb,
  duration_ms   int,
  ip_hash       text,
  linked_lead_id uuid,
  deleted_at    timestamptz
);
create index if not exists visualizer_generations_visitor_idx on public.visualizer_generations (visitor_id);
create index if not exists visualizer_generations_created_idx on public.visualizer_generations (created_at desc);
create index if not exists visualizer_generations_ip_idx on public.visualizer_generations (ip_hash, created_at desc);

-- ─────────────────────────────────────────────────────────────
-- Admin-configurable settings (single row, id = 1)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.app_settings (
  id          int primary key default 1 check (id = 1),
  updated_at  timestamptz not null default now(),
  visualizer  jsonb not null default '{}'::jsonb
);
insert into public.app_settings (id) values (1) on conflict (id) do nothing;

-- ─────────────────────────────────────────────────────────────
-- Row Level Security: deny everything to anon/authenticated.
-- The service-role key bypasses RLS and is only used server-side.
-- ─────────────────────────────────────────────────────────────
alter table public.leads                  enable row level security;
alter table public.visualizer_visitors    enable row level security;
alter table public.visualizer_sources     enable row level security;
alter table public.visualizer_generations enable row level security;
alter table public.app_settings           enable row level security;

-- ─────────────────────────────────────────────────────────────
-- Private storage buckets (no public access; served via signed URLs)
-- ─────────────────────────────────────────────────────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('visualizer',   'visualizer',   false, 15728640, array['image/jpeg', 'image/png', 'image/webp']),
  ('lead-uploads', 'lead-uploads', false, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'])
on conflict (id) do nothing;
