# GUICO | Learning and Development Center

Website resmi **GUICO Learning and Development Center** — pusat edukasi, pengembangan diri, eksplorasi minat bakat non-akademik, perencanaan karir, dan pendampingan kesejahteraan emosional non-klinis (*safe space*) untuk remaja, orang tua, sekolah, lembaga, dan komunitas.

## Tech Stack
- **Frontend & Backend**: Next.js (App Router, TypeScript, Tailwind CSS v4)
- **Database & Auth**: Supabase PostgreSQL + Row Level Security (RLS) + Supabase Auth
- **Hosting**: Vercel (`vercel.json` dikonfigurasi untuk region `sin1` / Singapura)
- **Validasi**: Zod

## Fitur Utama Berdasarkan PRD GUICO
1. **Profil & Nilai Utama**: *Empathetic Growth*, *Creative Expression*, *Clarity & Well-being*, *Legal & Professional Safety*, dan **Sistem Rujukan (Referral System)**.
2. **4 Pilar Program & Layanan (`/program`)**:
   - **01. Creative Class** (*Creative Arts Facilitator*) — 5 jalur layanan (Webinar Gratis, Workshop Berbayar, Premium All Access, MPLS FLS3N/FTBI, PMB Les Privat Seni) & 11 modul seni-sastra.
   - **02. Development Program** (*Growth Partner / Instruktur Terlatih*) — 3 jalur layanan & 8 modul pengenalan diri, karir, dan *life skills*.
   - **03. Growth Session** (*Growth Partner*) — Konsultasi non-klinis harian dengan 5 topik utama & persetujuan etika non-klinis.
   - **04. Sharing Session** (*Growth Partner & Creative Arts Facilitator*) — Undangan pembicara, roadshow, dan workshop sekolah/komunitas.
3. **Formulir Interaktif Terintegrasi Database**:
   - `/daftar` → `POST /api/registrations`
   - `/konsultasi` → `POST /api/consultations`
   - `/kolaborasi` → `POST /api/invitations`
4. **Halaman Etika & SOP Sistem Rujukan (`/etika`)**: Standar komunikasi, batas layanan non-klinis, dan 4 tahap SOP rujukan ke mitra psikolog/psikiater profesional.
5. **Portal Admin & Fasilitator (`/admin` & `/admin/login`)**:
   - Kelola data masuk untuk Pendaftaran Kelas, Konsultasi Growth Session, dan Undangan Sharing Session.
   - Dilengkapi kontrol **SOP Sistem Rujukan** (`referral_flag`, `referral_status`, `referral_partner_name`) dan penugasan fasilitator.
   - Mendukung **Mode Preview Lokal** secara otomatis bila kredensial Supabase belum diisi.

---

