export type ActivityCategory = "PMB" | "MPLS" | "AKSEN";

export type ParticipantCategory = "Remaja" | "Orang Tua" | "Pendidik/Guru";

export type EventProgramType = "Creative Program" | "Development Program";

export interface GuicoServiceOffering {
  id: string;
  title: string;
  badge: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;
}

export interface GuicoPillar {
  id: string;
  title: string;
  facilitator: string;
  tagline: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface GuicoEvent {
  slug: string;
  title: string;
  subtitle: string;
  programType: EventProgramType;
  format: string;
  activityCategory: ActivityCategory;
  participantCategories: ParticipantCategory[];
  mentalHealthTheme: string;
  date: string;
  time: string;
  platform: string;
  speaker: string;
  speakerRole: string;
  quotaInfo: string;
  priceLabel: string;
  isClosed?: boolean;
  closedReason?: string;
  summary: string;
  description: string[];
  keyTakeaways: string[];
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface GuicoArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  audienceTag: ParticipantCategory;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  lead: string;
  sections: ArticleSection[];
  keyInsight: string;
}

export interface CommentItem {
  id: string;
  name: string;
  initials: string;
  timestamp: string;
  message: string;
}

export const ACTIVITY_CATEGORIES: {
  code: ActivityCategory;
  label: string;
  fullName: string;
}[] = [
  {
    code: "PMB",
    label: "PMB",
    fullName: "Pendampingan Minat Bakat",
  },
  {
    code: "MPLS",
    label: "MPLS",
    fullName: "Mentoring Persiapan Lomba Siswa",
  },
  {
    code: "AKSEN",
    label: "AKSEN",
    fullName: "Ajang Kreasi & Ekspresi Seni Edukatif",
  },
];

export const PARTICIPANT_CATEGORIES: ParticipantCategory[] = [
  "Remaja",
  "Orang Tua",
  "Pendidik/Guru",
];

export const MENTAL_HEALTH_THEMES: string[] = [
  "Regulasi Emosi & Manajemen Stres Harian",
  "Kesehatan Mental Remaja & Ruang Aman Bebas Stigma",
  "Komunikasi Empatik & Kesehatan Mental Keluarga",
  "Kesejahteraan Emosional & Pencegahan Burnout Pendidik/Guru",
  "Kepercayaan Diri, Penanganan Kecemasan Akademik & Masa Depan",
  "Ekspresi Kreatif sebagai Penyaluran Emosi Positif (Non-Klinis)",
];

export const CONSULTATION_TIME_SLOTS: string[] = [
  "Pagi (09.00 - 12.00 WIB)",
  "Siang (13.00 - 16.00 WIB)",
  "Sore (16.00 - 19.00 WIB)",
  "Malam (19.00 - 21.00 WIB)",
];

/**
 * Verbatim Consent Text — PRD Section 5 [Rev #28]
 * Dimulai langsung dari kalimat verbatim tanpa pengantar tambahan.
 */
export const CONSENT_TEXT_VERBATIM =
  "Layanan kami bukan bentuk konseling medis atau terapi psikologis. Apabila ditemukan indikasi kebutuhan penanganan kesehatan mental klinis, kami menyediakan sistem rujukan ke mitra psikolog profesional.";

export const HERO_CONTENT = {
  eyebrow: "Guico Learning and Development Center",
  headline:
    "Siap Mengasah Bakat, Merancang Masa Depan, atau Berkolaborasi dengan Kami?",
  subheadline:
    "Ruang aman non-klinis untuk tumbuh, berkarya, dan menemukan arah hidup bersama pendamping yang hangat, objektif, serta bebas stigma bagi remaja, orang tua, dan pendidik.",
  primaryCtaLabel: "Booking Konsultasi",
  primaryCtaHref: "/#booking-konsultasi",
  secondaryCtaLabel: "Jelajahi Webinar & Event",
  secondaryCtaHref: "/event",
};

export const SERVICE_OFFERINGS: GuicoServiceOffering[] = [
  {
    id: "growth-session",
    title: "Growth Session",
    badge: "Layanan Harian",
    summary:
      "Layanan konsultasi personal non-klinis bersama Growth Partner untuk mengurai tantangan harian, regulasi emosi, dan pengambilan keputusan secara jernih.",
    highlights: [
      "Tersedia setiap hari dengan jadwal fleksibel",
      "Pendekatan empatik, objektif, dan bebas penghakiman",
      "Dilengkapi standar keamanan etis dan rujukan profesional",
    ],
    ctaLabel: "Booking Konsultasi",
    ctaHref: "/konsultasi",
    featured: true,
  },
  {
    id: "webinar-event",
    title: "Webinar (Event)",
    badge: "Sesi Interaktif",
    summary:
      "Rangkaian sesi edukasi daring dan interaktif bertema kesehatan mental preventif, pengembangan diri, serta ekspresi kreatif dalam kategori PMB, MPLS, dan AKSEN.",
    highlights: [
      "Terbuka untuk kategori peserta Remaja, Orang Tua, dan Pendidik/Guru",
      "Pendaftaran spesifik sesuai topik pada setiap halaman detail event",
      "Dipandu langsung oleh fasilitator dan praktisi berpengalaman",
    ],
    ctaLabel: "Lihat Daftar Event",
    ctaHref: "/event",
  },
  {
    id: "premium-member",
    title: "Premium Member",
    badge: "Keanggotaan Eksklusif",
    summary:
      "Akses keanggotaan berkelanjutan bagi peserta yang ingin mengikuti rangkaian Creative Program, Development Program, dan sesi pengayaan eksklusif Guico secara menyeluruh.",
    highlights: [
      "Prioritas akses ke seluruh rangkaian Webinar (Event) unggulan",
      "Pendampingan portofolio karya dan pemetaan pengembangan diri",
      "Komunitas belajar yang suportif, aman, dan bertumbuh bersama",
    ],
    ctaLabel: "Booking Konsultasi",
    ctaHref: "/konsultasi",
  },
];

export const FOUR_PILLARS: GuicoPillar[] = [
  {
    id: "creative-program",
    title: "Creative Program",
    facilitator: "Creative Arts Facilitator",
    tagline:
      "Eksplorasi seni, sastra, dan ekspresi kreatif untuk membangun karya serta kepercayaan diri",
    description:
      "Program eksplorasi dan pengasahan potensi non-akademik di bidang seni, sastra, tutur, musik, dan visual melalui kegiatan PMB, MPLS, serta AKSEN yang inklusif.",
    highlights: [
      "Pendampingan Minat Bakat (PMB) sesuai ritme belajar peserta",
      "Mentoring Persiapan Lomba Siswa (MPLS) seperti FLS3N dan FTBI",
      "Ajang Kreasi & Ekspresi Seni Edukatif (AKSEN) sebagai penyaluran emosi positif",
    ],
    ctaLabel: "Lihat Event Creative Program",
    ctaHref: "/event",
  },
  {
    id: "development-program",
    title: "Development Program",
    facilitator: "Growth Partner & Instruktur Terlatih",
    tagline:
      "Pengenalan potensi diri, perencanaan karir & studi lanjut, serta penguatan life skills",
    description:
      "Program pengembangan kapasitas diri terarah untuk mengenali karakter, merancang peta jalan studi lanjut dan karir, serta membangun komunikasi dan regulasi emosi.",
    highlights: [
      "Pemetaan minat, karakter, dan arah masa depan secara terukur",
      "Penguatan soft skills komunikasi, kepemimpinan, dan adaptasi",
      "Pendaftaran terintegrasi langsung pada jadwal event terkait",
    ],
    ctaLabel: "Lihat Event Development Program",
    ctaHref: "/event",
  },
  {
    id: "growth-session-pillar",
    title: "Growth Session",
    facilitator: "Growth Partner",
    tagline:
      "Ruang aman diskusi non-klinis untuk mengurai kerumitan harian secara jernih dan realistis",
    description:
      "Pendampingan personal non-klinis setiap hari bagi individu maupun orang tua untuk memahami dinamika emosi, relasi sosial, keluarga, dan manajemen stres harian.",
    highlights: [
      "Ruang cerita rahasia yang hangat, aman, dan bebas stigma",
      "Membantu menemukan sudut pandang baru dan langkah praktis",
      "Menjunjung batas profesi tegas dengan sistem rujukan psikolog mitra",
    ],
    ctaLabel: "Booking Konsultasi",
    ctaHref: "/konsultasi",
  },
  {
    id: "sharing-session",
    title: "Sharing Session",
    facilitator: "Growth Partner & Creative Arts Facilitator",
    tagline:
      "Kolaborasi penyelenggaraan webinar dan workshop edukatif untuk sekolah, keluarga, dan komunitas",
    description:
      "Layanan pengajuan dan kolaborasi penyelenggaraan webinar maupun workshop interaktif bertema kesehatan mental preventif, pengembangan diri, serta ekspresi kreatif.",
    highlights: [
      "Format webinar atau workshop interaktif sesuai kebutuhan audiens",
      "Dapat disesuaikan untuk Remaja, Orang Tua, dan Pendidik/Guru",
      "Memiliki formulir pengajuan khusus Sharing Session yang terpisah",
    ],
    ctaLabel: "Ajukan Sharing Session",
    ctaHref: "/kolaborasi",
  },
];

export const GROWTH_PARTNER_BLOCK = {
  badge: "Pendamping Utama Ruang Aman",
  role: "Growth Partner",
  summary:
    "Mitra diskusi objektif dan fasilitator pengembangan diri yang memandu Growth Session, Development Program, serta Sharing Session bertema kesehatan mental non-klinis.",
  description:
    "Growth Partner bertugas mendampingi klien mengenali potensi diri, merancang karir dan studi lanjut, membangun regulasi emosi, sekaligus menjadi teman diskusi yang hangat untuk mengurai persoalan harian secara praktis tanpa melampaui ranah klinis.",
  responsibilities: [
    "Memandu sesi konsultasi harian non-klinis dengan pendekatan empatik dan terstruktur",
    "Mendampingi pemetaan arah masa depan, manajemen stres, dan komunikasi interpersonal",
    "Menjalankan observasi batas etis profesi serta memfasilitasi rujukan ke psikolog mitra bila diperlukan",
  ],
  programs: ["Growth Session", "Development Program", "Sharing Session"],
  ctaLabel: "Booking Konsultasi Bersama Growth Partner",
  ctaHref: "/#booking-konsultasi",
};

export const CREATIVE_FACILITATOR_BLOCK = {
  badge: "Fasilitator Ekspresi & Karya",
  role: "Creative Arts Facilitator",
  summary:
    "Instruktur dan mentor seni-sastra yang memandu peserta mengasah talenta kreatif serta menyalurkan ekspresi diri secara positif melalui Creative Program.",
  description:
    "Creative Arts Facilitator mendampingi proses eksplorasi minat bakat seni, sastra, musik, pertunjukan, dan visual secara apresiatif untuk membangun portofolio karya, kesiapan kompetisi siswa, serta kepercayaan diri.",
  responsibilities: [
    "Membimbing kegiatan Pendampingan Minat Bakat (PMB) secara personal dan suportif",
    "Mempersiapkan siswa menghadapi ajang kompetisi seni-sastra melalui jalur MPLS",
    "Memfasilitasi ruang apresiasi dan ekspresi kreatif edukatif melalui kegiatan AKSEN",
  ],
  programs: ["Creative Program", "PMB", "MPLS", "AKSEN"],
  ctaLabel: "Jelajahi Event Creative Program",
  ctaHref: "/event",
};

export const COMMITMENT_CONTENT = {
  title: "Komitmen Ruang Aman dan Kejelasan Etika Layanan",
  lead:
    "Guico berkomitmen menghadirkan ekosistem belajar, berkarya, dan pendampingan kesejahteraan emosional yang hangat, inklusif, serta bebas dari stigma maupun perundungan.",
  body:
    "Seluruh kegiatan kami dirancang sebagai layanan edukatif, eksplorasi potensi, dan pendampingan preventif non-klinis. Demi keselamatan setiap peserta dan klien, kami menjaga batas profesi secara disiplin serta menerapkan mekanisme rujukan resmi kepada mitra psikolog profesional apabila ditemukan indikasi kebutuhan penanganan klinis.",
  pillars: [
    {
      title: "Bebas Stigma & Inklusif",
      text: "Setiap remaja, orang tua, dan pendidik diterima secara utuh dalam suasana diskusi yang menghargai kerahasiaan dan martabat personal.",
    },
    {
      title: "Pendampingan Preventif Terarah",
      text: "Berfokus pada penguatan daya lenting emosional, pengenalan diri, ekspresi kreatif sehat, serta keterampilan hidup sehari-hari.",
    },
    {
      title: "Kejelasan Rujukan Profesional",
      text: "Bekerja selaras dengan etika profesi melalui jalur rujukan transparan ke psikolog klinis berlisensi untuk kondisi yang memerlukan terapi medis/klinis.",
    },
  ],
  ctaLabel: "Pelajari Profil, Batas Profesi & Etika Rujukan",
  ctaHref: "/tentang-kami",
};

export const ABOUT_PAGE_CONTENT = {
  intro: {
    title: "Tentang Guico Learning and Development Center",
    lead:
      "Pusat edukasi, pengembangan diri, dan pendampingan kesejahteraan emosional non-klinis bagi remaja, orang tua, pendidik, sekolah, dan komunitas.",
    paragraphs: [
      "Guico Learning and Development Center hadir sebagai mitra pertumbuhan yang menjembatani pengembangan potensi minat-bakat kreatif, kesiapan masa depan, serta kesehatan mental preventif dalam satu ekosistem yang aman dan membumi.",
      "Kami percaya bahwa setiap individu membutuhkan ruang yang tenang dan bebas penghakiman untuk mengenali dirinya, mengekspresikan gagasan secara sehat, serta merancang langkah hidup yang jernih. Oleh karena itu, tata kelola layanan Guico dibangun di atas empati, kualitas fasilitasi, dan kepatuhan ketat terhadap batas etika profesi.",
    ],
  },
  coreValues: [
    {
      title: "Empathetic Growth",
      subtitle: "Pertumbuhan Berempati",
      description:
        "Menyediakan ruang aman untuk mendampingi setiap proses belajar dan bertumbuh secara hangat, inklusif, serta bebas dari perundungan.",
    },
    {
      title: "Creative Expression",
      subtitle: "Ekspresi Kreatif Positif",
      description:
        "Memanfaatkan seni, sastra, dan metode interaktif sebagai media pengasahan bakat sekaligus penyaluran emosi secara konstruktif.",
    },
    {
      title: "Clarity & Well-being",
      subtitle: "Kejelasan Arah & Kesejahteraan",
      description:
        "Membantu peserta mengurai kerumitan pikiran, memperkuat regulasi emosi, dan menyusun rencana studi maupun karir yang realistis.",
    },
    {
      title: "Ethical & Professional Safety",
      subtitle: "Keamanan Etis & Tata Kelola",
      description:
        "Menjaga batas layanan non-klinis secara transparan dan mengutamakan keselamatan klien melalui kolaborasi rujukan profesional.",
    },
  ],
  professionBoundaries: {
    title: "Batas Profesi",
    subtitle:
      "Pemisahan tegas antara ranah pendampingan edukatif non-klinis Guico dan ranah penanganan klinis profesional.",
    withinScopeTitle: "Ranah Layanan Guico (Non-Klinis)",
    withinScope: [
      "Pendampingan eksplorasi minat bakat seni, sastra, dan ekspresi kreatif melalui Creative Program (PMB, MPLS, AKSEN)",
      "Pemetaan potensi diri, perencanaan studi lanjut, persiapan karir, serta penguatan komunikasi dan life skills dalam Development Program",
      "Diskusi personal non-klinis (Growth Session) untuk mengurai tantangan harian, dinamika relasi, adaptasi belajar, dan manajemen stres ringan",
      "Edukasi kesehatan mental preventif bagi Remaja, Orang Tua, dan Pendidik/Guru melalui Webinar (Event) dan Sharing Session",
    ],
    outsideScopeTitle: "Di Luar Ranah Guico (Ranah Medis & Klinis)",
    outsideScope: [
      "Penegakan diagnosis gangguan psikologis, asesmen psikopatologi klinis, atau penerbitan surat keterangan medis",
      "Pelaksanaan psikoterapi klinis, terapi trauma mendalam, maupun intervensi krisis darurat kejiwaan",
      "Peresepan farmakoterapi atau tindakan medis psikiatris dalam bentuk apa pun",
    ],
  },
  communicationStandards: {
    title: "Standar Komunikasi",
    subtitle:
      "Pedoman keterbukaan informasi, bahasa empatik, dan perlindungan kerahasiaan dalam setiap interaksi Guico.",
    statement:
      "Guico Learning and Development Center berkomunikasi secara jujur, hangat, dan transparan mengenai sifat layanan edukatif non-klinis sejak kontak pertama hingga sesi berakhir. Layanan kami bukan bentuk konseling medis atau terapi psikologis. Apabila ditemukan indikasi kebutuhan penanganan kesehatan mental klinis, kami menyediakan sistem rujukan ke mitra psikolog profesional.",
    principles: [
      {
        title: "Transparansi Informasi Sejak Awal",
        description:
          "Setiap halaman pendaftaran, formulir konsultasi, dan pembukaan sesi menyertakan penjelasan eksplisit mengenai ruang lingkup layanan non-klinis.",
      },
      {
        title: "Bahasa Empatik & Bebas Label Klinis",
        description:
          "Fasilitator menggunakan bahasa yang menghargai pengalaman klien, menghindari pelabelan diagnosis diri (self-diagnosis), dan mendorong literasi kesehatan mental yang sehat.",
      },
      {
        title: "Kerahasiaan & Persetujuan Sadar",
        description:
          "Informasi pribadi klien dijaga secara ketat dan setiap langkah tindak lanjut, termasuk rekomendasi rujukan, selalu dibicarakan atas persetujuan klien atau wali.",
      },
    ],
  },
  ethicsAndReferral: {
    title: "Etika dan Rujukan",
    subtitle:
      "Alur standar operasional rujukan (Referral System) untuk memastikan klien memperoleh bantuan klinis yang tepat waktu dan berlisensi.",
    steps: [
      {
        stage: "Kesepakatan Ruang Aman Non-Klinis",
        description:
          "Setiap sesi diawali dengan penyelarasan ekspektasi bersama klien mengenai tujuan diskusi edukatif, kerahasiaan cerita, serta batas pendampingan non-klinis.",
      },
      {
        stage: "Pemantauan Indikasi Risiko & Batas Etis",
        description:
          "Growth Partner mengobservasi secara hati-hati apabila muncul tanda distres berat, krisis keselamatan diri, atau keluhan yang memerlukan evaluasi klinis.",
      },
      {
        stage: "Dialog Rekomendasi yang Empatik",
        description:
          "Fasilitator menyampaikan saran rujukan secara tenang, suportif, tanpa menghakimi, serta melibatkan persetujuan klien atau orang tua/wali.",
      },
      {
        stage: "Penghubungan ke Mitra Psikolog Profesional",
        description:
          "Guico memfasilitasi informasi jalur rujukan langsung kepada mitra psikolog klinis atau tenaga kesehatan jiwa berlisensi untuk penanganan lanjutan.",
      },
    ],
  },
};

export const MOCK_EVENTS: GuicoEvent[] = [
  {
    slug: "aksen-ekspresi-kreatif-dan-regulasi-emosi-remaja",
    title: "Program AKSEN: Ekspresi Seni & Sastra untuk Regulasi Emosi Remaja",
    subtitle:
      "Menyalurkan tekanan akademik dan dinamika emosi masa remaja menjadi karya kreatif yang sehat dan bermakna.",
    programType: "Creative Program",
    format: "Program Event",
    activityCategory: "AKSEN",
    participantCategories: ["Remaja", "Pendidik/Guru"],
    mentalHealthTheme:
      "Ekspresi Kreatif sebagai Penyaluran Emosi Positif (Non-Klinis)",
    date: "Sabtu, 24 Januari 2027",
    time: "14.00 - 16.00 WIB",
    platform: "Zoom Interactive Room",
    speaker: "Nadia Larasati, S.Sn.",
    speakerRole: "Creative Arts Facilitator Guico",
    quotaInfo: "Kuota Terbatas 120 Peserta",
    priceLabel: "Gratis — Sertifikat Elektronik",
    summary:
      "Sesi webinar interaktif dalam rangkaian AKSEN untuk membantu remaja dan pendidik memahami cara menyalurkan emosi harian melalui penulisan ekspresif dan karya visual.",
    description: [
      "Banyak remaja merasakan penumpukan tekanan sekolah maupun pergaulan namun belum memiliki saluran ekspresi yang aman. Melalui pendekatan Creative Program yang non-klinis, seni dan sastra dapat menjadi medium refleksi diri yang menenangkan sekaligus produktif.",
      "Dalam sesi Webinar AKSEN ini, peserta akan mempraktikkan teknik jurnal kreatif dan pemetaan rasa ke dalam karya tulis serta visual sederhana bersama Creative Arts Facilitator Guico.",
    ],
    keyTakeaways: [
      "Memahami hubungan antara ekspresi kreatif dan keseimbangan emosi harian secara non-klinis",
      "Praktik langsung latihan menulis reflektif dan eksplorasi ide karya personal",
      "Panduan membangun kebiasaan berkarya tanpa tekanan perfeksionisme",
    ],
  },
  {
    slug: "mpls-strategi-mental-juara-dan-persiapan-fls3n-ftbi",
    title: "Program MPLS: Kesiapan Mental, Kepercayaan Diri & Strategi Lomba FLS3N / FTBI",
    subtitle:
      "Membangun ketenangan tampil, orisinalitas karya, dan daya tahan mental siswa menjelang kompetisi seni dan bahasa.",
    programType: "Creative Program",
    format: "Program Event",
    activityCategory: "MPLS",
    participantCategories: ["Remaja", "Pendidik/Guru", "Orang Tua"],
    mentalHealthTheme:
      "Kepercayaan Diri, Penanganan Kecemasan Akademik & Masa Depan",
    date: "Minggu, 31 Januari 2027",
    time: "09.30 - 11.30 WIB",
    platform: "Zoom Interactive Room",
    speaker: "Raka Pradipta & Tim Mentor MPLS",
    speakerRole: "Creative Arts Facilitator & Growth Partner",
    quotaInfo: "Kuota Terpenuhi (Ditutup)",
    priceLabel: "Pendaftaran Ditutup",
    isClosed: true,
    closedReason:
      "Pendaftaran untuk Program MPLS ini telah ditutup. Anda dapat melihat jadwal Program MPLS atau event lainnya yang masih dibuka.",
    summary:
      "Panduan persiapan teknis karya sekaligus pengelolaan demam panggung bagi siswa peserta lomba, guru pembina, dan orang tua pendamping.",
    description: [
      "Persiapan kompetisi siswa seperti FLS3N dan FTBI tidak hanya membutuhkan kematangan teknik seni atau tutur, tetapi juga ketenangan mental saat berlatih dan tampil di hadapan juri.",
      "Sesi MPLS ini memadukan sudut pandang Creative Arts Facilitator dan Growth Partner agar siswa mampu menampilkan karakter karya terbaik tanpa terbebani kecemasan berlebih.",
    ],
    keyTakeaways: [
      "Peta persiapan portofolio dan kurasi gagasan karya yang otentik untuk kompetisi siswa",
      "Teknik mengelola gugup dan menjaga fokus sebelum serta saat tampil",
      "Peran suportif guru pembina dan orang tua dalam menjaga kesehatan emosional siswa",
    ],
  },
  {
    slug: "pmb-menemukan-minat-bakat-dan-arah-studi-remaja",
    title: "Program PMB: Mengenali Minat Bakat Non-Akademik & Perencanaan Masa Depan",
    subtitle:
      "Memetakan potensi unik remaja sejak dini agar selaras dengan pilihan aktivitas pengembangan diri dan rencana studi lanjut.",
    programType: "Development Program",
    format: "Program Event",
    activityCategory: "PMB",
    participantCategories: ["Remaja", "Orang Tua"],
    mentalHealthTheme:
      "Kepercayaan Diri, Penanganan Kecemasan Akademik & Masa Depan",
    date: "Sabtu, 7 Februari 2027",
    time: "15.30 - 17.30 WIB",
    platform: "Zoom Interactive Room",
    speaker: "Dinda Maharani, M.Pd.",
    speakerRole: "Growth Partner Guico",
    quotaInfo: "Kuota 100 Peserta",
    priceLabel: "Gratis — Terbuka Umum",
    summary:
      "Membantu remaja dan orang tua berdialog secara sehat dalam memetakan minat bakat serta menyusun langkah pengembangan diri yang realistis.",
    description: [
      "Kebingungan menentukan jurusan dan kecemasan menghadapi masa depan sering kali berakar dari kurangnya ruang eksplorasi minat bakat yang terarah antara anak dan orang tua.",
      "Melalui sesi Development Program kategori PMB ini, peserta diajak mengenali kekuatan personal, menyelaraskan ekspektasi keluarga, dan menyusun langkah pengembangan diri secara bertahap.",
    ],
    keyTakeaways: [
      "Kerangka praktis mengenali kekuatan minat, gaya belajar, dan potensi diri remaja",
      "Cara menyelaraskan aspirasi remaja dengan dukungan orang tua tanpa konflik",
      "Langkah menyusun peta jalan pengembangan diri dan rencana studi lanjut",
    ],
  },
  {
    slug: "aksen-komunikasi-empatik-orang-tua-dan-kesehatan-mental-keluarga",
    title: "Program AKSEN Parenting: Komunikasi Empatik demi Kesehatan Mental Remaja di Rumah",
    subtitle:
      "Menciptakan iklim dialog keluarga yang hangat agar remaja merasa aman bercerita tanpa takut dihakimi.",
    programType: "Development Program",
    format: "Program Event",
    activityCategory: "AKSEN",
    participantCategories: ["Orang Tua", "Pendidik/Guru"],
    mentalHealthTheme: "Komunikasi Empatik & Kesehatan Mental Keluarga",
    date: "Sabtu, 14 Februari 2027",
    time: "10.00 - 12.00 WIB",
    platform: "Zoom Interactive Room",
    speaker: "Arif Budiman, S.Psi., M.Ed.",
    speakerRole: "Growth Partner Guico",
    quotaInfo: "Kuota 120 Peserta",
    priceLabel: "Termasuk Akses Premium Member",
    summary:
      "Sesi khusus orang tua dan pendidik untuk melatih keterampilan mendengar aktif, validasi emosi, dan membangun batas komunikasi sehat bersama generasi muda.",
    description: [
      "Rumah dan sekolah merupakan jangkar utama kesejahteraan emosional remaja. Namun perbedaan gaya komunikasi sering membuat percakapan sehari-hari terasa berjarak.",
      "Dalam webinar ini, Growth Partner Guico membagikan pendekatan komunikasi empatik yang praktis diterapkan orang tua dan guru dalam keseharian, lengkap dengan pemahaman kapan perlu merujuk ke tenaga klinis.",
    ],
    keyTakeaways: [
      "Mempraktikkan teknik mendengar aktif dan merespons cerita remaja secara menenangkan",
      "Mengenali tanda kelelahan emosional pada anak sejak dini secara non-klinis",
      "Membangun kesepakatan keluarga yang hangat, konsisten, dan saling menghargai",
    ],
  },
  {
    slug: "pmb-kesejahteraan-emosional-dan-pencegahan-burnout-pendidik",
    title: "Program PMB Pendidik: Menjaga Kesejahteraan Emosional Guru di Tengah Dinamika Kelas",
    subtitle:
      "Strategi jeda sadar, batas peran yang sehat, dan pemulihan energi bagi guru serta tenaga kependidikan.",
    programType: "Development Program",
    format: "Program Event",
    activityCategory: "PMB",
    participantCategories: ["Pendidik/Guru"],
    mentalHealthTheme:
      "Kesejahteraan Emosional & Pencegahan Burnout Pendidik/Guru",
    date: "Rabu, 18 Februari 2027",
    time: "19.00 - 21.00 WIB",
    platform: "Zoom Interactive Room",
    speaker: "Dinda Maharani, M.Pd.",
    speakerRole: "Growth Partner Guico",
    quotaInfo: "Kuota 150 Pendidik",
    priceLabel: "Gratis untuk Pendidik/Guru",
    summary:
      "Ruang refleksi dan penguatan keterampilan pengelolaan stres harian khusus bagi guru agar tetap berdaya saat mendampingi siswa.",
    description: [
      "Pendidik sering kali menaruh perhatian penuh pada perkembangan siswa hingga melupakan kebutuhan jeda dan regulasi emosi dirinya sendiri.",
      "Webinar Development Program ini dirancang khusus bagi Pendidik/Guru untuk mengenali sinyal kelelahan kerja, menyusun batas peran yang sehat, serta membangun budaya saling dukung di lingkungan sekolah.",
    ],
    keyTakeaways: [
      "Mengidentifikasi pemicu kelelahan emosional dalam rutinitas mengajar dan administrasi",
      "Teknik regulasi stres singkat yang realistis diterapkan di sela jam kerja",
      "Panduan menjaga empati kepada siswa tanpa mengorbankan kesehatan diri pendidik",
    ],
  },
  {
    slug: "mpls-pendampingan-karya-sastra-dan-tutur-inspiratif",
    title: "Program MPLS: Kurasi Karya Puisi, Cerpen & Mendongeng yang Berkarakter",
    subtitle:
      "Pendalaman teknik bercerita dan kepekaan rasa untuk memperkuat portofolio seni-sastra pelajar.",
    programType: "Creative Program",
    format: "Program Event",
    activityCategory: "MPLS",
    participantCategories: ["Remaja", "Pendidik/Guru"],
    mentalHealthTheme:
      "Kesehatan Mental Remaja & Ruang Aman Bebas Stigma",
    date: "Minggu, 28 Februari 2027",
    time: "13.30 - 15.30 WIB",
    platform: "Zoom Interactive Room",
    speaker: "Nadia Larasati, S.Sn.",
    speakerRole: "Creative Arts Facilitator Guico",
    quotaInfo: "Kuota 90 Peserta",
    priceLabel: "Termasuk Akses Premium Member",
    summary:
      "Sesi pendampingan kreatif bagi pelajar dan guru pembina dalam menggali tema kemanusiaan, empati, dan kejujuran rasa pada karya sastra dan tutur.",
    description: [
      "Karya sastra dan tutur yang menyentuh lahir dari kejujuran pengamatan serta keberanian remaja memahami perasaannya sendiri di ruang belajar yang apresiatif.",
      "Melalui Event Creative Program kategori MPLS ini, peserta mempelajari cara menyusun struktur cerita, memilih diksi yang hidup, dan membawakannya dengan penuh penghayatan.",
    ],
    keyTakeaways: [
      "Teknik menggali ide karya sastra dari pengalaman keseharian yang dekat dengan remaja",
      "Latihan vokal, artikulasi, dan penghayatan panggung yang natural",
      "Umpan balik konstruktif yang menumbuhkan rasa percaya diri pelajar",
    ],
  },
];

export const MOCK_ARTICLES: GuicoArticle[] = [
  {
    slug: "mengenal-ruang-aman-non-klinis-bagi-kesehatan-mental-remaja",
    title: "Mengapa Remaja Membutuhkan Ruang Aman Non-Klinis Sebelum Masalah Menumpuk?",
    excerpt:
      "Memahami pentingnya pendampingan preventif harian agar remaja memiliki tempat mengurai pikiran secara sehat tanpa harus menunggu krisis.",
    category: "Kesehatan Mental Preventif",
    audienceTag: "Remaja",
    author: "Dinda Maharani, M.Pd.",
    authorRole: "Growth Partner Guico",
    publishedAt: "10 Desember 2026",
    readTime: "5 menit baca",
    lead:
      "Tidak semua kegelisahan remaja merupakan gangguan klinis, namun hampir setiap remaja membutuhkan ruang bicara yang aman, jernih, dan bebas penghakiman agar beban harian tidak menumpuk sendirian.",
    sections: [
      {
        heading: "Jarak Antara Curhat Biasa dan Kebutuhan Ruang Aman",
        paragraphs: [
          "Dalam keseharian, remaja menghadapi perubahan identitas, tuntutan akademik, dinamika pertemanan, hingga ekspektasi masa depan secara bersamaan. Ketika bercerita di lingkungan sebaya, mereka terkadang khawatir dianggap berlebihan atau justru dibandingkan dengan masalah orang lain.",
          "Di sinilah ruang aman non-klinis berperan sebagai jembatan preventif. Pendampingan yang empatik membantu remaja menamai apa yang sedang dirasakan, memilah hal yang berada dalam kendali mereka, serta menyusun langkah kecil yang realistis.",
        ],
      },
      {
        heading: "Menjaga Batas Etis dengan Literasi Rujukan yang Tepat",
        paragraphs: [
          "Pendampingan pengembangan diri yang sehat selalu berjalan beriringan dengan kejelasan batas profesi. Ruang edukatif berfokus pada keterampilan regulasi emosi harian, komunikasi, dan kejelasan arah belajar.",
          "Apabila dalam perjalanan diskusi ditemukan tanda tekanan berat yang mengganggu fungsi keseharian secara klinis, langkah paling bertanggung jawab adalah menghubungkan remaja dan keluarganya kepada psikolog klinis profesional.",
        ],
      },
    ],
    keyInsight:
      "Merawat kesejahteraan emosional sejak dini melalui dialog yang aman adalah keterampilan hidup yang sama pentingnya dengan prestasi akademik.",
  },
  {
    slug: "seni-mendengar-aktif-untuk-orang-tua-saat-remaja-menarik-diri",
    title: "Seni Mendengar Aktif Ketika Anak Remaja Mulai Jarang Bercerita di Rumah",
    excerpt:
      "Langkah sederhana bagi orang tua untuk membuka kembali jembatan komunikasi hangat tanpa membuat remaja merasa sedang diinterogasi.",
    category: "Keluarga & Pengasuhan",
    audienceTag: "Orang Tua",
    author: "Arif Budiman, S.Psi., M.Ed.",
    authorRole: "Growth Partner Guico",
    publishedAt: "7 Desember 2026",
    readTime: "6 menit baca",
    lead:
      "Ketika remaja pulang sekolah dengan kalimat singkat dan pintu kamar tertutup, sering kali yang mereka butuhkan bukanlah deretan nasihat cepat, melainkan kehadiran orang tua yang tenang dan siap mendengarkan.",
    sections: [
      {
        heading: "Mengubah Pertanyaan Interogatif Menjadi Kehadiran Hangat",
        paragraphs: [
          "Niat baik orang tua untuk segera memberi solusi kerap terdengar seperti koreksi di telinga remaja yang sedang lelah. Kalimat seperti 'Harusnya kamu tidak begitu' tanpa sadar membuat anak memilih menyimpan ceritanya sendiri.",
          "Cobalah memulai dengan pengamatan lembut tanpa tuntutan, misalnya mengakui bahwa hari mereka tampak padat dan menyampaikan bahwa orang tua selalu siap mendengarkan kapan pun mereka nyaman berbagi.",
        ],
      },
      {
        heading: "Validasi Perasaan Sebelum Membahas Solusi",
        paragraphs: [
          "Validasi bukan berarti menyetujui semua perilaku, melainkan mengakui bahwa rasa kecewa, cemas, atau bingung yang dialami anak adalah perasaan manusiawi yang boleh dibicarakan.",
          "Saat remaja merasa dipahami terlebih dahulu, pertahanan emosionalnya melunak sehingga diskusi mengenai pilihan solusi dan tanggung jawab menjadi jauh lebih terbuka.",
        ],
      },
    ],
    keyInsight:
      "Koneksi emosional yang aman di rumah selalu tumbuh lebih kuat melalui telinga yang sabar dibandingkan nasihat yang terburu-buru.",
  },
  {
    slug: "mencegah-kelelahan-emosional-guru-dalam-mendampingi-siswa",
    title: "Menjaga Ruang Batin Pendidik: Strategi Mencegah Burnout di Lingkungan Sekolah",
    excerpt:
      "Bagaimana guru dapat tetap hadir secara empatik bagi siswa sekaligus merawat batas energi dan kesehatan mental dirinya sendiri.",
    category: "Kesejahteraan Pendidik",
    audienceTag: "Pendidik/Guru",
    author: "Dinda Maharani, M.Pd.",
    authorRole: "Growth Partner Guico",
    publishedAt: "2 Desember 2026",
    readTime: "5 menit baca",
    lead:
      "Guru adalah garda terdepan yang setiap hari menyerap beragam dinamika emosi puluhan siswa di kelas. Tanpa jeda pemulihan dan sistem rujukan yang jelas, kelelahan emosional dapat mengikis kebahagiaan mengajar.",
    sections: [
      {
        heading: "Mengenali Tanda Kelelahan Kasih Sayang pada Pendidik",
        paragraphs: [
          "Kelelahan emosional pada guru jarang muncul secara tiba-tiba. Ia sering berawal dari rasa sulit beristirahat meski jam sekolah usai, mudah tersulut oleh hal kecil di kelas, hingga perasaan bersalah ketika belum mampu menyelesaikan seluruh persoalan siswa.",
          "Menyadari sinyal tersebut sejak awal bukanlah tanda kelemahan profesional, melainkan langkah sadar untuk menjaga keberlanjutan peran pendidik.",
        ],
      },
      {
        heading: "Kolaborasi Ekosistem Sekolah dan Batas Peran",
        paragraphs: [
          "Pendidik tidak harus memikul seluruh beban konseling sendirian. Membangun jejaring kolaborasi antara wali kelas, guru BK, orang tua, serta mitra edukasi dan rujukan psikolog membuat pendampingan siswa jauh lebih sehat dan terukur.",
        ],
      },
    ],
    keyInsight:
      "Pendidik yang terjaga kesejahteraan emosionalnya adalah teladan regulasi emosi terbaik yang dapat dilihat siswa setiap hari di kelas.",
  },
  {
    slug: "menyalurkan-kecemasan-melalui-karya-seni-dan-sastra",
    title: "Menulis dan Berkarya Tanpa Beban Sempurna: Ekspresi Kreatif sebagai Jeda Pikiran",
    excerpt:
      "Mengapa proses menuangkan gagasan lewat puisi, cerita, atau sketsa mampu membantu menjernihkan benang kusut pikiran harian.",
    category: "Creative Program",
    audienceTag: "Remaja",
    author: "Nadia Larasati, S.Sn.",
    authorRole: "Creative Arts Facilitator Guico",
    publishedAt: "26 November 2026",
    readTime: "4 menit baca",
    lead:
      "Berkarya sering disalahpahami hanya milik mereka yang mengejar piala kompetisi. Padahal, proses kreatif yang jujur adalah ruang latihan mengenal diri yang dapat dinikmati siapa saja.",
    sections: [
      {
        heading: "Melepaskan Tekanan Harus Langsung Bagus",
        paragraphs: [
          "Banyak pelajar berhenti menulis atau menggambar karena terlalu cepat menilai karyanya sendiri. Ketika fokus digeser dari hasil akhir menuju kejujuran proses, kertas kosong berubah menjadi tempat istirahat dari bisingnya layar gawai.",
          "Dalam kegiatan Creative Program di Guico, peserta didorong mengeksplorasi suara personalnya terlebih dahulu sebelum mengasah teknik penyajian karya.",
        ],
      },
      {
        heading: "Dari Refleksi Pribadi Menuju Portofolio Bermakna",
        paragraphs: [
          "Menariknya, karya yang berangkat dari kepekaan rasa sehari-hari justru memiliki kekuatan cerita yang paling otentik saat dikembangkan menjadi portofolio maupun persiapan kompetisi seni-sastra.",
        ],
      },
    ],
    keyInsight:
      "Karya yang paling berkarakter selalu tumbuh dari ruang belajar yang menghargai kejujuran berekspresi.",
  },
  {
    slug: "merancang-studi-lanjut-tanpa-terjebak-ikut-ikutan-teman",
    title: "Merancang Studi Lanjut & Karir Tanpa Terjebak Tren Ikut-ikutan",
    excerpt:
      "Panduan reflektif bagi pelajar SMA/SMK untuk memetakan kekuatan diri dan berdiskusi sehat mengenai pilihan masa depan.",
    category: "Development Program",
    audienceTag: "Remaja",
    author: "Raka Pradipta",
    authorRole: "Growth Partner Guico",
    publishedAt: "19 November 2026",
    readTime: "6 menit baca",
    lead:
      "Memilih jurusan kuliah atau jalur karir di usia remaja sering terasa menegangkan, terlebih ketika pilihan teman sebaya tampak begitu meyakinkan di media sosial.",
    sections: [
      {
        heading: "Memulai dari Pengenalan Pola Kekuatan Diri",
        paragraphs: [
          "Keputusan studi yang matang berawal dari pemahaman atas aktivitas apa yang membuat kita bertumbuh, nilai apa yang penting bagi kita, serta keterampilan apa yang ingin terus kita asah dalam jangka panjang.",
          "Meluangkan waktu memetakan potensi bersama mentor objektif membantu pelajar melihat alternatif karir secara lebih luas dan realistis.",
        ],
      },
      {
        heading: "Menyatukan Riset Lapangan dan Dialog Keluarga",
        paragraphs: [
          "Setelah memiliki beberapa opsi bidang minat, ajaklah orang tua melihat data kurikulum, prospek keterampilan, dan rencana belajar secara terbuka agar keputusan diambil dengan rasa tenang bersama.",
        ],
      },
    ],
    keyInsight:
      "Kejelasan arah masa depan tidak datang dari meniru langkah orang lain, melainkan dari keberanian mengenali potensi diri secara jujur.",
  },
  {
    slug: "mendampingi-anak-menghadapi-kompetisi-tanpa-tekanan-berlebih",
    title: "Mendampingi Siswa Menghadapi Lomba Seni & Bahasa dengan Sehat dan Gembira",
    excerpt:
      "Kiat bagi orang tua dan guru pembina agar ajang kompetisi menjadi pengalaman bertumbuh yang memperkuat mental anak.",
    category: "Pendampingan Lomba",
    audienceTag: "Orang Tua",
    author: "Nadia Larasati, S.Sn.",
    authorRole: "Creative Arts Facilitator Guico",
    publishedAt: "12 November 2026",
    readTime: "5 menit baca",
    lead:
      "Kompetisi seperti FLS3N dan FTBI adalah kesempatan berharga bagi siswa untuk menguji keberanian tampil, selama orang dewasa di sekitarnya menjaga fokus pada pertumbuhan karakter dan kegembiraan berkarya.",
    sections: [
      {
        heading: "Mengapresiasi Disiplin Latihan di Atas Hasil Akhir",
        paragraphs: [
          "Anak yang merasa dihargai atas ketekunan latihannya akan tampil jauh lebih lepas dibandingkan anak yang merasa nilai dirinya dipertaruhkan pada pengumuman juara.",
          "Umpan balik yang spesifik, hangat, dan terukur dari fasilitator maupun orang tua membantu anak membangun mentalitas pembelajar seumur hidup.",
        ],
      },
      {
        heading: "Refleksi Pasca-Kompetisi sebagai Momen Emas",
        paragraphs: [
          "Apa pun hasil perlombaan, ajaklah anak merayakan keberaniannya menyelesaikan proses dan mendiskusikan pengalaman baru yang ia peroleh bersama teman-teman lintas sekolah.",
        ],
      },
    ],
    keyInsight:
      "Kemenangan terpenting dari sebuah kompetisi pelajar adalah tumbuhnya keberanian, sportivitas, dan kecintaan anak pada proses belajar.",
  },
];

export const INITIAL_COMMENTS: CommentItem[] = [
  {
    id: "c-1",
    name: "Alya Rahmadani",
    initials: "AR",
    timestamp: "2 jam lalu",
    message:
      "Tampilan website Guico sekarang jauh lebih tenang di mata dan nyaman dibaca. Sesi Growth Session kemarin juga sangat membantu saya menyusun rencana studi dengan lebih jernih.",
  },
  {
    id: "c-2",
    name: "Budi Santoso",
    initials: "BS",
    timestamp: "Kemarin",
    message:
      "Sebagai orang tua, saya sangat mengapresiasi kejelasan batas profesi non-klinis dan program komunikasi keluarga di Guico. Informasi event PMB dan MPLS juga mudah difilter.",
  },
  {
    id: "c-3",
    name: "Ratna Dewi, S.Pd.",
    initials: "RD",
    timestamp: "3 hari lalu",
    message:
      "Artikel dan webinar kesehatan mental untuk pendidik sangat relevan dengan keseharian kami di sekolah. Terima kasih tim Guico atas ruang belajar yang hangat.",
  },
];
