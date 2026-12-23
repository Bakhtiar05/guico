import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  MessageCircleHeart,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { ABOUT_PAGE_CONTENT } from "@/data/mockData";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Profil institusional, tata kelola, Etika dan Rujukan, Batas Profesi, serta Standar Komunikasi GUICO Learning and Development Center.",
};

export default function TentangKamiPage() {
  const {
    intro,
    coreValues,
    professionBoundaries,
    communicationStandards,
    ethicsAndReferral,
  } = ABOUT_PAGE_CONTENT;

  return (
    <div className="bg-[#F8FAF8]">
      {/* 1. PROFIL INSTITUSIONAL HERO */}
      <section className="border-b border-[#E2E8E2] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <p className="inline-block rounded-full bg-[#FCE7F3] px-3.5 py-1 text-xs font-semibold text-[#DB2777]">
              Profil Institusional &amp; Tata Kelola
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[#1A221B] sm:text-5xl">
              {intro.title}
            </h1>
            <p className="text-base font-medium leading-relaxed text-[#1A221B] sm:text-lg">
              {intro.lead}
            </p>
            <div className="space-y-3 text-sm leading-relaxed text-[#535E55] sm:text-base">
              {intro.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href="#batas-profesi"
                className="rounded-full border border-[#E2E8E2] bg-white px-4 py-2 text-xs font-semibold text-[#1A221B] transition-colors hover:border-[#DB2777]/40 hover:text-[#DB2777]"
              >
                Batas Profesi
              </a>
              <a
                href="#standar-komunikasi"
                className="rounded-full border border-[#E2E8E2] bg-white px-4 py-2 text-xs font-semibold text-[#1A221B] transition-colors hover:border-[#DB2777]/40 hover:text-[#DB2777]"
              >
                Standar Komunikasi
              </a>
              <a
                href="#etika-dan-rujukan"
                className="rounded-full border border-[#E2E8E2] bg-white px-4 py-2 text-xs font-semibold text-[#1A221B] transition-colors hover:border-[#DB2777]/40 hover:text-[#DB2777]"
              >
                Etika dan Rujukan
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#E2E8E2] bg-white p-6 shadow-xs sm:p-8">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E2E8E2] bg-white">
                <Image
                  src="/images/guico-logo-full.jpg"
                  alt="Logo Resmi GUICO Learning and Development Center"
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-contain p-4"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NILAI UTAMA GUICO */}
      <section className="border-b border-[#E2E8E2] bg-[#F0F4F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#DB2777] uppercase">
              Fondasi Layanan
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#1A221B]">
              Nilai Utama yang Menjaga Kualitas Pendampingan Guico
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((val) => (
              <article
                key={val.title}
                className="rounded-2xl border border-[#E2E8E2] bg-white p-6 shadow-xs"
              >
                <span className="inline-block rounded-full bg-[#FCE7F3] px-3 py-1 text-xs font-semibold text-[#DB2777]">
                  {val.subtitle}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#1A221B]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#535E55]">
                  {val.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BATAS PROFESI [Rev #17] */}
      <section
        id="batas-profesi"
        className="scroll-mt-24 border-b border-[#E2E8E2] bg-[#F8FAF8] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold tracking-wider text-[#DB2777] uppercase">
              Kejelasan Wewenang Layanan
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#1A221B] sm:text-4xl">
              {professionBoundaries.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#535E55] sm:text-base">
              {professionBoundaries.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#DB2777]/30 bg-white p-7 shadow-xs">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FCE7F3] px-3 py-1 text-xs font-semibold text-[#DB2777]">
                <ShieldCheck className="h-4 w-4" />
                <span>Cakupan Resmi</span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#1A221B]">
                {professionBoundaries.withinScopeTitle}
              </h3>
              <ul className="mt-5 space-y-3.5">
                {professionBoundaries.withinScope.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#1A221B]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DB2777]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E2E8E2] bg-white p-7 shadow-xs">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F0F4F0] px-3 py-1 text-xs font-semibold text-[#535E55]">
                <ShieldAlert className="h-4 w-4 text-[#DB2777]" />
                <span>Jalur Rujukan Mitra</span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#1A221B]">
                {professionBoundaries.outsideScopeTitle}
              </h3>
              <ul className="mt-5 space-y-3.5">
                {professionBoundaries.outsideScope.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#535E55]"
                  >
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#535E55]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-xl border border-[#E2E8E2] bg-[#F8FAF8] p-4 text-xs leading-relaxed text-[#535E55]">
                Seluruh kondisi yang membutuhkan evaluasi medis atau psikoterapi
                klinis ditangani melalui sistem rujukan ke mitra psikolog
                profesional berlisensi.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STANDAR KOMUNIKASI [Rev #20] */}
      <section
        id="standar-komunikasi"
        className="scroll-mt-24 border-b border-[#E2E8E2] bg-[#F0F4F0] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold tracking-wider text-[#DB2777] uppercase">
              Transparansi &amp; Empati
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#1A221B] sm:text-4xl">
              {communicationStandards.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#535E55] sm:text-base">
              {communicationStandards.subtitle}
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-[#DB2777]/30 bg-white p-7 shadow-xs">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCE7F3] text-[#DB2777]">
                <MessageCircleHeart className="h-5 w-5" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-[#1A221B]">
                  Pernyataan Resmi Standar Komunikasi Guico
                </h3>
                <p className="text-sm leading-relaxed text-[#535E55] sm:text-base">
                  {communicationStandards.statement}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {communicationStandards.principles.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2E8E2] bg-white p-6 shadow-xs"
              >
                <h3 className="text-base font-bold text-[#1A221B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#535E55]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ETIKA DAN RUJUKAN [Rev #8] */}
      <section
        id="etika-dan-rujukan"
        className="scroll-mt-24 bg-[#F8FAF8] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold tracking-wider text-[#DB2777] uppercase">
              Keamanan Klien &amp; Mitra Klinis
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#1A221B] sm:text-4xl">
              {ethicsAndReferral.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#535E55] sm:text-base">
              {ethicsAndReferral.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {ethicsAndReferral.steps.map((step) => (
              <article
                key={step.stage}
                className="rounded-2xl border border-[#E2E8E2] bg-white p-6 shadow-xs"
              >
                <span className="inline-block rounded-full bg-[#FCE7F3] px-3 py-1 text-xs font-semibold text-[#DB2777]">
                  Tahap Penanganan Etis
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#1A221B]">
                  {step.stage}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#535E55]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          {/* Bottom Navigation CTA */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#E2E8E2] bg-white p-8 shadow-xs sm:flex-row sm:items-center">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-[#1A221B]">
                Ingin Berdiskusi di Ruang Aman Non-Klinis Guico?
              </h3>
              <p className="text-sm text-[#535E55]">
                Jadwalkan sesi konsultasi harian atau ikuti Webinar (Event)
                edukatif bersama tim fasilitator kami.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/konsultasi"
                className="inline-flex items-center gap-2 rounded-full bg-[#DB2777] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#BE185D]"
              >
                <CalendarCheck2 className="h-4 w-4" />
                Booking Konsultasi
              </Link>
              <Link
                href="/event"
                className="inline-flex items-center gap-2 rounded-full border border-[#E2E8E2] bg-[#F8FAF8] px-6 py-3 text-sm font-semibold text-[#1A221B] transition-colors hover:border-[#DB2777]/40"
              >
                Lihat Event
                <ArrowRight className="h-4 w-4 text-[#DB2777]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
