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

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).
Tanpa `.env.local`, formulir dan Portal Admin otomatis menggunakan **Mode Preview Lokal** (`.guico-local-demo.json`) agar Anda dapat langsung menguji seluruh alur.

---

## Menghubungkan ke Supabase (Produksi)

1. Buat project Supabase baru (disarankan region **Southeast Asia / Singapore `ap-southeast-1`**).
2. Jalankan file migrasi dan seed secara berurutan di **SQL Editor** Supabase:
   - `supabase/migrations/202612120001_initial_schema.sql`
   - `supabase/seed.sql`
3. Buat akun admin pertama di **Authentication → Users** di dashboard Supabase, lalu daftarkan UUID user tersebut ke tabel `public.admin_profiles`:
   ```sql
   insert into public.admin_profiles (id, full_name, role)
   values ('<USER_UUID_DARI_AUTH_USERS>', 'Admin GUICO', 'super_admin');
   ```
4. Salin `.env.example` menjadi `.env.local` dan isi kredensial dari **Project Settings → API**:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<publishable-or-anon-key>
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

---

## Deploy ke Vercel

1. Push repositori ke GitHub/GitLab/Bitbucket, atau jalankan `vercel` dari root proyek.
2. Tambahkan Environment Variables di **Vercel Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` (URL produksi Vercel Anda)
3. Deploy ke produksi (`vercel --prod` atau otomatis via Git push).
