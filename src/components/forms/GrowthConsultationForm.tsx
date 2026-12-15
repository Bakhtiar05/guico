"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, CalendarCheck2, X } from "lucide-react";
import {
  CONSENT_TEXT_VERBATIM,
  CONSULTATION_TIME_SLOTS,
  MENTAL_HEALTH_THEMES,
  PARTICIPANT_CATEGORIES,
  type ParticipantCategory,
} from "@/data/mockData";

export function GrowthConsultationForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [participantCategory, setParticipantCategory] =
    useState<ParticipantCategory>("Remaja");
  const [theme, setTheme] = useState<string>(MENTAL_HEALTH_THEMES[0]);
  const [preferredDate, setPreferredDate] = useState("");
  const [timeSlot, setTimeSlot] = useState<string>(CONSULTATION_TIME_SLOTS[2]);
  const [notes, setNotes] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedBooking, setSubmittedBooking] = useState<{
    name: string;
    participantCategory: ParticipantCategory;
    theme: string;
    date: string;
    timeSlot: string;
    whatsapp: string;
  } | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMsg("Mohon isi Nama Lengkap minimal 2 karakter.");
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
    if (!preferredDate) {
      setErrorMsg("Mohon pilih tanggal sesi konsultasi.");
      return;
    }
    if (!notes.trim() || notes.trim().length < 10) {
      setErrorMsg("Mohon tuliskan cerita atau kebutuhan singkat minimal 10 karakter.");
      return;
    }
    if (!consentAccepted) {
      setErrorMsg("Mohon centang persetujuan layanan non-klinis terlebih dahulu.");
      return;
    }

    setErrorMsg(null);
    setSubmittedBooking({
      name: fullName.trim(),
      participantCategory,
      theme,
      date: preferredDate,
      timeSlot,
      whatsapp: whatsapp.trim(),
    });
  }

  function handleReset() {
    setSubmittedBooking(null);
    setFullName("");
    setEmail("");
    setWhatsapp("");
    setPreferredDate("");
    setNotes("");
    setConsentAccepted(false);
  }

  return (
    <div className="rounded-2xl border border-[#E2E8E2] bg-white p-6 shadow-xs sm:p-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E8E2] pb-5">
        <div className="space-y-1">
          <span className="inline-block rounded-full bg-[#E4EFE4] px-3 py-1 text-xs font-semibold text-[#1B571E]">
            Layanan Konsultasi Non-Klinis
          </span>
          <h3 className="text-xl font-bold tracking-tight text-[#1A221B] sm:text-2xl">
            Form Booking Konsultasi
          </h3>
          <p className="text-sm text-[#535E55]">
            Jadwalkan diskusi personal bersama Growth Partner sesuai waktu nyaman Anda.
          </p>
        </div>
      </div>

      {submittedBooking ? (
        <div
          role="status"
          className="space-y-5 rounded-2xl border border-[#1B571E]/25 bg-[#F8FAF8] p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1B571E] text-white">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#1A221B]">
                  Booking Konsultasi Berhasil Tercatat
                </h4>
                <p className="text-xs text-[#535E55]">
                  Konfirmasi UI berhasil dibuat (mode pratinjau tanpa database).
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Tutup konfirmasi"
              className="rounded-lg p-1.5 text-[#535E55] hover:bg-[#E4EFE4] hover:text-[#1B571E]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-2.5 rounded-xl border border-[#E2E8E2] bg-white p-4 text-xs text-[#535E55] sm:grid-cols-2">
            <div>
              <span className="block font-medium text-[#535E55]">Nama Klien</span>
              <strong className="text-sm text-[#1A221B]">{submittedBooking.name}</strong>
            </div>
            <div>
              <span className="block font-medium text-[#535E55]">Kategori Peserta</span>
              <strong className="text-sm text-[#1B571E]">
                {submittedBooking.participantCategory}
              </strong>
            </div>
            <div className="sm:col-span-2">
              <span className="block font-medium text-[#535E55]">Tema Kesehatan Mental</span>
              <strong className="text-sm text-[#1A221B]">{submittedBooking.theme}</strong>
            </div>
            <div>
              <span className="block font-medium text-[#535E55]">Jadwal Pilihan</span>
              <strong className="text-sm text-[#1A221B]">
                {submittedBooking.date} — {submittedBooking.timeSlot}
              </strong>
            </div>
            <div>
              <span className="block font-medium text-[#535E55]">Kontak WhatsApp</span>
              <strong className="text-sm text-[#1A221B]">
                {submittedBooking.whatsapp}
              </strong>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center rounded-xl bg-[#1B571E] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#134115]"
          >
            Buat Booking Konsultasi Baru
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="bk_full_name"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Nama Lengkap <span className="text-[#1B571E]">*</span>
              </label>
              <input
                id="bk_full_name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nama lengkap Anda"
                className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] placeholder:text-[#535E55]/60 focus:border-[#1B571E] focus:ring-2 focus:ring-[#1B571E]/15 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="bk_participant"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Kategori Peserta <span className="text-[#1B571E]">*</span>
              </label>
              <select
                id="bk_participant"
                value={participantCategory}
                onChange={(e) =>
                  setParticipantCategory(e.target.value as ParticipantCategory)
                }
                className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] focus:border-[#1B571E] focus:ring-2 focus:ring-[#1B571E]/15 focus:outline-none"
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
                htmlFor="bk_email"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Email <span className="text-[#1B571E]">*</span>
              </label>
              <input
                id="bk_email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] placeholder:text-[#535E55]/60 focus:border-[#1B571E] focus:ring-2 focus:ring-[#1B571E]/15 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="bk_whatsapp"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Nomor WhatsApp <span className="text-[#1B571E]">*</span>
              </label>
              <input
                id="bk_whatsapp"
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="08xxxxxxxxxx"
                className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] placeholder:text-[#535E55]/60 focus:border-[#1B571E] focus:ring-2 focus:ring-[#1B571E]/15 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="bk_theme"
              className="block text-xs font-semibold text-[#1A221B]"
            >
              Tema <span className="text-[#1B571E]">*</span>
            </label>
            <select
              id="bk_theme"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] focus:border-[#1B571E] focus:ring-2 focus:ring-[#1B571E]/15 focus:outline-none"
            >
              {MENTAL_HEALTH_THEMES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="bk_date"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Tanggal Konsultasi <span className="text-[#1B571E]">*</span>
              </label>
              <input
                id="bk_date"
                type="date"
                required
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] focus:border-[#1B571E] focus:ring-2 focus:ring-[#1B571E]/15 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="bk_slot"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Waktu Sesi <span className="text-[#1B571E]">*</span>
              </label>
              <select
                id="bk_slot"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] focus:border-[#1B571E] focus:ring-2 focus:ring-[#1B571E]/15 focus:outline-none"
              >
                {CONSULTATION_TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="bk_notes"
              className="block text-xs font-semibold text-[#1A221B]"
            >
              Cerita Singkat / Hal yang Ingin Didiskusikan{" "}
              <span className="text-[#1B571E]">*</span>
            </label>
            <textarea
              id="bk_notes"
              rows={3}
              required
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tuliskan secara singkat topik harian atau pertanyaan yang ingin diurai bersama Growth Partner..."
              className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] placeholder:text-[#535E55]/60 focus:border-[#1B571E] focus:ring-2 focus:ring-[#1B571E]/15 focus:outline-none"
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
                className="mt-0.5 h-4 w-4 rounded border-[#E2E8E2] accent-[#1B571E]"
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
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B571E] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#134115]"
          >
            <CalendarCheck2 className="h-4 w-4" />
            Booking Konsultasi
          </button>
        </form>
      )}
    </div>
  );
}
