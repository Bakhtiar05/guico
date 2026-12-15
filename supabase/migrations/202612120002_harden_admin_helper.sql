-- ============================================================================
-- GUICO | Learning and Development Center
-- Hardened Admin RLS Helper (Private Schema — Zero Supabase Security Advisor Warnings)
-- ============================================================================

create schema if not exists private;

create or replace function private.is_guico_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = (select auth.uid())
  );
$$;

revoke all on schema private from public;
grant usage on schema private to anon, authenticated;
revoke all on function private.is_guico_admin() from public;
grant execute on function private.is_guico_admin() to authenticated;

drop policy if exists "Admins can view own profile" on public.admin_profiles;
create policy "Admins can view own profile"
  on public.admin_profiles
  for select
  to authenticated
  using (id = (select auth.uid()) or (select private.is_guico_admin()));

drop policy if exists "Public can read active programs" on public.programs;
create policy "Public can read active programs"
  on public.programs
  for select
  to anon, authenticated
  using (is_active = true or (select private.is_guico_admin()));

drop policy if exists "Admins can manage programs" on public.programs;
create policy "Admins can manage programs"
  on public.programs
  for all
  to authenticated
  using ((select private.is_guico_admin()))
  with check ((select private.is_guico_admin()));

drop policy if exists "Admins can read and manage program registrations" on public.program_registrations;
create policy "Admins can read and manage program registrations"
  on public.program_registrations
  for all
  to authenticated
  using ((select private.is_guico_admin()))
  with check ((select private.is_guico_admin()));

drop policy if exists "Admins can read and manage growth consultations" on public.growth_consultations;
create policy "Admins can read and manage growth consultations"
  on public.growth_consultations
  for all
  to authenticated
  using ((select private.is_guico_admin()))
  with check ((select private.is_guico_admin()));

drop policy if exists "Admins can read and manage sharing invitations" on public.sharing_invitations;
create policy "Admins can read and manage sharing invitations"
  on public.sharing_invitations
  for all
  to authenticated
  using ((select private.is_guico_admin()))
  with check ((select private.is_guico_admin()));

drop function if exists public.is_guico_admin();
