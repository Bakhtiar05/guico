import { z } from "zod";

export const programRegistrationSchema = z.object({
  program_category: z.enum(["creative_class", "development_program"]),
  service_format: z.string().min(2, "Pilih jalur atau format layanan"),
  selected_module: z.string().min(2, "Pilih modul atau sesi yang diminati"),
  full_name: z.string().min(2, "Nama lengkap minimal 2 karakter").max(120),
  email: z.string().email("Masukkan alamat email yang valid"),
  whatsapp: z
    .string()
    .min(9, "Masukkan nomor WhatsApp aktif")
    .max(24, "Nomor WhatsApp terlalu panjang"),
  audience_type: z.enum([
    "remaja_pelajar",
    "orang_tua",
    "sekolah_lembaga",
    "komunitas_umum",
  ]),
  age_or_grade: z.string().max(60).optional().default(""),
  institution_name: z.string().max(140).optional().default(""),
  goals_notes: z.string().max(1200).optional().default(""),
  ethics_consent: z.literal(true, {
    message: "Anda wajib menyetujui pemahaman batas layanan non-klinis GUICO",
  }),
});

export const growthConsultationSchema = z.object({
  full_name: z.string().min(2, "Nama lengkap minimal 2 karakter").max(120),
  preferred_name: z.string().max(60).optional().default(""),
  email: z.string().email("Masukkan alamat email yang valid"),
  whatsapp: z
    .string()
    .min(9, "Masukkan nomor WhatsApp aktif")
    .max(24, "Nomor WhatsApp terlalu panjang"),
  audience_type: z.enum(["remaja_pelajar", "orang_tua", "dewasa_muda", "lainnya"]),
  age: z
    .union([z.coerce.number().int().min(10).max(90), z.literal("")])
    .optional()
    .transform((v) => (v === "" || v === undefined ? null : v)),
  consultation_topic: z.enum([
    "Perencanaan Karir dan Studi Lanjut",
    "Pertemanan dan Hubungan Sosial",
    "Percintaan",
    "Keluarga",
    "Manajemen Stres",
    "Lainnya",
  ]),
  session_channel: z.enum([
    "online_video",
    "online_chat",
    "tatap_muka",
    "live_webinar",
  ]),
  preferred_date: z.string().min(8, "Pilih tanggal sesi konsultasi"),
  preferred_time_slot: z.string().min(3, "Pilih rentang waktu konsultasi"),
  story_summary: z
    .string()
    .min(15, "Ceritakan singkat hal yang ingin didiskusikan (minimal 15 karakter)")
    .max(2000),
  non_clinical_disclaimer_accepted: z.literal(true, {
    message:
      "Anda wajib menyetujui disclaimer bahwa Growth Session adalah layanan non-klinis dengan sistem rujukan profesional",
  }),
});

export const sharingInvitationSchema = z.object({
  organization_name: z
    .string()
    .min(2, "Nama sekolah, komunitas, atau instansi wajib diisi")
    .max(160),
  organization_type: z.enum([
    "sekolah",
    "lembaga_pendidikan",
    "komunitas",
    "organisasi",
    "kelompok_orang_tua",
    "instansi_perusahaan",
  ]),
  contact_person: z.string().min(2, "Nama penanggung jawab wajib diisi").max(120),
  contact_role: z.string().max(100).optional().default(""),
  email: z.string().email("Masukkan alamat email yang valid"),
  whatsapp: z
    .string()
    .min(9, "Masukkan nomor WhatsApp aktif")
    .max(24, "Nomor WhatsApp terlalu panjang"),
  event_title: z.string().min(3, "Judul atau tema acara wajib diisi").max(180),
  session_format: z.enum([
    "webinar_gratis",
    "undangan_pemateri_berbayar",
    "penyelenggaraan_workshop_growth",
    "roadshow_pendampingan_lomba",
  ]),
  theme_focus: z.enum([
    "Creative Class",
    "Development Class",
    "Growth Session",
    "Kombinasi",
  ]),
  estimated_participants: z
    .union([z.coerce.number().int().min(1).max(10000), z.literal("")])
    .optional()
    .transform((v) => (v === "" || v === undefined ? null : v)),
  proposed_date: z.string().optional().default(""),
  location_or_mode: z.string().max(160).optional().default(""),
  event_brief: z
    .string()
    .min(15, "Jelaskan singkat kebutuhan acara Anda (minimal 15 karakter)")
    .max(2000),
});

export const adminUpdateRecordSchema = z.object({
  table: z.enum([
    "program_registrations",
    "growth_consultations",
    "sharing_invitations",
  ]),
  id: z.string().min(1),
  status: z.string().min(1),
  admin_notes: z.string().max(2000).optional(),
  referral_flag: z.boolean().optional(),
  referral_status: z
    .enum(["none", "recommended", "referred", "followed_up"])
    .optional(),
  referral_partner_name: z.string().max(160).optional(),
  assigned_facilitator: z.string().max(120).optional(),
});

export type ProgramRegistrationInput = z.infer<typeof programRegistrationSchema>;
export type GrowthConsultationInput = z.infer<typeof growthConsultationSchema>;
export type SharingInvitationInput = z.infer<typeof sharingInvitationSchema>;
