-- Juegos con Hambre — esquema inicial de Fase 2A.
-- Esta migración no se ha aplicado automáticamente a ningún proyecto remoto.
-- auth.users es la tabla canónica de identidad administrada por Supabase Auth.

create extension if not exists pgcrypto;

create type public.app_role as enum ('admin', 'member');
create type public.invitation_code_status as enum ('active', 'used', 'disabled');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null,
  display_name text not null,
  birthday_day smallint not null,
  birthday_month smallint not null,
  role public.app_role not null default 'member',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_username_normalized_check check (username = lower(trim(username))),
  constraint profiles_username_format_check check (username ~ '^[a-z0-9][a-z0-9_-]{2,31}$'),
  constraint profiles_display_name_check check (char_length(trim(display_name)) between 1 and 80),
  constraint profiles_birthday_check check (
    birthday_month between 1 and 12
    and birthday_day >= 1
    and birthday_day <= case birthday_month
      when 2 then 29
      when 4 then 30
      when 6 then 30
      when 9 then 30
      when 11 then 30
      else 31
    end
  )
);

create unique index profiles_username_unique_idx on public.profiles (username);
create index profiles_active_display_name_idx on public.profiles (display_name) where is_active;
create index profiles_active_birthday_idx
  on public.profiles (birthday_month, birthday_day)
  where is_active;

create table public.games (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  normalized_name text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint games_name_check check (char_length(trim(name)) between 1 and 120),
  constraint games_normalized_name_check check (normalized_name = lower(trim(normalized_name)))
);

create unique index games_normalized_name_unique_idx on public.games (normalized_name);

create table public.user_games (
  user_id uuid not null references public.profiles (id) on delete cascade,
  game_id uuid not null references public.games (id) on delete restrict,
  position smallint not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, game_id),
  constraint user_games_position_check check (position between 1 and 5),
  constraint user_games_user_position_unique unique (user_id, position)
);

create index user_games_game_idx on public.user_games (game_id);

create table public.invitation_codes (
  id uuid primary key default gen_random_uuid(),
  code_hash text not null,
  code_prefix text not null,
  status public.invitation_code_status not null default 'active',
  created_by uuid not null references public.profiles (id) on delete restrict,
  used_by uuid references public.profiles (id) on delete restrict,
  created_at timestamptz not null default now(),
  used_at timestamptz,
  disabled_at timestamptz,
  updated_at timestamptz not null default now(),
  constraint invitation_codes_hash_format_check check (code_hash ~ '^[a-f0-9]{64}$'),
  constraint invitation_codes_prefix_check check (char_length(code_prefix) between 4 and 12),
  constraint invitation_codes_status_check check (
    (status = 'active' and used_by is null and used_at is null and disabled_at is null)
    or (status = 'used' and used_by is not null and used_at is not null and disabled_at is null)
    or (status = 'disabled' and used_by is null and used_at is null and disabled_at is not null)
  )
);

create unique index invitation_codes_hash_unique_idx on public.invitation_codes (code_hash);
create index invitation_codes_status_created_at_idx on public.invitation_codes (status, created_at desc);
create index invitation_codes_created_by_idx on public.invitation_codes (created_by);
create index invitation_codes_used_by_idx on public.invitation_codes (used_by) where used_by is not null;

create table public.audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid references public.profiles (id) on delete set null,
  entity_type text not null,
  entity_id uuid,
  action text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  constraint audit_log_entity_type_check check (char_length(entity_type) between 1 and 80),
  constraint audit_log_action_check check (char_length(action) between 1 and 80)
);

create index audit_log_entity_idx on public.audit_log (entity_type, entity_id, created_at desc);
create index audit_log_actor_idx on public.audit_log (actor_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create trigger games_set_updated_at
before update on public.games
for each row execute function public.set_updated_at();

create trigger user_games_set_updated_at
before update on public.user_games
for each row execute function public.set_updated_at();

create trigger invitation_codes_set_updated_at
before update on public.invitation_codes
for each row execute function public.set_updated_at();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
      and is_active
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

revoke all on public.profiles, public.games, public.user_games, public.invitation_codes, public.audit_log from anon, authenticated;

grant select on public.profiles, public.games, public.user_games to authenticated;
grant update (display_name, birthday_day, birthday_month, updated_at) on public.profiles to authenticated;
grant insert, update, delete on public.user_games to authenticated;

alter table public.profiles enable row level security;
alter table public.games enable row level security;
alter table public.user_games enable row level security;
alter table public.invitation_codes enable row level security;
alter table public.audit_log enable row level security;

create policy "authenticated users can read active profiles"
on public.profiles
for select to authenticated
using (is_active or id = auth.uid() or public.is_admin());

create policy "members can update their own editable profile fields"
on public.profiles
for update to authenticated
using (id = auth.uid())
with check (id = auth.uid());

create policy "admins can manage profiles"
on public.profiles
for all to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "authenticated users can read games"
on public.games
for select to authenticated
using (true);

create policy "admins can manage games"
on public.games
for all to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "authenticated users can read favorite games"
on public.user_games
for select to authenticated
using (true);

create policy "members can manage their own favorite games"
on public.user_games
for all to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy "admins can manage all favorite games"
on public.user_games
for all to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "admins can manage invitation codes"
on public.invitation_codes
for all to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "admins can read audit logs"
on public.audit_log
for select to authenticated
using (public.is_admin());
