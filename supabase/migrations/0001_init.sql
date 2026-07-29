-- ============================================================
-- LOVE DOG INTERNATIONAL — Phase 2 schema
-- Run in the Supabase SQL editor (or `supabase db push`).
-- Enables pgvector for the Phase 3 Soul Scanner personality vectors.
-- ============================================================

create extension if not exists vector;

-- ------------------------------------------------------------
-- profiles: 1:1 with auth.users, auto-created on signup
-- ------------------------------------------------------------
create table if not exists public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  email        text,
  display_name text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- ------------------------------------------------------------
-- creatures: user-submitted "creature files" (community profiles)
-- ------------------------------------------------------------
create table if not exists public.creatures (
  id             uuid primary key default gen_random_uuid(),
  owner_id       uuid not null references auth.users (id) on delete cascade,
  name           text not null,
  species        text,
  origin         text,
  class          text,
  threat_level   text,
  status         text not null default 'ACTIVE',
  bio            text,
  blood_accepted integer not null default 0,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create index if not exists creatures_owner_idx on public.creatures (owner_id);
create index if not exists creatures_created_idx on public.creatures (created_at desc);

-- ------------------------------------------------------------
-- dogma_progress: DOGMA 100 checklist state (Phase 3)
-- ------------------------------------------------------------
create table if not exists public.dogma_progress (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  item_id    text not null,
  checked    boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (user_id, item_id)
);

-- ------------------------------------------------------------
-- soul_scans: Soul Scanner results + pgvector personality vector (Phase 3)
-- ------------------------------------------------------------
create table if not exists public.soul_scans (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  answers     jsonb,
  trait_vector vector(32),
  result      jsonb,
  created_at  timestamptz not null default now()
);

-- ------------------------------------------------------------
-- updated_at trigger helper
-- ------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

drop trigger if exists creatures_touch on public.creatures;
create trigger creatures_touch before update on public.creatures
  for each row execute function public.touch_updated_at();

-- ------------------------------------------------------------
-- auto-create profile on signup
-- ------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
-- Row Level Security
-- ============================================================
alter table public.profiles      enable row level security;
alter table public.creatures     enable row level security;
alter table public.dogma_progress enable row level security;
alter table public.soul_scans    enable row level security;

-- profiles: public readable (community), self-writable
drop policy if exists "profiles_read_public" on public.profiles;
create policy "profiles_read_public" on public.profiles for select using (true);
drop policy if exists "profiles_insert_self" on public.profiles;
create policy "profiles_insert_self" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "profiles_update_self" on public.profiles;
create policy "profiles_update_self" on public.profiles for update using (auth.uid() = id);

-- creatures: public readable (browsable community database), owner-only write
drop policy if exists "creatures_read_public" on public.creatures;
create policy "creatures_read_public" on public.creatures for select using (true);
drop policy if exists "creatures_insert_owner" on public.creatures;
create policy "creatures_insert_owner" on public.creatures for insert with check (auth.uid() = owner_id);
drop policy if exists "creatures_update_owner" on public.creatures;
create policy "creatures_update_owner" on public.creatures for update using (auth.uid() = owner_id);
drop policy if exists "creatures_delete_owner" on public.creatures;
create policy "creatures_delete_owner" on public.creatures for delete using (auth.uid() = owner_id);

-- dogma_progress: owner-only
drop policy if exists "dogma_read_self" on public.dogma_progress;
create policy "dogma_read_self" on public.dogma_progress for select using (auth.uid() = user_id);
drop policy if exists "dogma_upsert_self" on public.dogma_progress;
create policy "dogma_upsert_self" on public.dogma_progress for insert with check (auth.uid() = user_id);
drop policy if exists "dogma_update_self" on public.dogma_progress;
create policy "dogma_update_self" on public.dogma_progress for update using (auth.uid() = user_id);

-- soul_scans: owner-only
drop policy if exists "soul_read_self" on public.soul_scans;
create policy "soul_read_self" on public.soul_scans for select using (auth.uid() = user_id);
drop policy if exists "soul_insert_self" on public.soul_scans;
create policy "soul_insert_self" on public.soul_scans for insert with check (auth.uid() = user_id);
