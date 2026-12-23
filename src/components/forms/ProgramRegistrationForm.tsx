"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, UserPlus, X, Lock, ArrowRight } from "lucide-react";
import {
  CONSENT_TEXT_VERBATIM,
  PARTICIPANT_CATEGORIES,
  type GuicoEvent,
  type ParticipantCategory,
} from "@/data/mockData";

interface ProgramRegistrationFormProps {
  event: GuicoEvent;
}

/**
 * Form Development & Creative Program — Hanya dirender per Event di /event/[slug] [Rev #21, #23]
 */
export function ProgramRegistrationForm({ event }: ProgramRegistrationFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [participantCategory, setParticipantCategory] =
    useState<ParticipantCategory>(event.participantCategories[0] ?? "Remaja");
  const [institution, setInstitution] = useState("");
  const [goals, setGoals] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [registered, setRegistered] = useState<{
    fullName: string;
    participantCategory: ParticipantCategory;
    whatsapp: string;
  } | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMsg("Mohon isi Nama Lengkap Peserta.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Mohon masukkan alamat Email yang valid.");
      return;
    }
    if (!whatsapp.trim() || whatsapp.trim().length < 9) {
      setErrorMsg("Mohon masukkan Nomor WhatsApp aktif.");
      return;
    }
    if (!consentAccepted) {
      setErrorMsg("Mohon centang persetujuan layanan non-klinis terlebih dahulu.");
      return;
    }

    setErrorMsg(null);
    setRegistered({
      fullName: fullName.trim(),
      participantCategory,
      whatsapp: whatsapp.trim(),
    });
  }

  function handleReset() {
    setRegistered(null);
    setFullName("");
    setEmail("");
    setWhatsapp("");
    setInstitution("");
    setGoals("");
    setConsentAccepted(false);
  }

  if (event.isClosed) {
    return (
      <div className="rounded-2xl border border-[#E2E8E2] bg-white p-6 shadow-xs sm:p-8">
        <div className="space-y-5 text-center sm:p-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0F4F0] text-[#535E55]">
            <Lock className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <span className="inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
              Pendaftaran Ditutup
            </span>
            <h2 className="text-xl font-bold tracking-tight text-[#1A221B] sm:text-2xl">
              Formulir Pendaftaran Program {event.activityCategory} Ditutup
            </h2>
            <p className="mx-auto max-w-md text-sm leading-relaxed text-[#535E55]">
              {event.closedReason ??
                "Pendaftaran untuk program ini telah ditutup sehingga formulir tidak lagi menerima peserta baru."}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/event"
              className="inline-flex items-center gap-2 rounded-xl bg-[#DB2777] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#BE185D]"
            >
              Lihat Program Lainnya
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/konsultasi"
              className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8E2] bg-[#F8FAF8] px-5 py-3 text-sm font-semibold text-[#1A221B] transition-colors hover:border-[#DB2777]/40"
            >
              Booking Konsultasi
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E2E8E2] bg-white p-6 shadow-xs sm:p-8">
      <div className="mb-6 space-y-2 border-b border-[#E2E8E2] pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#FCE7F3] px-3 py-1 text-xs font-semibold text-[#DB2777]">
            {event.programType}
          </span>
          <span className="rounded-full bg-[#F0F4F0] px-3 py-1 text-xs font-semibold text-[#1A221B]">
            Kategori {event.activityCategory}
          </span>
        </div>
        <h2 className="text-xl font-bold tracking-tight text-[#1A221B] sm:text-2xl">
          Formulir Pendaftaran Event
        </h2>
        <p className="text-sm text-[#535E55]">
          Pendaftaran khusus untuk sesi <strong>{event.title}</strong> ({event.date}).
        </p>
      </div>

      {registered ? (
        <div
          role="status"
          className="space-y-5 rounded-2xl border border-[#DB2777]/25 bg-[#F8FAF8] p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DB2777] text-white">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1A221B]">
                  Pendaftaran Event Berhasil
                </h3>
                <p className="text-xs text-[#535E55]">
                  Data peserta tercatat pada sesi pratinjau klien (tanpa database).
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Tutup konfirmasi"
              className="rounded-lg p-1.5 text-[#535E55] hover:bg-[#FCE7F3] hover:text-[#DB2777]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-2.5 rounded-xl border border-[#E2E8E2] bg-white p-4 text-xs text-[#535E55] sm:grid-cols-2">
            <div className="sm:col-span-2">
              <span className="block font-medium">Event Terdaftar</span>
              <strong className="text-sm text-[#1A221B]">{event.title}</strong>
            </div>
            <div>
              <span className="block font-medium">Nama Peserta</span>
              <strong className="text-sm text-[#1A221B]">{registered.fullName}</strong>
            </div>
            <div>
              <span className="block font-medium">Program</span>
              <strong className="text-sm text-[#DB2777]">{event.programType}</strong>
            </div>
            <div>
              <span className="block font-medium">Kategori Kegiatan</span>
              <strong className="text-sm text-[#DB2777]">
                {event.activityCategory}
              </strong>
            </div>
            <div>
              <span className="block font-medium">Kategori Peserta</span>
              <strong className="text-sm text-[#DB2777]">
                {registered.participantCategory}
              </strong>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center rounded-xl bg-[#DB2777] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#BE185D]"
          >
            Daftarkan Peserta Lain di Event Ini
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="ev_full_name"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Nama Lengkap Peserta <span className="text-[#DB2777]">*</span>
              </label>
              <input
                id="ev_full_name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nama lengkap peserta"
                className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] placeholder:text-[#535E55]/60 focus:border-[#DB2777] focus:ring-2 focus:ring-[#DB2777]/15 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="ev_participant"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Kategori Peserta <span className="text-[#DB2777]">*</span>
              </label>
              <select
                id="ev_participant"
                value={participantCategory}
                onChange={(e) =>
                  setParticipantCategory(e.target.value as ParticipantCategory)
                }
                className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] focus:border-[#DB2777] focus:ring-2 focus:ring-[#DB2777]/15 focus:outline-none"
              >
                {PARTICIPANT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="ev_email"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Email <span className="text-[#DB2777]">*</span>
              </label>
              <input
                id="ev_email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] placeholder:text-[#535E55]/60 focus:border-[#DB2777] focus:ring-2 focus:ring-[#DB2777]/15 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="ev_whatsapp"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Nomor WhatsApp <span className="text-[#DB2777]">*</span>
              </label>
              <input
                id="ev_whatsapp"
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="08xxxxxxxxxx"
                className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] placeholder:text-[#535E55]/60 focus:border-[#DB2777] focus:ring-2 focus:ring-[#DB2777]/15 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#1A221B]">
                Kategori Kegiatan
              </label>
              <div className="flex h-[42px] items-center rounded-xl border border-[#E2E8E2] bg-[#F8FAF8] px-3.5 text-sm font-semibold text-[#DB2777]">
                {event.activityCategory}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="ev_institution"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Asal Sekolah / Instansi (Opsional)
              </label>
              <input
                id="ev_institution"
                type="text"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                placeholder="Contoh: SMAN 3 Yogyakarta"
                className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] placeholder:text-[#535E55]/60 focus:border-[#DB2777] focus:ring-2 focus:ring-[#DB2777]/15 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="ev_goals"
              className="block text-xs font-semibold text-[#1A221B]"
            >
              Harapan Mengikuti Event (Opsional)
            </label>
            <textarea
              id="ev_goals"
              rows={3}
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              placeholder="Tuliskan harapan atau pertanyaan yang ingin dibahas dalam sesi ini..."
              className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] placeholder:text-[#535E55]/60 focus:border-[#DB2777] focus:ring-2 focus:ring-[#DB2777]/15 focus:outline-none"
            />
          </div>

          {/* Verbatim Consent [Rev #28] */}
          <div className="rounded-xl border border-[#E2E8E2] bg-[#F8FAF8] p-4">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={consentAccepted}
                onChange={(e) => setConsentAccepted(e.target.checked)}
                required
                className="mt-0.5 h-4 w-4 rounded border-[#E2E8E2] accent-[#DB2777]"
              />
              <span className="text-xs leading-relaxed text-[#535E55]">
                {CONSENT_TEXT_VERBATIM}
              </span>
            </label>
          </div>

          {errorMsg ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          ) : null}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#DB2777] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#BE185D]"
          >
            <UserPlus className="h-4 w-4" />
            Daftar {event.programType} pada Event Ini
          </button>
        </form>
      )}
    </div>
  );
}
