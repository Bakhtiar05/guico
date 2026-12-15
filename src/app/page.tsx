import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CalendarCheck2,
  CheckCircle2,
  HeartHandshake,
  Palette,
  Sparkles,
} from "lucide-react";
import {
  CREATIVE_FACILITATOR_BLOCK,
  GROWTH_PARTNER_BLOCK,
  HERO_CONTENT,
  MOCK_ARTICLES,
  MOCK_EVENTS,
} from "@/data/mockData";
import { ProgramShowcase } from "@/components/ProgramShowcase";

const HERO_ACTIVITIES = [
  {
    title: "Creative Program",
    caption: "Ruang berkarya & eksplorasi minat",
    image: "/images/hero-safe-space.jpg",
    alt: "Peserta Creative Program Guico sedang berkarya bersama di ruang belajar aman",
    imagePosition: "object-left",
  },
  {
    title: "Growth Session",
    caption: "Pendampingan hangat & bebas stigma",
    image: "/images/growth-session.jpg",
    alt: "Suasana diskusi empatik non-klinis Growth Session bersama Growth Partner Guico",
    imagePosition: "object-center",
  },
  {
    title: "Sharing Session",
    caption: "Diskusi & belajar bersama komunitas",
    image: "/images/hero-safe-space.jpg",
    alt: "Kegiatan Sharing Session dan kolaborasi edukatif komunitas Guico",
    imagePosition: "object-right",
  },
] as const;

export default function HomePage() {
  const featuredEvents = MOCK_EVENTS.slice(0, 3);
  const latestArticles = MOCK_ARTICLES.slice(0, 3);

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO SECTION — Rata tengah, ambient depth, flowing wave lines, 4 floating cards, dan Visual Peek 3 foto kegiatan */}
      <section className="relative overflow-x-hidden overflow-y-hidden border-b border-[#E2E8E2] bg-[#F8FAF8] pt-14 pb-10 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-14">
        {/* Ambient Depth: Subtle Dot-Grid Pattern with Radial Mask + Soft Green Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 select-none"
          style={{
            backgroundImage:
              "radial-gradient(rgba(27, 87, 30, 0.14) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 75% 65% at 50% 40%, black 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 65% at 50% 40%, black 35%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 z-0 h-[420px] w-[760px] -translate-x-1/2 select-none rounded-full bg-[radial-gradient(ellipse_at_center,rgba(27,87,30,0.08)_0%,transparent_70%)] blur-2xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* 4 Floating Cute Cards — Glassmorphism minimalis, dekat dengan kontainer teks Hero */}
          <div className="pointer-events-none hidden lg:block">
            {/* Top Left */}
            <div
              className="animate-guico-float absolute top-4 left-8 xl:left-24"
              style={{ animationDelay: "0s" }}
            >
              <div className="-rotate-6 rounded-2xl bg-white/80 px-4 py-2.5 shadow-[0_8px_24px_rgba(27,87,30,0.08)] ring-1 ring-[#1B571E]/10 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#E4EFE4] text-[#1B571E]">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-bold text-[#1A221B]">
                    Yuk Berkarya
                  </span>
                </div>
              </div>
            </div>

            {/* Mid Left */}
            <div
              className="animate-guico-float absolute top-40 left-12 xl:left-28"
              style={{ animationDelay: "1.4s" }}
            >
              <div className="rotate-3 rounded-2xl bg-white/80 px-4 py-2.5 shadow-[0_8px_24px_rgba(27,87,30,0.08)] ring-1 ring-[#1B571E]/10 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#E4EFE4] text-[#1B571E]">
                    <HeartHandshake className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-bold text-[#1A221B]">
                    Ruang Aman
                  </span>
                </div>
              </div>
            </div>

            {/* Top Right */}
            <div
              className="animate-guico-float absolute top-6 right-8 xl:right-24"
              style={{ animationDelay: "0.7s" }}
            >
              <div className="rotate-6 rounded-2xl bg-white/80 px-4 py-2.5 shadow-[0_8px_24px_rgba(27,87,30,0.08)] ring-1 ring-[#1B571E]/10 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#E4EFE4] text-[#1B571E]">
                    <Palette className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-bold text-[#1A221B]">
                    Tumbuh Bersama
                  </span>
                </div>
              </div>
            </div>

            {/* Mid Right */}
            <div
              className="animate-guico-float absolute top-40 right-12 xl:right-28"
              style={{ animationDelay: "2.1s" }}
            >
              <div className="-rotate-3 rounded-2xl bg-white/80 px-4 py-2.5 shadow-[0_8px_24px_rgba(27,87,30,0.08)] ring-1 ring-[#1B571E]/10 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#E4EFE4] text-[#1B571E]">
                    <CalendarCheck2 className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-bold text-[#1A221B]">
                    Cerita Yuk
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Centered Hero Copy */}
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <div
              className="animate-guico-fade-up space-y-4"
              style={{ animationDelay: "90ms" }}
            >
              <h1 className="text-3xl leading-[1.15] font-bold tracking-tight text-[#1A221B] sm:text-5xl">
                Siap Mengasah Bakat,{" "}
                <span className="relative inline-block text-[#1B571E]">
                  Merancang Masa Depan,
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-1 left-0 h-1 rounded-full bg-[#1B571E]/25"
                  />
                </span>{" "}
                atau Berkolaborasi dengan Kami?
              </h1>
              <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#535E55] sm:text-lg">
                {HERO_CONTENT.subheadline}
              </p>
            </div>

            <div
              className="animate-guico-fade-up flex flex-wrap items-center justify-center gap-3.5 pt-2"
              style={{ animationDelay: "180ms" }}
            >
              <Link
                href="/#program-layanan"
                className="inline-flex items-center gap-2 rounded-full bg-[#1B571E] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_-5px_rgba(27,87,30,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#134115] hover:shadow-[0_14px_30px_-5px_rgba(27,87,30,0.42)]"
              >
                Daftar Program Sekarang
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/konsultasi"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#1A221B] shadow-sm ring-1 ring-[#E2E8E2] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F0F4F0]/60 hover:shadow-md hover:ring-[#1B571E]/25"
              >
                <CalendarCheck2 className="h-4 w-4 text-[#1B571E]" />
                Booking Konsultasi
              </Link>
            </div>

            {/* Mobile 4 Floating Cards */}
            <div className="grid grid-cols-2 gap-2.5 pt-2 sm:mx-auto sm:max-w-md lg:hidden">
              <div className="flex items-center justify-center gap-2 rounded-xl bg-white/85 px-3 py-2.5 shadow-[0_6px_18px_rgba(27,87,30,0.06)] ring-1 ring-[#1B571E]/10 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#1B571E]" />
                <span className="text-xs font-bold text-[#1A221B]">
                  Yuk Berkarya
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 rounded-xl bg-white/85 px-3 py-2.5 shadow-[0_6px_18px_rgba(27,87,30,0.06)] ring-1 ring-[#1B571E]/10 backdrop-blur-sm">
                <HeartHandshake className="h-3.5 w-3.5 text-[#1B571E]" />
                <span className="text-xs font-bold text-[#1A221B]">
                  Ruang Aman
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 rounded-xl bg-white/85 px-3 py-2.5 shadow-[0_6px_18px_rgba(27,87,30,0.06)] ring-1 ring-[#1B571E]/10 backdrop-blur-sm">
                <Palette className="h-3.5 w-3.5 text-[#1B571E]" />
                <span className="text-xs font-bold text-[#1A221B]">
                  Tumbuh Bersama
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 rounded-xl bg-white/85 px-3 py-2.5 shadow-[0_6px_18px_rgba(27,87,30,0.06)] ring-1 ring-[#1B571E]/10 backdrop-blur-sm">
                <CalendarCheck2 className="h-3.5 w-3.5 text-[#1B571E]" />
                <span className="text-xs font-bold text-[#1A221B]">
                  Cerita Yuk
                </span>
              </div>
            </div>
          </div>

          {/* Visual Peek: 3 Foto Dokumentasi Kegiatan dengan 2 Garis Gelombang Statis Besar di Belakangnya */}
          <div className="relative mt-12 md:mt-14">
            {/* 2 Garis Gelombang Statis Besar & Jelas di Area Foto Hero */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 top-1/2 z-0 h-[340px] -translate-y-1/2 select-none overflow-hidden sm:-inset-x-12 sm:h-[380px] lg:-inset-x-20"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              }}
            >
              <svg
                viewBox="0 0 1440 360"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                <path
                  d="M 0 110 C 260 10, 520 330, 860 150 C 1100 25, 1290 220, 1440 95"
                  fill="none"
                  stroke="#1B571E"
                  strokeOpacity="0.28"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d="M 0 245 C 320 350, 640 35, 980 225 C 1190 340, 1330 140, 1440 245"
                  fill="none"
                  stroke="#1B571E"
                  strokeOpacity="0.38"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div
              className="animate-guico-fade-up relative z-10 mx-auto flex max-w-5xl snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:flex md:items-stretch md:gap-5 md:overflow-visible md:pb-0"
              style={{ animationDelay: "260ms" }}
            >
              {HERO_ACTIVITIES.map((activity, idx) => (
                <div
                  key={activity.title}
                  className={`group relative aspect-[4/3] w-[80%] shrink-0 snap-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#E4EFE4] to-[#D4E3D4] transition-all duration-500 ease-out sm:w-[60%] md:aspect-auto md:h-[240px] md:w-auto md:flex-1 md:hover:flex-[1.35] lg:h-[260px] ${
                    idx === 1
                      ? "shadow-[0_18px_42px_rgba(27,87,30,0.12)] ring-1 ring-[#1B571E]/20 md:-translate-y-2"
                      : "shadow-[0_14px_38px_rgba(27,87,30,0.08)] ring-1 ring-[#1B571E]/10"
                  }`}
                >
                  <Image
                    src={activity.image}
                    alt={activity.alt}
                    fill
                    priority={idx === 1}
                    sizes="(max-width: 768px) 80vw, 35vw"
                    className={`object-cover ${activity.imagePosition} transition-transform duration-500 ease-out group-hover:scale-105`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1A221B]/85 via-[#1A221B]/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <span className="inline-block rounded-full border border-white/30 bg-white/20 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                      {activity.title}
                    </span>
                    <p className="mt-1.5 text-xs font-medium text-white/95 sm:text-sm">
                      {activity.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. EMPAT PROGRAM UTAMA GUICO — Tanpa poin dan tanpa penomoran */}
      <section
        id="program-layanan"
        className="border-b border-[#E2E8E2] bg-[#F0F4F0] py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-2.5">
            <h2 className="text-3xl font-bold tracking-tight text-[#1A221B] sm:text-4xl">
              Program Utama untuk Potensi, Karir, dan Kesejahteraan
            </h2>
            <p className="text-sm leading-relaxed text-[#535E55] sm:text-base">
              Creative Program dan Development Program tersedia melalui halaman
              Event, sedangkan Growth Session dan Sharing Session memiliki
              formulir pengajuan masing-masing.
            </p>
          </div>

          <ProgramShowcase />

          {/* Featured Program (Event) Preview */}
          <div className="mt-14 space-y-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-[#1A221B]">
                  Jadwal Program Terdekat
                </h3>
                <p className="text-sm text-[#535E55]">
                  Klik pada kartu event untuk membuka detail kegiatan dan formulir
                  pendaftaran khusus event tersebut.
                </p>
              </div>
              <Link
                href="/event"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B571E] hover:text-[#134115]"
              >
                Lihat Semua Program
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {featuredEvents.map((ev) => (
                <Link
                  key={ev.slug}
                  href={`/event/${ev.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E2E8E2] bg-white p-6 shadow-xs transition-all hover:border-[#1B571E]/40 hover:shadow-sm"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-[#E4EFE4] px-2.5 py-0.5 text-xs font-semibold text-[#1B571E]">
                        {ev.activityCategory}
                      </span>
                      <span className="rounded-full bg-[#F0F4F0] px-2.5 py-0.5 text-xs font-medium text-[#535E55]">
                        {ev.programType}
                      </span>
                    </div>

                    <h4 className="text-base font-bold leading-snug text-[#1A221B] transition-colors group-hover:text-[#1B571E]">
                      {ev.title}
                    </h4>

                    <p className="text-xs leading-relaxed text-[#535E55]">
                      {ev.summary}
                    </p>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-[#E2E8E2] pt-4">
                    <div className="flex items-center gap-2 text-xs text-[#535E55]">
                      <Calendar className="h-3.5 w-3.5 text-[#1B571E]" />
                      <span>{ev.date}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {ev.participantCategories.map((p) => (
                        <span
                          key={p}
                          className="rounded-md bg-[#E4EFE4]/70 px-2 py-0.5 text-[11px] font-medium text-[#1B571E]"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PEMISAHAN KARTU GROWTH PARTNER & CREATIVE ARTS FACILITATOR — Dua Blok Terpisah [Rev #15] */}
      <section className="border-b border-[#E2E8E2] bg-[#F0F4F0] py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="text-3xl font-bold tracking-tight text-[#1A221B] sm:text-4xl">
              Didampingi Tim yang Hangat, Terlatih, dan Memiliki Peran Jelas
            </h2>
          </div>

          {/* BLOK 1 TERPISAH: Growth Partner (Primary Hierarchy) */}
          <div className="rounded-3xl border-2 border-[#1B571E]/30 bg-white p-7 shadow-xs sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-7">
                <h3 className="text-2xl font-bold tracking-tight text-[#1A221B] sm:text-3xl">
                  {GROWTH_PARTNER_BLOCK.role}
                </h3>
                <p className="text-base font-medium text-[#1A221B]">
                  {GROWTH_PARTNER_BLOCK.summary}
                </p>
                <p className="text-sm leading-relaxed text-[#535E55]">
                  {GROWTH_PARTNER_BLOCK.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {GROWTH_PARTNER_BLOCK.programs.map((prog) => (
                    <span
                      key={prog}
                      className="rounded-full border border-[#E2E8E2] bg-[#F8FAF8] px-3 py-1 text-xs font-semibold text-[#1B571E]"
                    >
                      {prog}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-5 rounded-2xl border border-[#E2E8E2] bg-[#F8FAF8] p-6 lg:col-span-5">
                <p className="text-xs font-semibold tracking-wider text-[#1B571E] uppercase">
                  Fokus Pendampingan Growth Partner
                </p>
                <ul className="space-y-3">
                  {GROWTH_PARTNER_BLOCK.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#1A221B]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B571E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={GROWTH_PARTNER_BLOCK.ctaHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B571E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#134115]"
                >
                  {GROWTH_PARTNER_BLOCK.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* BLOK 2 TERPISAH: Creative Arts Facilitator */}
          <div className="rounded-3xl border border-[#E2E8E2] bg-white p-7 shadow-xs sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-7">
                <h3 className="text-2xl font-bold tracking-tight text-[#1A221B] sm:text-3xl">
                  {CREATIVE_FACILITATOR_BLOCK.role}
                </h3>
                <p className="text-base font-medium text-[#1A221B]">
                  {CREATIVE_FACILITATOR_BLOCK.summary}
                </p>
                <p className="text-sm leading-relaxed text-[#535E55]">
                  {CREATIVE_FACILITATOR_BLOCK.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {CREATIVE_FACILITATOR_BLOCK.programs.map((prog) => (
                    <span
                      key={prog}
                      className="rounded-full bg-[#E4EFE4] px-3 py-1 text-xs font-semibold text-[#1B571E]"
                    >
                      {prog}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-5 rounded-2xl border border-[#E2E8E2] bg-[#F8FAF8] p-6 lg:col-span-5">
                <p className="text-xs font-semibold tracking-wider text-[#1A221B] uppercase">
                  Fokus Fasilitasi Kreatif
                </p>
                <ul className="space-y-3">
                  {CREATIVE_FACILITATOR_BLOCK.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#1A221B]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B571E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={CREATIVE_FACILITATOR_BLOCK.ctaHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1B571E] bg-white px-5 py-3 text-sm font-semibold text-[#1B571E] transition-colors hover:bg-[#E4EFE4]"
                >
                  {CREATIVE_FACILITATOR_BLOCK.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ARTIKEL EDUKASI TERBARU PREVIEW [Rev #7] */}
      <section className="bg-[#F8FAF8] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-3xl font-bold tracking-tight text-[#1A221B] sm:text-4xl">
                Artikel Kesehatan Mental Preventif dan Pengembangan Diri
              </h2>
            </div>
            <Link
              href="/artikel"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B571E] hover:text-[#134115]"
            >
              Baca Seluruh Artikel
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {latestArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/artikel/${article.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#E2E8E2] bg-white p-6 shadow-xs transition-all hover:border-[#1B571E]/40 hover:shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#E4EFE4] px-3 py-1 text-xs font-semibold text-[#1B571E]">
                      {article.category}
                    </span>
                    <span className="text-xs text-[#535E55]">
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold leading-snug text-[#1A221B] transition-colors group-hover:text-[#1B571E]">
                    {article.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#535E55]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E2E8E2] pt-4 text-xs text-[#535E55]">
                  <span>{article.author}</span>
                  <span className="font-semibold text-[#1B571E]">
                    Baca Artikel
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
