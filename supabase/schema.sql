-- KingdomCraft: tabela para receber inscrições do site.
-- Execute este arquivo no SQL Editor do seu projeto Supabase.

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  minecraft_nick text not null
    check (minecraft_nick ~ '^[A-Za-z0-9_]{3,16}$'),
  discord text,
  about text not null check (char_length(about) between 1 and 400),
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  rules_accepted boolean not null default false
    check (rules_accepted = true),
  created_at timestamptz not null default now()
);

alter table public.applications enable row level security;

-- Visitantes podem enviar inscrição, mas não podem ler, alterar ou apagar registros.
drop policy if exists "Anyone can submit a KingdomCraft application" on public.applications;
create policy "Anyone can submit a KingdomCraft application"
on public.applications
for insert
to anon, authenticated
with check (
  status = 'pending'
  and rules_accepted = true
  and minecraft_nick ~ '^[A-Za-z0-9_]{3,16}$'
  and char_length(about) between 1 and 400
);

-- Não crie política pública de SELECT. A equipe pode analisar os registros
-- pelo painel do Supabase com uma conta administrativa.
