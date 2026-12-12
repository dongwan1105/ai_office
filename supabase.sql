-- Supabase SQL Editor에서 1회 실행합니다.
create table if not exists public.office_workspaces (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null check (jsonb_typeof(state) = 'object'),
  updated_at timestamptz not null default now()
);
alter table public.office_workspaces enable row level security;
revoke all on public.office_workspaces from anon;
grant select, insert, update, delete on public.office_workspaces to authenticated;
drop policy if exists "Owner can read" on public.office_workspaces;
create policy "Owner can read" on public.office_workspaces for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Owner can insert" on public.office_workspaces;
create policy "Owner can insert" on public.office_workspaces for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Owner can update" on public.office_workspaces;
create policy "Owner can update" on public.office_workspaces for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Owner can delete" on public.office_workspaces;
create policy "Owner can delete" on public.office_workspaces for delete to authenticated using ((select auth.uid()) = user_id);
