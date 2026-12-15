"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Users,
  HeartHandshake,
  Building2,
  ShieldAlert,
  RefreshCw,
  Search,
  LogOut,
  CheckCircle2,
  Database,
  Save,
  Loader2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type {
  ProgramRegistrationRecord,
  GrowthConsultationRecord,
  SharingInvitationRecord,
} from "@/lib/data/demo-store";

type TabKey = "registrations" | "consultations" | "invitations";

interface DashboardPayload {
  storageMode: "supabase" | "local_demo";
  adminProfile: {
    full_name: string;
    role: string;
  };
  program_registrations: ProgramRegistrationRecord[];
  growth_consultations: GrowthConsultationRecord[];
  sharing_invitations: SharingInvitationRecord[];
}

export function AdminDashboardClient() {
  const router = useRouter();
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>("registrations");
  const [searchQuery, setSearchQuery] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const fetchRecords = useCallback(async () => {
    const res = await fetch("/api/admin/records", { cache: "no-store" });
    if (res.status === 401 || res.status === 403) {
      const json = await res.json();
      return {
        error: json.error || "Silakan masuk terlebih dahulu.",
        payload: null as DashboardPayload | null,
      };
    }
    if (!res.ok) {
      return {
        error: "Gagal memuat data dashboard.",
        payload: null as DashboardPayload | null,
      };
    }
    const json = (await res.json()) as DashboardPayload;
    return { error: null as string | null, payload: json };
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    setAuthError(null);
    try {
      const result = await fetchRecords();
      if (result.error) {
        setAuthError(result.error);
      } else {
        setData(result.payload);
      }
    } catch {
      setAuthError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, [fetchRecords]);

  useEffect(() => {
    let active = true;
    fetchRecords()
      .then((result) => {
        if (!active) return;
        if (result.error) {
          setAuthError(result.error);
        } else {
          setData(result.payload);
        }
      })
      .catch(() => {
        if (active) setAuthError("Tidak dapat terhubung ke server.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchRecords]);

  async function handleSignOut() {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  }

  async function handleSaveRecord(payload: {
    table: "program_registrations" | "growth_consultations" | "sharing_invitations";
    id: string;
    status: string;
    admin_notes?: string;
    referral_flag?: boolean;
    referral_status?: "none" | "recommended" | "referred" | "followed_up";
    referral_partner_name?: string;
    assigned_facilitator?: string;
  }) {
    setSavingId(payload.id);
    setToast(null);
    try {
      const res = await fetch("/api/admin/records", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        setToast("Gagal menyimpan perubahan.");
        return;
      }
      setToast("Perubahan berhasil disimpan.");
      await loadData();
    } catch {
      setToast("Terjadi kesalahan jaringan saat menyimpan.");
    } finally {
      setSavingId(null);
    }
  }

  if (loading && !data) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 rounded-3xl border border-border-warm bg-paper p-8 text-sm text-ink-muted">
          <Loader2 className="h-5 w-5 animate-spin text-sage" />
          Memuat data Portal Admin GUICO...
        </div>
      </div>
    );
  }

  if (authError) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
        <div className="space-y-4 rounded-3xl border border-border-warm bg-paper p-8 text-center">
          <h1 className="font-editorial text-2xl font-semibold text-ink">
            Akses Terbatas
          </h1>
          <p className="text-sm text-ink-muted">{authError}</p>
          <Link
            href="/admin/login"
            className="inline-flex rounded-full bg-sage px-6 py-2.5 text-sm font-semibold text-white hover:bg-sage-dark"
          >
            Masuk ke Portal Admin
          </Link>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const q = searchQuery.trim().toLowerCase();

  const filteredRegistrations = data.program_registrations.filter(
    (r) =>
      !q ||
      r.full_name.toLowerCase().includes(q) ||
      r.selected_module.toLowerCase().includes(q) ||
      r.service_format.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q)
  );

  const filteredConsultations = data.growth_consultations.filter(
    (c) =>
      !q ||
      c.full_name.toLowerCase().includes(q) ||
      c.consultation_topic.toLowerCase().includes(q) ||
      c.story_summary.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q)
  );

  const filteredInvitations = data.sharing_invitations.filter(
    (s) =>
      !q ||
      s.organization_name.toLowerCase().includes(q) ||
      s.event_title.toLowerCase().includes(q) ||
      s.contact_person.toLowerCase().includes(q)
  );

  const referralCount = data.growth_consultations.filter(
    (c) => c.referral_flag || c.status === "referred_clinical"
  ).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                data.storageMode === "supabase"
                  ? "bg-sage-soft text-sage-dark"
                  : "bg-ochre-soft text-[#8C5F1C]"
              }`}
            >
              <Database className="h-3.5 w-3.5" />
              {data.storageMode === "supabase"
                ? "Terhubung ke Supabase Live"
                : "Mode Preview Lokal (Demo)"}
            </span>
            <span className="text-xs text-ink-muted">
              Login sebagai: <strong>{data.adminProfile.full_name}</strong>
            </span>
          </div>
          <h1 className="font-editorial mt-2 text-3xl font-semibold text-ink sm:text-4xl">
            Dashboard Operasional GUICO
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={loadData}
            className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-paper px-4 py-2 text-xs font-semibold text-ink hover:bg-sand"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Segarkan Data
          </button>
          {data.storageMode === "supabase" && (
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-full border border-terracotta/35 bg-terracotta-soft px-4 py-2 text-xs font-semibold text-terracotta-dark hover:bg-terracotta hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
          )}
        </div>
      </div>

      {/* Demo mode helpful notice */}
      {data.storageMode === "local_demo" && (
        <div className="rounded-2xl border border-ochre/35 bg-ochre-soft/55 px-5 py-3.5 text-xs leading-relaxed text-ink">
          <strong className="text-[#8C5F1C]">Catatan Mode Lokal:</strong> Data
          disimpan sementara pada berkas lokal <code>.guico-local-demo.json</code>.
          Saat siap beralih ke produksi, jalankan migrasi SQL di folder{" "}
          <code>supabase/</code> dan isi kredensial di <code>.env.local</code>{" "}
          atau Vercel Environment Variables.
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-border-warm bg-paper p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-ink-muted">
              Pendaftaran Program
            </p>
            <Users className="h-4 w-4 text-terracotta" />
          </div>
          <p className="font-editorial mt-2 text-3xl font-semibold text-ink">
            {data.program_registrations.length}
          </p>
          <p className="mt-1 text-[11px] text-ink-muted">
            Creative Class &amp; Development Program
          </p>
        </div>

        <div className="rounded-2xl border border-border-warm bg-paper p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-ink-muted">
              Growth Session
            </p>
            <HeartHandshake className="h-4 w-4 text-sage" />
          </div>
          <p className="font-editorial mt-2 text-3xl font-semibold text-ink">
            {data.growth_consultations.length}
          </p>
          <p className="mt-1 text-[11px] text-ink-muted">
            Permintaan konsultasi harian non-klinis
          </p>
        </div>

        <div className="rounded-2xl border border-border-warm bg-paper p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-ink-muted">
              Sharing Session
            </p>
            <Building2 className="h-4 w-4 text-ink" />
          </div>
          <p className="font-editorial mt-2 text-3xl font-semibold text-ink">
            {data.sharing_invitations.length}
          </p>
          <p className="mt-1 text-[11px] text-ink-muted">
            Undangan sekolah, orang tua &amp; komunitas
          </p>
        </div>

        <div className="rounded-2xl border border-terracotta/30 bg-terracotta-soft/40 p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-terracotta-dark">
              SOP Sistem Rujukan
            </p>
            <ShieldAlert className="h-4 w-4 text-terracotta" />
          </div>
          <p className="font-editorial mt-2 text-3xl font-semibold text-terracotta-dark">
            {referralCount}
          </p>
          <p className="mt-1 text-[11px] text-terracotta-dark/80">
            Indikasi rujukan ke mitra psikolog/psikiater
          </p>
        </div>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col justify-between gap-4 border-b border-border-warm pb-4 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("registrations")}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              activeTab === "registrations"
                ? "bg-terracotta text-white"
                : "border border-border-warm bg-paper text-ink-muted hover:text-ink"
            }`}
          >
            Pendaftaran Kelas ({data.program_registrations.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("consultations")}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              activeTab === "consultations"
                ? "bg-sage text-white"
                : "border border-border-warm bg-paper text-ink-muted hover:text-ink"
            }`}
          >
            Growth Session &amp; Rujukan ({data.growth_consultations.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("invitations")}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              activeTab === "invitations"
                ? "bg-[#222B23] text-white"
                : "border border-border-warm bg-paper text-ink-muted hover:text-ink"
            }`}
          >
            Sharing Session ({data.sharing_invitations.length})
          </button>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama, modul, topik, instansi..."
            className="w-full rounded-full border border-border-warm bg-paper py-2 pr-4 pl-10 text-xs text-ink focus:border-sage focus:outline-none"
          />
        </div>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-2xl border border-sage/35 bg-sage-soft px-4 py-2.5 text-xs font-semibold text-sage-dark">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* TAB 1: PROGRAM REGISTRATIONS */}
      {activeTab === "registrations" && (
        <div className="space-y-4">
          {filteredRegistrations.length === 0 ? (
            <div className="rounded-3xl border border-border-warm bg-paper p-8 text-center text-sm text-ink-muted">
              Belum ada data pendaftaran yang cocok.
            </div>
          ) : (
            filteredRegistrations.map((reg) => (
              <RegistrationCard
                key={reg.id}
                record={reg}
                saving={savingId === reg.id}
                onSave={handleSaveRecord}
              />
            ))
          )}
        </div>
      )}

      {/* TAB 2: GROWTH CONSULTATIONS + SOP REFERRAL */}
      {activeTab === "consultations" && (
        <div className="space-y-4">
          {filteredConsultations.length === 0 ? (
            <div className="rounded-3xl border border-border-warm bg-paper p-8 text-center text-sm text-ink-muted">
              Belum ada permintaan konsultasi Growth Session yang cocok.
            </div>
          ) : (
            filteredConsultations.map((con) => (
              <ConsultationCard
                key={con.id}
                record={con}
                saving={savingId === con.id}
                onSave={handleSaveRecord}
              />
            ))
          )}
        </div>
      )}

      {/* TAB 3: SHARING SESSION INVITATIONS */}
      {activeTab === "invitations" && (
        <div className="space-y-4">
          {filteredInvitations.length === 0 ? (
            <div className="rounded-3xl border border-border-warm bg-paper p-8 text-center text-sm text-ink-muted">
              Belum ada undangan Sharing Session yang cocok.
            </div>
          ) : (
            filteredInvitations.map((inv) => (
              <InvitationCard
                key={inv.id}
                record={inv}
                saving={savingId === inv.id}
                onSave={handleSaveRecord}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}

function RegistrationCard({
  record,
  saving,
  onSave,
}: {
  record: ProgramRegistrationRecord;
  saving: boolean;
  onSave: (p: {
    table: "program_registrations";
    id: string;
    status: string;
    admin_notes?: string;
  }) => Promise<void>;
}) {
  const [status, setStatus] = useState<string>(record.status);
  const [notes, setNotes] = useState<string>(record.admin_notes ?? "");

  return (
    <div className="rounded-3xl border border-border-warm bg-paper p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-terracotta-soft px-3 py-0.5 text-[11px] font-semibold text-terracotta-dark">
              {record.program_category === "creative_class"
                ? "Creative Class"
                : "Development Program"}
            </span>
            <span className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-medium text-ink">
              {record.selected_module}
            </span>
            <span className="text-[11px] text-ink-muted">
              {new Date(record.created_at).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
          <h3 className="font-editorial text-xl font-semibold text-ink">
            {record.full_name}
          </h3>
          <p className="text-xs text-ink-muted">
            {record.email} • WA: {record.whatsapp}
            {record.institution_name ? ` • ${record.institution_name}` : ""}
            {record.age_or_grade ? ` (${record.age_or_grade})` : ""}
          </p>
        </div>

        <span className="rounded-xl border border-border-warm bg-cream px-3 py-1.5 text-xs font-medium text-ink">
          Jalur: {record.service_format}
        </span>
      </div>

      {record.goals_notes && (
        <p className="rounded-2xl bg-cream/80 p-3.5 text-xs leading-relaxed text-ink-muted">
          <strong className="text-ink">Tujuan / Catatan Peserta:</strong>{" "}
          {record.goals_notes}
        </p>
      )}

      <div className="grid gap-3 border-t border-border-warm pt-4 sm:grid-cols-12 sm:items-end">
        <div className="sm:col-span-3 space-y-1">
          <label className="block text-[11px] font-semibold text-ink-muted">
            Status Pendaftaran
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-xl border border-border-warm bg-cream px-3 py-2 text-xs text-ink"
          >
            <option value="new">Baru Masuk</option>
            <option value="contacted">Sudah Dihubungi</option>
            <option value="confirmed">Terkonfirmasi</option>
            <option value="completed">Selesai</option>
            <option value="cancelled">Dibatalkan</option>
          </select>
        </div>
        <div className="sm:col-span-7 space-y-1">
          <label className="block text-[11px] font-semibold text-ink-muted">
            Catatan Fasilitator / Admin
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Catat batch kelas, fasilitator, atau progres..."
            className="w-full rounded-xl border border-border-warm bg-cream px-3 py-2 text-xs text-ink"
          />
        </div>
        <div className="sm:col-span-2">
          <button
            type="button"
            disabled={saving}
            onClick={() =>
              onSave({
                table: "program_registrations",
                id: record.id,
                status,
                admin_notes: notes,
              })
            }
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-sage px-3.5 py-2 text-xs font-semibold text-white hover:bg-sage-dark disabled:opacity-60"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </div>
    </div>
  );
}

function ConsultationCard({
  record,
  saving,
  onSave,
}: {
  record: GrowthConsultationRecord;
  saving: boolean;
  onSave: (p: {
    table: "growth_consultations";
    id: string;
    status: string;
    admin_notes?: string;
    referral_flag?: boolean;
    referral_status?: "none" | "recommended" | "referred" | "followed_up";
    referral_partner_name?: string;
    assigned_facilitator?: string;
  }) => Promise<void>;
}) {
  const [status, setStatus] = useState<string>(record.status);
  const [facilitator, setFacilitator] = useState<string>(
    record.assigned_facilitator ?? ""
  );
  const [referralFlag, setReferralFlag] = useState<boolean>(record.referral_flag);
  const [referralStatus, setReferralStatus] = useState<
    "none" | "recommended" | "referred" | "followed_up"
  >(record.referral_status);
  const [referralPartner, setReferralPartner] = useState<string>(
    record.referral_partner_name ?? ""
  );
  const [notes, setNotes] = useState<string>(record.admin_notes ?? "");

  return (
    <div
      className={`rounded-3xl border bg-paper p-6 space-y-4 ${
        referralFlag
          ? "border-terracotta/55 ring-1 ring-terracotta/25"
          : "border-border-warm"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-sage-soft px-3 py-0.5 text-[11px] font-semibold text-sage-dark">
              {record.consultation_topic}
            </span>
            {referralFlag && (
              <span className="inline-flex items-center gap-1 rounded-full bg-terracotta px-2.5 py-0.5 text-[11px] font-semibold text-white">
                <ShieldAlert className="h-3 w-3" />
                SOP Rujukan Klinis Aktif
              </span>
            )}
            <span className="text-[11px] text-ink-muted">
              Jadwal: {record.preferred_date} • {record.preferred_time_slot}
            </span>
          </div>
          <h3 className="font-editorial text-xl font-semibold text-ink">
            {record.full_name}
            {record.preferred_name ? ` (${record.preferred_name})` : ""}
          </h3>
          <p className="text-xs text-ink-muted">
            {record.email} • WA: {record.whatsapp} • Kanal:{" "}
            {record.session_channel}
            {record.age ? ` • Usia ${record.age} thn` : ""}
          </p>
        </div>
      </div>

      <p className="rounded-2xl bg-cream/85 p-3.5 text-xs leading-relaxed text-ink">
        <strong className="text-sage-dark">Ringkasan Cerita Klien:</strong>{" "}
        {record.story_summary}
      </p>

      {/* SOP Referral & Operational Controls */}
      <div className="grid gap-3 rounded-2xl border border-border-warm bg-cream/55 p-4 sm:grid-cols-12">
        <div className="sm:col-span-3 space-y-1">
          <label className="block text-[11px] font-semibold text-ink-muted">
            Status Sesi
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-xl border border-border-warm bg-paper px-3 py-2 text-xs text-ink"
          >
            <option value="pending">Menunggu Jadwal</option>
            <option value="scheduled">Terjadwal</option>
            <option value="completed">Selesai</option>
            <option value="referred_clinical">Dirujuk Klinis (SOP)</option>
            <option value="cancelled">Dibatalkan</option>
          </select>
        </div>

        <div className="sm:col-span-3 space-y-1">
          <label className="block text-[11px] font-semibold text-ink-muted">
            Growth Partner Bertugas
          </label>
          <input
            type="text"
            value={facilitator}
            onChange={(e) => setFacilitator(e.target.value)}
            placeholder="Nama Growth Partner"
            className="w-full rounded-xl border border-border-warm bg-paper px-3 py-2 text-xs text-ink"
          />
        </div>

        <div className="sm:col-span-3 space-y-1">
          <label className="block text-[11px] font-semibold text-terracotta-dark">
            Status SOP Rujukan
          </label>
          <select
            value={referralStatus}
            onChange={(e) => {
              const next = e.target.value as
                | "none"
                | "recommended"
                | "referred"
                | "followed_up";
              setReferralStatus(next);
              if (next !== "none") setReferralFlag(true);
            }}
            className="w-full rounded-xl border border-border-warm bg-paper px-3 py-2 text-xs text-ink"
          >
            <option value="none">Tidak Perlu Rujukan</option>
            <option value="recommended">Disarankan Rujukan</option>
            <option value="referred">Sudah Dirujuk ke Mitra</option>
            <option value="followed_up">Sudah Ditindaklanjuti</option>
          </select>
        </div>

        <div className="sm:col-span-3 space-y-1">
          <label className="block text-[11px] font-semibold text-ink-muted">
            Mitra Psikolog / Psikiater
          </label>
          <input
            type="text"
            value={referralPartner}
            onChange={(e) => setReferralPartner(e.target.value)}
            placeholder="Nama klinik / mitra rujukan"
            className="w-full rounded-xl border border-border-warm bg-paper px-3 py-2 text-xs text-ink"
          />
        </div>

        <div className="sm:col-span-12 flex flex-wrap items-center justify-between gap-3 pt-1">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-terracotta-dark">
            <input
              type="checkbox"
              checked={referralFlag}
              onChange={(e) => setReferralFlag(e.target.checked)}
              className="h-4 w-4 rounded border-terracotta text-terracotta"
            />
            Tandai indikasi kebutuhan klinis (aktifkan protokol SOP Sistem
            Rujukan GUICO)
          </label>
        </div>

        <div className="sm:col-span-10 space-y-1">
          <label className="block text-[11px] font-semibold text-ink-muted">
            Catatan Sesi / Tindak Lanjut
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Catatan non-klinis atau dokumentasi rujukan..."
            className="w-full rounded-xl border border-border-warm bg-paper px-3 py-2 text-xs text-ink"
          />
        </div>

        <div className="sm:col-span-2 flex items-end">
          <button
            type="button"
            disabled={saving}
            onClick={() =>
              onSave({
                table: "growth_consultations",
                id: record.id,
                status,
                admin_notes: notes,
                referral_flag: referralFlag,
                referral_status: referralStatus,
                referral_partner_name: referralPartner,
                assigned_facilitator: facilitator,
              })
            }
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-sage px-3.5 py-2 text-xs font-semibold text-white hover:bg-sage-dark disabled:opacity-60"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </div>
    </div>
  );
}

function InvitationCard({
  record,
  saving,
  onSave,
}: {
  record: SharingInvitationRecord;
  saving: boolean;
  onSave: (p: {
    table: "sharing_invitations";
    id: string;
    status: string;
    admin_notes?: string;
  }) => Promise<void>;
}) {
  const [status, setStatus] = useState<string>(record.status);
  const [notes, setNotes] = useState<string>(record.admin_notes ?? "");

  return (
    <div className="rounded-3xl border border-border-warm bg-paper p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-sand px-3 py-0.5 text-[11px] font-semibold text-ink">
              {record.organization_type}
            </span>
            <span className="rounded-full bg-sage-soft px-2.5 py-0.5 text-[11px] font-semibold text-sage-dark">
              Tema: {record.theme_focus}
            </span>
            {record.proposed_date && (
              <span className="text-[11px] text-ink-muted">
                Rencana: {record.proposed_date}
              </span>
            )}
          </div>
          <h3 className="font-editorial text-xl font-semibold text-ink">
            {record.event_title}
          </h3>
          <p className="text-xs text-ink-muted">
            <strong>{record.organization_name}</strong> • PIC:{" "}
            {record.contact_person}
            {record.contact_role ? ` (${record.contact_role})` : ""} • WA:{" "}
            {record.whatsapp}
          </p>
        </div>

        <div className="text-right text-xs text-ink-muted">
          {record.estimated_participants && (
            <p className="font-semibold text-ink">
              ~{record.estimated_participants} peserta
            </p>
          )}
          {record.location_or_mode && <p>{record.location_or_mode}</p>}
        </div>
      </div>

      <p className="rounded-2xl bg-cream/80 p-3.5 text-xs leading-relaxed text-ink-muted">
        <strong className="text-ink">Kebutuhan Acara:</strong>{" "}
        {record.event_brief}
      </p>

      <div className="grid gap-3 border-t border-border-warm pt-4 sm:grid-cols-12 sm:items-end">
        <div className="sm:col-span-3 space-y-1">
          <label className="block text-[11px] font-semibold text-ink-muted">
            Status Kolaborasi
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-xl border border-border-warm bg-cream px-3 py-2 text-xs text-ink"
          >
            <option value="inquiry">Permohonan Masuk</option>
            <option value="reviewing">Sedang Ditinjau</option>
            <option value="proposal_sent">Proposal Terkirim</option>
            <option value="confirmed">Terkonfirmasi</option>
            <option value="completed">Terlaksana</option>
            <option value="declined">Tidak Dapat Dipenuhi</option>
          </select>
        </div>
        <div className="sm:col-span-7 space-y-1">
          <label className="block text-[11px] font-semibold text-ink-muted">
            Catatan Tim Partnership
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Catat pembicara yang ditugaskan, silabus, atau status MOU..."
            className="w-full rounded-xl border border-border-warm bg-cream px-3 py-2 text-xs text-ink"
          />
        </div>
        <div className="sm:col-span-2">
          <button
            type="button"
            disabled={saving}
            onClick={() =>
              onSave({
                table: "sharing_invitations",
                id: record.id,
                status,
                admin_notes: notes,
              })
            }
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#222B23] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#324034] disabled:opacity-60"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </div>
    </div>
  );
}
