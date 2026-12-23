import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, ShieldCheck } from "lucide-react";
import { GrowthConsultationForm } from "@/components/forms/GrowthConsultationForm";

export const metadata: Metadata = {
  title: "Booking Konsultasi",
  description:
    "Jadwalkan Booking Konsultasi non-klinis harian bersama Growth Partner Guico untuk mengurai masalah harian secara jernih dan realistis.",
};

export default function ConsultationPage() {
  return (
    <div className="bg-[#F8FAF8] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <span className="inline-block rounded-full bg-[#FCE7F3] px-3.5 py-1 text-xs font-semibold text-[#DB2777]">
              Layanan Konsultasi Harian
            </span>

            <div className="space-y-3">
              <h1 className="text-3xl font-bold tracking-tight text-[#1A221B] sm:text-4xl">
                Booking Konsultasi Ruang Aman Non-Klinis
              </h1>
              <p className="text-sm leading-relaxed text-[#535E55] sm:text-base">
                Diskusikan tantangan harian, perencanaan studi dan karir, atau
                dinamika komunikasi keluarga bersama Growth Partner Guico secara
                objektif dan bebas stigma.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-[#E2E8E2] bg-white p-6 text-xs leading-relaxed text-[#535E55]">
              <div className="flex items-start gap-3">
                <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-[#DB2777]" />
                <p>
                  <strong className="text-[#1A221B]">Tersedia Setiap Hari:</strong>{" "}
                  Pilih tanggal dan rentang waktu sesi yang paling nyaman bagi
                  Anda.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#DB2777]" />
                <p>
                  <strong className="text-[#1A221B]">
                    Etika dan Rujukan Jelas:
                  </strong>{" "}
                  Bila ditemukan indikasi klinis, tersedia sistem rujukan resmi
                  ke psikolog mitra.{" "}
                  <Link
                    href="/tentang-kami#etika-dan-rujukan"
                    className="font-semibold text-[#DB2777] underline hover:text-[#BE185D]"
                  >
                    Pelajari di Tentang Kami
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <GrowthConsultationForm />
          </div>
        </div>
      </div>
    </div>
  );
}
