-- ============================================================================
-- GUICO | Learning and Development Center
-- Initial Supabase PostgreSQL Schema, Constraints, Indexes, and RLS Policies
-- ============================================================================

create extension if not exists "pgcrypto";

-- Helper function for automatic updated_at timestamps
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 1. Admin & Facilitator Profiles (Linked to Supabase Auth)
-- ----------------------------------------------------------------------------
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'growth_partner'
    check (role in ('super_admin', 'growth_partner', 'creative_arts_facilitator')),
  created_at timestamptz not null default timezone('utc', now())
);

alter table public.admin_profiles enable row level security;

-- Helper function to verify admin membership cleanly in RLS policies
create or replace function public.is_guico_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = auth.uid()
  );
$$;

drop policy if exists "Admins can view own profile" on public.admin_profiles;
create policy "Admins can view own profile"
  on public.admin_profiles
  for select
  to authenticated
  using (id = auth.uid() or public.is_guico_admin());

-- ----------------------------------------------------------------------------
-- 2. Programs Catalog (4 Pilar Program GUICO)
-- ----------------------------------------------------------------------------
create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category text not null unique
    check (category in ('creative_class', 'development_program', 'growth_session', 'sharing_session')),
  title text not null,
  tagline text not null,
  facilitator_role text not null,
  description text not null,
  target_audiences text[] not null default '{}',
  formats jsonb not null default '[]'::jsonb,
  modules jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_programs_updated_at
  before update on public.programs
  for each row execute function public.set_updated_at();

alter table public.programs enable row level security;

drop policy if exists "Public can read active programs" on public.programs;
create policy "Public can read active programs"
  on public.programs
  for select
  to anon, authenticated
  using (is_active = true or public.is_guico_admin());

drop policy if exists "Admins can manage programs" on public.programs;
create policy "Admins can manage programs"
  on public.programs
  for all
  to authenticated
  using (public.is_guico_admin())
  with check (public.is_guico_admin());

-- ----------------------------------------------------------------------------
-- 3. Program Registrations (Creative Class & Development Program)
-- ----------------------------------------------------------------------------
create table if not exists public.program_registrations (
  id uuid primary key default gen_random_uuid(),
  program_category text not null
    check (program_category in ('creative_class', 'development_program')),
  service_format text not null,
  selected_module text not null,
  full_name text not null,
  email text not null,
  whatsapp text not null,
  audience_type text not null
    check (audience_type in ('remaja_pelajar', 'orang_tua', 'sekolah_lembaga', 'komunitas_umum')),
  age_or_grade text,
  institution_name text,
  goals_notes text,
  ethics_consent boolean not null check (ethics_consent = true),
  status text not null default 'new'
    check (status in ('new', 'contacted', 'confirmed', 'completed', 'cancelled')),
  admin_notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_program_registrations_created_at
  on public.program_registrations (created_at desc);
create index if not exists idx_program_registrations_status
  on public.program_registrations (status);

create trigger trg_program_registrations_updated_at
  before update on public.program_registrations
  for each row execute function public.set_updated_at();

alter table public.program_registrations enable row level security;

drop policy if exists "Public can submit program registration" on public.program_registrations;
create policy "Public can submit program registration"
  on public.program_registrations
  for insert
  to anon, authenticated
  with check (ethics_consent = true);

drop policy if exists "Admins can read and manage program registrations" on public.program_registrations;
create policy "Admins can read and manage program registrations"
  on public.program_registrations
  for all
  to authenticated
  using (public.is_guico_admin())
  with check (public.is_guico_admin());

-- ----------------------------------------------------------------------------
-- 4. Growth Session Consultations (Non-Klinis + SOP Sistem Rujukan)
-- ----------------------------------------------------------------------------
create table if not exists public.growth_consultations (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  preferred_name text,
  email text not null,
  whatsapp text not null,
  audience_type text not null
    check (audience_type in ('remaja_pelajar', 'orang_tua', 'dewasa_muda', 'lainnya')),
  age integer check (age is null or (age >= 10 and age <= 90)),
  consultation_topic text not null
    check (consultation_topic in (
      'Perencanaan Karir dan Studi Lanjut',
      'Pertemanan dan Hubungan Sosial',
      'Percintaan',
      'Keluarga',
      'Manajemen Stres',
      'Lainnya'
    )),
  session_channel text not null default 'online_video'
    check (session_channel in ('online_video', 'online_chat', 'tatap_muka', 'live_webinar')),
  preferred_date date not null,
  preferred_time_slot text not null,
  story_summary text not null,
  non_clinical_disclaimer_accepted boolean not null
    check (non_clinical_disclaimer_accepted = true),
  referral_flag boolean not null default false,
  referral_status text not null default 'none'
    check (referral_status in ('none', 'recommended', 'referred', 'followed_up')),
  referral_partner_name text,
  assigned_facilitator text,
  status text not null default 'pending'
    check (status in ('pending', 'scheduled', 'completed', 'referred_clinical', 'cancelled')),
  admin_notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_growth_consultations_created_at
  on public.growth_consultations (created_at desc);
create index if not exists idx_growth_consultations_status
  on public.growth_consultations (status);
create index if not exists idx_growth_consultations_referral_flag
  on public.growth_consultations (referral_flag) where referral_flag = true;

create trigger trg_growth_consultations_updated_at
  before update on public.growth_consultations
  for each row execute function public.set_updated_at();

alter table public.growth_consultations enable row level security;

drop policy if exists "Public can book growth consultation" on public.growth_consultations;
create policy "Public can book growth consultation"
  on public.growth_consultations
  for insert
  to anon, authenticated
  with check (non_clinical_disclaimer_accepted = true);

drop policy if exists "Admins can read and manage growth consultations" on public.growth_consultations;
create policy "Admins can read and manage growth consultations"
  on public.growth_consultations
  for all
  to authenticated
  using (public.is_guico_admin())
  with check (public.is_guico_admin());

-- ----------------------------------------------------------------------------
-- 5. Sharing Session Invitations (Sekolah, Organisasi, Orang Tua & Komunitas)
-- ----------------------------------------------------------------------------
create table if not exists public.sharing_invitations (
  id uuid primary key default gen_random_uuid(),
  organization_name text not null,
  organization_type text not null
    check (organization_type in (
      'sekolah',
      'lembaga_pendidikan',
      'komunitas',
      'organisasi',
      'kelompok_orang_tua',
      'instansi_perusahaan'
    )),
  contact_person text not null,
  contact_role text,
  email text not null,
  whatsapp text not null,
  event_title text not null,
  session_format text not null
    check (session_format in (
      'webinar_gratis',
      'undangan_pemateri_berbayar',
      'penyelenggaraan_workshop_growth',
      'roadshow_pendampingan_lomba'
    )),
  theme_focus text not null
    check (theme_focus in ('Creative Class', 'Development Class', 'Growth Session', 'Kombinasi')),
  estimated_participants integer check (estimated_participants is null or estimated_participants > 0),
  proposed_date date,
  location_or_mode text,
  event_brief text not null,
  status text not null default 'inquiry'
    check (status in ('inquiry', 'reviewing', 'proposal_sent', 'confirmed', 'completed', 'declined')),
  admin_notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_sharing_invitations_created_at
  on public.sharing_invitations (created_at desc);
create index if not exists idx_sharing_invitations_status
  on public.sharing_invitations (status);

create trigger trg_sharing_invitations_updated_at
  before update on public.sharing_invitations
  for each row execute function public.set_updated_at();

alter table public.sharing_invitations enable row level security;

drop policy if exists "Public can submit sharing session invitation" on public.sharing_invitations;
create policy "Public can submit sharing session invitation"
  on public.sharing_invitations
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Admins can read and manage sharing invitations" on public.sharing_invitations;
create policy "Admins can read and manage sharing invitations"
  on public.sharing_invitations
  for all
  to authenticated
  using (public.is_guico_admin())
  with check (public.is_guico_admin());
