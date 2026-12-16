-- KingdomCraft community features. Additive migration: does not drop or rewrite existing tables/data.
create extension if not exists pgcrypto;
create table if not exists public.kc_guilds (
 id uuid primary key default gen_random_uuid(), name text not null check(char_length(name) between 2 and 32),
 description text default '', created_by uuid not null references auth.users(id) on delete cascade, created_at timestamptz not null default now()
);
create table if not exists public.kc_guild_members (id uuid primary key default gen_random_uuid(), guild_id uuid not null references public.kc_guilds(id) on delete cascade, user_id uuid not null references auth.users(id) on delete cascade, role text not null default 'member' check(role in ('leader','member','temporary')), joined_at timestamptz not null default now(), unique(guild_id,user_id));
create table if not exists public.kc_alliances (
 id uuid primary key default gen_random_uuid(), guild_id text not null, partner_guild_id text not null,
 purpose text not null check(purpose in ('trade','territory','battle')), terms text default '',
 status text not null default 'pending' check(status in ('pending','accepted','rejected','ended')),
 created_by uuid not null references auth.users(id) on delete cascade, created_at timestamptz not null default now()
);
create table if not exists public.kc_properties (
 id uuid primary key default gen_random_uuid(), name text not null check(char_length(name) between 2 and 48),
 location text not null, kind text not null default 'private' check(kind in ('private','public')), description text default '',
 created_by uuid not null references auth.users(id) on delete cascade, created_at timestamptz not null default now()
);
create table if not exists public.kc_wars (
 id uuid primary key default gen_random_uuid(), title text not null, attacker_name text not null, defender_name text not null,
 terms text not null, status text not null default 'declared' check(status in ('declared','active','ended','cancelled')),
 created_by uuid not null references auth.users(id) on delete cascade, created_at timestamptz not null default now()
);
create table if not exists public.kc_tasks (
 id uuid primary key default gen_random_uuid(), title text not null, role text not null, reward text default '',
 status text not null default 'open' check(status in ('open','claimed','done','cancelled')),
 created_by uuid not null references auth.users(id) on delete cascade, created_at timestamptz not null default now()
);
create table if not exists public.kc_market (
 id uuid primary key default gen_random_uuid(), item text not null, kind text not null check(kind in ('offer','request')),
 price integer not null default 0 check(price>=0), details text default '',
 status text not null default 'active' check(status in ('active','completed','cancelled')),
 created_by uuid not null references auth.users(id) on delete cascade, created_at timestamptz not null default now()
);
alter table public.kc_guilds enable row level security;
alter table public.kc_guild_members enable row level security;
alter table public.kc_alliances enable row level security;
alter table public.kc_properties enable row level security;
alter table public.kc_wars enable row level security;
alter table public.kc_tasks enable row level security;
alter table public.kc_market enable row level security;
do $$ begin
 create policy "KingdomCraft public read guilds" on public.kc_guilds for select to anon, authenticated using (true);
exception when duplicate_object then null; end $$;
do $$ begin
 create policy "KingdomCraft owner create guilds" on public.kc_guilds for insert to authenticated with check (auth.uid()=created_by);
exception when duplicate_object then null; end $$;
do $$ begin
 create policy "KingdomCraft owner edit guilds" on public.kc_guilds for update to authenticated using (auth.uid()=created_by) with check (auth.uid()=created_by);
exception when duplicate_object then null; end $$;
do $$ begin
 create policy "KingdomCraft public read alliances" on public.kc_alliances for select to anon, authenticated using (true);
exception when duplicate_object then null; end $$;
do $$ begin
 create policy "KingdomCraft signed alliance create" on public.kc_alliances for insert to authenticated with check (auth.uid()=created_by);
exception when duplicate_object then null; end $$;
do $$ begin
 create policy "KingdomCraft public read properties" on public.kc_properties for select to anon, authenticated using (true);
exception when duplicate_object then null; end $$;
do $$ begin
 create policy "KingdomCraft owner create properties" on public.kc_properties for insert to authenticated with check (auth.uid()=created_by);
exception when duplicate_object then null; end $$;
do $$ begin
 create policy "KingdomCraft owner edit properties" on public.kc_properties for update to authenticated using (auth.uid()=created_by) with check (auth.uid()=created_by);
exception when duplicate_object then null; end $$;
do $$ begin
 create policy "KingdomCraft public read wars" on public.kc_wars for select to anon, authenticated using (true);
exception when duplicate_object then null; end $$;
do $$ begin
 create policy "KingdomCraft signed war create" on public.kc_wars for insert to authenticated with check (auth.uid()=created_by);
exception when duplicate_object then null; end $$;
do $$ begin
 create policy "KingdomCraft public read tasks" on public.kc_tasks for select to anon, authenticated using (true);
exception when duplicate_object then null; end $$;
do $$ begin
 create policy "KingdomCraft signed task create" on public.kc_tasks for insert to authenticated with check (auth.uid()=created_by);
exception when duplicate_object then null; end $$;
do $$ begin
 create policy "KingdomCraft public read market" on public.kc_market for select to anon, authenticated using (true);
exception when duplicate_object then null; end $$;
do $$ begin
 create policy "KingdomCraft signed market create" on public.kc_market for insert to authenticated with check (auth.uid()=created_by);
exception when duplicate_object then null; end $$;
grant select on public.kc_guilds,public.kc_guild_members,public.kc_alliances,public.kc_properties,public.kc_wars,public.kc_tasks,public.kc_market to anon,authenticated;
grant insert on public.kc_guilds,public.kc_guild_members,public.kc_alliances,public.kc_properties,public.kc_wars,public.kc_tasks,public.kc_market to authenticated;
grant update on public.kc_guilds,public.kc_properties to authenticated;
