-- ============================================================================
-- GUICO | Learning and Development Center
-- Seed Data for 4 Core Programs & Services (from Official PRD)
-- ============================================================================

insert into public.programs (
  slug,
  category,
  title,
  tagline,
  facilitator_role,
  description,
  target_audiences,
  formats,
  modules,
  display_order
)
values
(
  'creative-class',
  'creative_class',
  'Creative Class',
  'Eksplorasi seni & sastra untuk portofolio karya dan prestasi non-akademik',
  'Creative Arts Facilitator',
  'Creative Class adalah kelas eksplorasi dan pengasahan keterampilan non-akademik dalam bidang seni dan sastra untuk membentuk portofolio karya, membangun prestasi, dan mengekspresikan diri secara positif.',
  array['Remaja & Pelajar', 'Orang Tua / Parents', 'Sekolah & Lembaga Pendidikan'],
  '[
    {"code":"webinar_gratis","name":"Webinar Gratis","badge":"Gratis","description":"Sesi pengenalan eksplorasi bakat seni dan sastra terbuka untuk remaja dan pelajar."},
    {"code":"workshop_berbayar","name":"Workshop Berbayar","badge":"Intensif","description":"Kelas praktik terbimbing untuk menghasilkan karya nyata bersama Creative Arts Facilitator."},
    {"code":"premium_all_access","name":"Premium Member All Access Workshop","badge":"All Access","description":"Akses penuh ke seluruh seri workshop Creative Class, review portofolio, dan komunitas kreatif."},
    {"code":"mpls_lomba","name":"MPLS: Mentoring Persiapan Lomba Siswa (FLS3N, FTBI)","badge":"Prestasi","description":"Pendampingan intensif persiapan kompetisi seni dan sastra tingkat sekolah hingga nasional."},
    {"code":"pmb_privat","name":"PMB: Pendampingan Minat Bakat (Les Privat Seni)","badge":"Privat","description":"Bimbingan personal satu-lawan-satu sesuai minat bakat seni dan gaya belajar peserta."}
  ]'::jsonb,
  '[
    {"order":1,"title":"Tulis dan Baca Puisi","tag":"Sastra"},
    {"order":2,"title":"Penulisan Cerpen","tag":"Sastra"},
    {"order":3,"title":"Mendongeng","tag":"Sastra & Tutur"},
    {"order":4,"title":"Vokal dan Padus","tag":"Musik"},
    {"order":5,"title":"Musik Modern","tag":"Musik"},
    {"order":6,"title":"Musik Tradisional","tag":"Musik"},
    {"order":7,"title":"Teater / Seni Peran","tag":"Pertunjukan"},
    {"order":8,"title":"Melukis","tag":"Seni Rupa"},
    {"order":9,"title":"Seni Kriya (Craftsmanship)","tag":"Seni Rupa"},
    {"order":10,"title":"Fotografi","tag":"Visual"},
    {"order":11,"title":"Videografi / Filmmaking","tag":"Visual"}
  ]'::jsonb,
  1
),
(
  'development-program',
  'development_program',
  'Development Program',
  'Mengenali diri, merancang karir & studi lanjut, serta membangun life skills aplikatif',
  'Growth Partner / Instruktur Terlatih',
  'Kelas terstruktur untuk membekali peserta dalam mengenali diri, membuat perencanaan karir dan studi lanjutan yang matang, serta membangun life skills dan soft skills yang aplikatif dan bermanfaat dalam hidup.',
  array['Remaja & Pelajar', 'Orang Tua / Parents', 'Sekolah & Lembaga Pendidikan'],
  '[
    {"code":"webinar_career","name":"Webinar Gratis: Career & Study Plan — Temukan Arah Masa Depanmu","badge":"Gratis","description":"Sesi pemetaan minat, potensi, dan langkah awal merancang studi lanjut serta karir."},
    {"code":"workshop_seminar","name":"Workshop / Seminar Berbayar","badge":"Terstruktur","description":"Pelatihan mendalam mengenai pengenalan karakter, regulasi emosi, komunikasi, dan public speaking."},
    {"code":"member_area","name":"Member Area (All Access)","badge":"All Access","description":"Akses materi terstruktur, asesmen pengembangan diri, dan pendampingan berkelanjutan."}
  ]'::jsonb,
  '[
    {"order":1,"title":"Analisis Garis Tangan (Rahmat)","tag":"Pengenalan Diri"},
    {"order":2,"title":"Analisis Tulisan Tangan (Jutana)","tag":"Pengenalan Diri"},
    {"order":3,"title":"Analisis Karakter Menurut Teori Psikologi","tag":"Pengenalan Diri"},
    {"order":4,"title":"Analisis 8 Kecerdasan Majemuk","tag":"Potensi"},
    {"order":5,"title":"Mengenal Karakter Berdasarkan Mesin Kecerdasan Sidik Jari (STIFIn)","tag":"Potensi"},
    {"order":6,"title":"Mengenal Emosi dan Regulasi Emosi","tag":"Kesejahteraan"},
    {"order":7,"title":"Skill Komunikasi","tag":"Soft Skills"},
    {"order":8,"title":"Public Speaking","tag":"Soft Skills"}
  ]'::jsonb,
  2
),
(
  'growth-session',
  'growth_session',
  'Growth Session',
  'Ruang aman konsultasi non-klinis untuk mengurai masalah harian secara jernih',
  'Growth Partner',
  'Program layanan konsultasi non-klinis dari GUICO untuk mengurai masalah harian dan mencari sudut pandang baru agar klien dapat mengambil keputusan dengan lebih jernih serta menemukan solusi yang praktis dan realistis.',
  array['Remaja & Pelajar', 'Orang Tua / Parents'],
  '[
    {"code":"webinar_live","name":"Webinar dan/atau Live Sosial Media","badge":"Terbuka","description":"Diskusi interaktif dan Q&A terbuka seputar keseimbangan emosi, relasi, dan pertumbuhan diri."},
    {"code":"konsultasi_harian","name":"Pendaftaran Konsultasi Setiap Hari","badge":"Safe Space","description":"Sesi diskusi personal non-klinis bersama Growth Partner dengan jadwal fleksibel setiap hari."}
  ]'::jsonb,
  '[
    {"order":1,"title":"Perencanaan Karir dan Studi Lanjut","tag":"Masa Depan"},
    {"order":2,"title":"Pertemanan dan Hubungan Sosial","tag":"Relasi"},
    {"order":3,"title":"Percintaan","tag":"Relasi"},
    {"order":4,"title":"Keluarga","tag":"Parenting & Keluarga"},
    {"order":5,"title":"Manajemen Stres","tag":"Kesejahteraan"}
  ]'::jsonb,
  3
),
(
  'sharing-session',
  'sharing_session',
  'Sharing Session',
  'Undangan pembicara, roadshow, dan fasilitator acara edukatif interaktif',
  'Growth Partner & Creative Arts Facilitator',
  'Layanan pemenuhan undangan pembicara, roadshow, dan fasilitator acara interaktif yang dirancang khusus untuk kebutuhan sekolah, organisasi, kelompok orang tua, maupun komunitas umum.',
  array['Sekolah & Lembaga Pendidikan', 'Orang Tua / Parents', 'Komunitas, Organisasi, & Instansi'],
  '[
    {"code":"webinar_gratis_sharing","name":"Webinar Gratis (Tema: Creative Class / Development Class)","badge":"Kolaborasi","description":"Sesi webinar edukatif kolaboratif bersama sekolah, komunitas, atau organisasi."},
    {"code":"undangan_pemateri","name":"Undangan Pemateri Workshop/Seminar Berbayar (Tema: Creative / Development Class)","badge":"Pembicara","description":"Menghadirkan fasilitator ahli GUICO sebagai narasumber atau pelatih acara institusi Anda."},
    {"code":"penyelenggaraan_workshop_growth","name":"Menyelenggarakan Workshop/Seminar Berbayar (Tema: Growth Session)","badge":"Event Partner","description":"Kolaborasi penyelenggaraan seminar kesejahteraan emosional, parenting, dan safe space bagi siswa, guru, maupun orang tua."}
  ]'::jsonb,
  '[
    {"order":1,"title":"Webinar Gratis (Tema Creative Class / Development Class)","tag":"Komunitas & Sekolah"},
    {"order":2,"title":"Undangan Pemateri Workshop/Seminar Berbayar (Creative & Development)","tag":"Institusi"},
    {"order":3,"title":"Penyelenggaraan Workshop/Seminar Berbayar (Tema Growth Session)","tag":"Kesejahteraan Emosional"}
  ]'::jsonb,
  4
)
on conflict (slug) do update set
  title = excluded.title,
  tagline = excluded.tagline,
  facilitator_role = excluded.facilitator_role,
  description = excluded.description,
  target_audiences = excluded.target_audiences,
  formats = excluded.formats,
  modules = excluded.modules,
  display_order = excluded.display_order;
