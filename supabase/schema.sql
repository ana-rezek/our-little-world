create extension if not exists pgcrypto;

create table if not exists public.households (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references auth.users(id) on delete cascade,
  invite_code text not null unique default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 16)),
  created_at timestamptz not null default now()
);

create table if not exists public.household_members (
  household_id uuid not null references public.households(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  member_name text not null,
  joined_at timestamptz not null default now(),
  primary key (household_id, user_id),
  unique (user_id)
);

create table if not exists public.household_state (
  household_id uuid primary key references public.households(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

create or replace function public.is_household_member(target_household uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.household_members hm
    where hm.household_id = target_household
      and hm.user_id = (select auth.uid())
  );
$$;

create or replace function public.create_household(p_member_name text)
returns table (household_id uuid, invite_code text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_household public.households;
begin
  if auth.uid() is null then
    raise exception 'Sign in is required';
  end if;
  if length(trim(p_member_name)) = 0 then
    raise exception 'A name is required';
  end if;
  if exists (select 1 from public.household_members hm where hm.user_id = auth.uid()) then
    raise exception 'This account already belongs to a household';
  end if;
  insert into public.households (created_by)
  values (auth.uid())
  returning * into new_household;
  insert into public.household_members (household_id, user_id, member_name)
  values (new_household.id, auth.uid(), left(trim(p_member_name), 40));
  insert into public.household_state (household_id, data, updated_by)
  values (new_household.id, '{}'::jsonb, auth.uid());
  return query select new_household.id, new_household.invite_code;
end;
$$;

create or replace function public.join_household(p_invite_code text, p_member_name text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_household uuid;
begin
  if auth.uid() is null then
    raise exception 'Sign in is required';
  end if;
  if length(trim(p_member_name)) = 0 then
    raise exception 'A name is required';
  end if;
  if exists (select 1 from public.household_members hm where hm.user_id = auth.uid()) then
    raise exception 'This account already belongs to a household';
  end if;
  select h.id into target_household
  from public.households h
  where h.invite_code = upper(trim(p_invite_code))
  for update;
  if target_household is null then
    raise exception 'Invite code was not found';
  end if;
  if (select count(*) from public.household_members hm where hm.household_id = target_household) >= 2 then
    raise exception 'This household already has two members';
  end if;
  insert into public.household_members (household_id, user_id, member_name)
  values (target_household, auth.uid(), left(trim(p_member_name), 40));
  return target_household;
end;
$$;

alter table public.households enable row level security;
alter table public.household_members enable row level security;
alter table public.household_state enable row level security;

drop policy if exists "Household members can read their household" on public.households;
create policy "Household members can read their household"
  on public.households for select
  using (public.is_household_member(id));

drop policy if exists "Members can read household membership" on public.household_members;
create policy "Members can read household membership"
  on public.household_members for select
  using (public.is_household_member(household_id));

drop policy if exists "Members can read shared household data" on public.household_state;
create policy "Members can read shared household data"
  on public.household_state for select
  using (public.is_household_member(household_id));

drop policy if exists "Members can create shared household data" on public.household_state;
create policy "Members can create shared household data"
  on public.household_state for insert
  with check (public.is_household_member(household_id) and updated_by = (select auth.uid()));

drop policy if exists "Members can update shared household data" on public.household_state;
create policy "Members can update shared household data"
  on public.household_state for update
  using (public.is_household_member(household_id))
  with check (public.is_household_member(household_id) and updated_by = (select auth.uid()));

grant select on public.households to authenticated;
grant select on public.household_members to authenticated;
grant select, insert, update on public.household_state to authenticated;
grant execute on function public.create_household(text) to authenticated;
grant execute on function public.join_household(text, text) to authenticated;
grant execute on function public.is_household_member(uuid) to authenticated;

insert into storage.buckets (id, name, public)
values ('memories', 'memories', false)
on conflict (id) do update set public = false;

drop policy if exists "Household members can view memory photos" on storage.objects;
create policy "Household members can view memory photos"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'memories'
    and public.is_household_member((storage.foldername(name))[1]::uuid)
  );

drop policy if exists "Household members can add memory photos" on storage.objects;
create policy "Household members can add memory photos"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'memories'
    and public.is_household_member((storage.foldername(name))[1]::uuid)
  );

drop policy if exists "Household members can remove memory photos" on storage.objects;
create policy "Household members can remove memory photos"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'memories'
    and public.is_household_member((storage.foldername(name))[1]::uuid)
  );

do $$
begin
  execute 'alter publication supabase_realtime add table public.household_state';
exception
  when duplicate_object then null;
end;
$$;
