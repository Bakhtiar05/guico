import fs from "fs/promises";
import path from "path";

export interface ProgramRegistrationRecord {
  id: string;
  program_category: "creative_class" | "development_program";
  service_format: string;
  selected_module: string;
  full_name: string;
  email: string;
  whatsapp: string;
  audience_type: "remaja_pelajar" | "orang_tua" | "sekolah_lembaga" | "komunitas_umum";
  age_or_grade: string | null;
  institution_name: string | null;
  goals_notes: string | null;
  ethics_consent: boolean;
  status: "new" | "contacted" | "confirmed" | "completed" | "cancelled";
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface GrowthConsultationRecord {
  id: string;
  full_name: string;
  preferred_name: string | null;
  email: string;
  whatsapp: string;
  audience_type: "remaja_pelajar" | "orang_tua" | "dewasa_muda" | "lainnya";
  age: number | null;
  consultation_topic: string;
  session_channel: "online_video" | "online_chat" | "tatap_muka" | "live_webinar";
  preferred_date: string;
  preferred_time_slot: string;
  story_summary: string;
  non_clinical_disclaimer_accepted: boolean;
  referral_flag: boolean;
  referral_status: "none" | "recommended" | "referred" | "followed_up";
  referral_partner_name: string | null;
  assigned_facilitator: string | null;
  status: "pending" | "scheduled" | "completed" | "referred_clinical" | "cancelled";
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface SharingInvitationRecord {
  id: string;
  organization_name: string;
  organization_type: string;
  contact_person: string;
  contact_role: string | null;
  email: string;
  whatsapp: string;
  event_title: string;
  session_format: string;
  theme_focus: string;
  estimated_participants: number | null;
  proposed_date: string | null;
  location_or_mode: string | null;
  event_brief: string;
  status: "inquiry" | "reviewing" | "proposal_sent" | "confirmed" | "completed" | "declined";
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

interface LocalDemoData {
  program_registrations: ProgramRegistrationRecord[];
  growth_consultations: GrowthConsultationRecord[];
  sharing_invitations: SharingInvitationRecord[];
}

const DEMO_FILE_PATH = path.join(process.cwd(), ".guico-local-demo.json");

const INITIAL_DEMO_DATA: LocalDemoData = {
  program_registrations: [
    {
      id: "demo-reg-01",
      program_category: "creative_class",
      service_format: "MPLS: Mentoring Persiapan Lomba Siswa (FLS3N, FTBI)",
      selected_module: "Tulis dan Baca Puisi",
      full_name: "Nadia Putri Larasati",
      email: "nadia.larasati@example.com",
      whatsapp: "081234567890",
      audience_type: "remaja_pelajar",
      age_or_grade: "16 tahun / Kelas XI SMA",
      institution_name: "SMA Negeri 3 Bandung",
      goals_notes:
        "Ingin mengasah teknik baca puisi dan membangun portofolio sastra untuk persiapan FLS3N tingkat provinsi.",
      ethics_consent: true,
      status: "confirmed",
      admin_notes: "Dijadwalkan bersama Creative Arts Facilitator (Batch Sastra).",
      created_at: "2026-12-10T03:15:00.000Z",
      updated_at: "2026-12-10T06:30:00.000Z",
    },
    {
      id: "demo-reg-02",
      program_category: "development_program",
      service_format: "Webinar Gratis: Career & Study Plan",
      selected_module: "Analisis 8 Kecerdasan Majemuk",
      full_name: "Raka Pradipta",
      email: "raka.pradipta@example.com",
      whatsapp: "085712349876",
      audience_type: "remaja_pelajar",
      age_or_grade: "17 tahun / Kelas XII",
      institution_name: "SMK Karya Nusantara",
      goals_notes:
        "Masih bingung menentukan jurusan kuliah yang selaras antara desain visual dan komunikasi.",
      ethics_consent: true,
      status: "new",
      admin_notes: null,
      created_at: "2026-12-11T08:45:00.000Z",
      updated_at: "2026-12-11T08:45:00.000Z",
    },
  ],
  growth_consultations: [
    {
      id: "demo-con-01",
      full_name: "Alya Rahmadani",
      preferred_name: "Alya",
      email: "alya.rahmadani@example.com",
      whatsapp: "081398765432",
      audience_type: "remaja_pelajar",
      age: 18,
      consultation_topic: "Perencanaan Karir dan Studi Lanjut",
      session_channel: "online_video",
      preferred_date: "2026-12-14",
      preferred_time_slot: "Sore (16.00 – 19.00 WIB)",
      story_summary:
        "Merasa tertekan memilih jurusan kuliah antara keinginan orang tua dan minat di bidang seni kriya serta desain.",
      non_clinical_disclaimer_accepted: true,
      referral_flag: false,
      referral_status: "none",
      referral_partner_name: null,
      assigned_facilitator: "Growth Partner — Tim GUICO",
      status: "scheduled",
      admin_notes: "Sesi awal difokuskan pada pemetaan prioritas dan strategi komunikasi dengan orang tua.",
      created_at: "2026-12-11T04:00:00.000Z",
      updated_at: "2026-12-11T07:20:00.000Z",
    },
    {
      id: "demo-con-02",
      full_name: "Ibu Ratna Wijaya",
      preferred_name: "Bu Ratna",
      email: "ratna.wijaya@example.com",
      whatsapp: "081223344556",
      audience_type: "orang_tua",
      age: 44,
      consultation_topic: "Keluarga",
      session_channel: "online_video",
      preferred_date: "2026-12-15",
      preferred_time_slot: "Pagi (09.00 – 12.00 WIB)",
      story_summary:
        "Ingin belajar membangun komunikasi yang lebih hangat tanpa konflik dengan anak remaja kelas 9 SMP.",
      non_clinical_disclaimer_accepted: true,
      referral_flag: false,
      referral_status: "none",
      referral_partner_name: null,
      assigned_facilitator: null,
      status: "pending",
      admin_notes: null,
      created_at: "2026-12-11T13:10:00.000Z",
      updated_at: "2026-12-11T13:10:00.000Z",
    },
  ],
  sharing_invitations: [
    {
      id: "demo-shr-01",
      organization_name: "SMP Harapan Bangsa Yogyakarta",
      organization_type: "sekolah",
      contact_person: "Drs. Hendra Kusuma",
      contact_role: "Wakil Kepala Sekolah Bidang Kesiswaan",
      email: "hendra.kusuma@smpharapan.sch.id",
      whatsapp: "081122334455",
      event_title: "Workshop Kesejahteraan Emosional & Persiapan FLS3N 2027",
      session_format: "penyelenggaraan_workshop_growth",
      theme_focus: "Kombinasi",
      estimated_participants: 180,
      proposed_date: "2027-01-22",
      location_or_mode: "Aula Sekolah (Tatap Muka)",
      event_brief:
        "Kami ingin mengundang Growth Partner dan Creative Arts Facilitator GUICO untuk sesi pengenalan regulasi emosi bagi siswa kelas 8 serta klinik persiapan lomba seni sastra.",
      status: "reviewing",
      admin_notes: "Menyiapkan proposal silabus 2 sesi (Growth Session + MPLS Seni).",
      created_at: "2026-12-10T09:00:00.000Z",
      updated_at: "2026-12-11T02:00:00.000Z",
    },
  ],
};

let memoryStore: LocalDemoData | null = null;

async function readDemoStore(): Promise<LocalDemoData> {
  try {
    const raw = await fs.readFile(DEMO_FILE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as LocalDemoData;
    memoryStore = parsed;
    return parsed;
  } catch {
    if (!memoryStore) {
      memoryStore = structuredClone(INITIAL_DEMO_DATA);
    }
    try {
      await fs.writeFile(
        DEMO_FILE_PATH,
        JSON.stringify(memoryStore, null, 2),
        "utf-8"
      );
    } catch {
      // Read-only filesystem fallback (e.g., serverless preview without Supabase)
    }
    return memoryStore;
  }
}

async function writeDemoStore(data: LocalDemoData): Promise<void> {
  memoryStore = data;
  try {
    await fs.writeFile(DEMO_FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch {
    // Keep in-memory state if filesystem is read-only
  }
}

export async function getAllDemoData(): Promise<LocalDemoData> {
  return readDemoStore();
}

export async function addDemoProgramRegistration(
  record: Omit<ProgramRegistrationRecord, "id" | "status" | "admin_notes" | "created_at" | "updated_at">
): Promise<ProgramRegistrationRecord> {
  const store = await readDemoStore();
  const now = new Date().toISOString();
  const created: ProgramRegistrationRecord = {
    ...record,
    id: `local-reg-${Date.now()}`,
    status: "new",
    admin_notes: null,
    created_at: now,
    updated_at: now,
  };
  store.program_registrations.unshift(created);
  await writeDemoStore(store);
  return created;
}

export async function addDemoGrowthConsultation(
  record: Omit<
    GrowthConsultationRecord,
    | "id"
    | "referral_flag"
    | "referral_status"
    | "referral_partner_name"
    | "assigned_facilitator"
    | "status"
    | "admin_notes"
    | "created_at"
    | "updated_at"
  >
): Promise<GrowthConsultationRecord> {
  const store = await readDemoStore();
  const now = new Date().toISOString();
  const created: GrowthConsultationRecord = {
    ...record,
    id: `local-con-${Date.now()}`,
    referral_flag: false,
    referral_status: "none",
    referral_partner_name: null,
    assigned_facilitator: null,
    status: "pending",
    admin_notes: null,
    created_at: now,
    updated_at: now,
  };
  store.growth_consultations.unshift(created);
  await writeDemoStore(store);
  return created;
}

export async function addDemoSharingInvitation(
  record: Omit<SharingInvitationRecord, "id" | "status" | "admin_notes" | "created_at" | "updated_at">
): Promise<SharingInvitationRecord> {
  const store = await readDemoStore();
  const now = new Date().toISOString();
  const created: SharingInvitationRecord = {
    ...record,
    id: `local-shr-${Date.now()}`,
    status: "inquiry",
    admin_notes: null,
    created_at: now,
    updated_at: now,
  };
  store.sharing_invitations.unshift(created);
  await writeDemoStore(store);
  return created;
}

export async function updateDemoRecord(payload: {
  table: "program_registrations" | "growth_consultations" | "sharing_invitations";
  id: string;
  status: string;
  admin_notes?: string;
  referral_flag?: boolean;
  referral_status?: "none" | "recommended" | "referred" | "followed_up";
  referral_partner_name?: string;
  assigned_facilitator?: string;
}): Promise<boolean> {
  const store = await readDemoStore();
  const now = new Date().toISOString();

  if (payload.table === "program_registrations") {
    const item = store.program_registrations.find((r) => r.id === payload.id);
    if (!item) return false;
    item.status = payload.status as ProgramRegistrationRecord["status"];
    if (payload.admin_notes !== undefined) item.admin_notes = payload.admin_notes;
    item.updated_at = now;
  } else if (payload.table === "growth_consultations") {
    const item = store.growth_consultations.find((r) => r.id === payload.id);
    if (!item) return false;
    item.status = payload.status as GrowthConsultationRecord["status"];
    if (payload.admin_notes !== undefined) item.admin_notes = payload.admin_notes;
    if (payload.referral_flag !== undefined) item.referral_flag = payload.referral_flag;
    if (payload.referral_status !== undefined) item.referral_status = payload.referral_status;
    if (payload.referral_partner_name !== undefined) {
      item.referral_partner_name = payload.referral_partner_name || null;
    }
    if (payload.assigned_facilitator !== undefined) {
      item.assigned_facilitator = payload.assigned_facilitator || null;
    }
    item.updated_at = now;
  } else if (payload.table === "sharing_invitations") {
    const item = store.sharing_invitations.find((r) => r.id === payload.id);
    if (!item) return false;
    item.status = payload.status as SharingInvitationRecord["status"];
    if (payload.admin_notes !== undefined) item.admin_notes = payload.admin_notes;
    item.updated_at = now;
  }

  await writeDemoStore(store);
  return true;
}
