"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, Send, X } from "lucide-react";
import {
  ACTIVITY_CATEGORIES,
  CONSENT_TEXT_VERBATIM,
  MENTAL_HEALTH_THEMES,
  PARTICIPANT_CATEGORIES,
  type ActivityCategory,
  type ParticipantCategory,
} from "@/data/mockData";

export function SharingInvitationForm() {
  const [applicantName, setApplicantName] = useState("");
  const [institution, setInstitution] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [activityCategory, setActivityCategory] =
    useState<ActivityCategory>("PMB");
  const [participantCategory, setParticipantCategory] =
    useState<ParticipantCategory>("Remaja");
  const [theme, setTheme] = useState<string>(MENTAL_HEALTH_THEMES[0]);
  const [brief, setBrief] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<{
    applicantName: string;
    institution: string;
    activityCategory: ActivityCategory;
    participantCategory: ParticipantCategory;
    theme: string;
  } | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!applicantName.trim() || applicantName.trim().length < 2) {
      setErrorMsg("Mohon isi Nama Lengkap / Penanggung Jawab.");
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
    if (!brief.trim() || brief.trim().length < 10) {
      setErrorMsg("Mohon jelaskan kebutuhan layanan atau kolaborasi secara singkat.");
      return;
    }
    if (!consentAccepted) {
      setErrorMsg("Mohon centang teks persetujuan terlebih dahulu.");
      return;
    }

    setErrorMsg(null);
    setSubmittedPayload({
      applicantName: applicantName.trim(),
      institution: institution.trim() || "Pribadi / Umum",
      activityCategory,
      participantCategory,
      theme,
    });
  }

  function handleReset() {
    setSubmittedPayload(null);
    setApplicantName("");
    setInstitution("");
    setEmail("");
    setWhatsapp("");
    setBrief("");
    setConsentAccepted(false);
  }

  return (
    <div className="rounded-2xl border border-[#E2E8E2] bg-white p-6 shadow-xs sm:p-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E8E2] pb-5">
        <div className="space-y-1">
          <span className="inline-block rounded-full bg-[#E4EFE4] px-3 py-1 text-xs font-semibold text-[#1B571E]">
            Program Sharing Session • Webinar &amp; Workshop
          </span>
          <h3 className="text-xl font-bold tracking-tight text-[#1A221B] sm:text-2xl">
            Formulir Pengajuan Sharing Session
          </h3>
          <p className="text-sm text-[#535E55]">
            Khusus untuk pengajuan kolaborasi webinar atau workshop edukasi
            kesehatan mental bersama tim Guico.
          </p>
        </div>
      </div>

      {submittedPayload ? (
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
                  Pengajuan Layanan Harian Diterima
                </h4>
                <p className="text-xs text-[#535E55]">
                  Data formulir tersimpan di pratinjau sesi klien (tanpa database).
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
              <span className="block font-medium">Pemohon</span>
              <strong className="text-sm text-[#1A221B]">
                {submittedPayload.applicantName}
              </strong>
            </div>
            <div>
              <span className="block font-medium">Instansi / Asal</span>
              <strong className="text-sm text-[#1A221B]">
                {submittedPayload.institution}
              </strong>
            </div>
            <div>
              <span className="block font-medium">Kategori Kegiatan</span>
              <strong className="text-sm text-[#1B571E]">
                {submittedPayload.activityCategory}
              </strong>
            </div>
            <div>
              <span className="block font-medium">Kategori Peserta</span>
              <strong className="text-sm text-[#1B571E]">
                {submittedPayload.participantCategory}
              </strong>
            </div>
            <div className="sm:col-span-2">
              <span className="block font-medium">Tema Kesehatan Mental</span>
              <strong className="text-sm text-[#1A221B]">
                {submittedPayload.theme}
              </strong>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center rounded-xl bg-[#1B571E] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#134115]"
          >
            Kirim Pengajuan Lainnya
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="f2_name"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Nama Lengkap / PIC <span className="text-[#1B571E]">*</span>
              </label>
              <input
                id="f2_name"
                type="text"
                required
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="Nama lengkap Anda"
                className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] placeholder:text-[#535E55]/60 focus:border-[#1B571E] focus:ring-2 focus:ring-[#1B571E]/15 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="f2_inst"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Sekolah / Komunitas / Keluarga (Opsional)
              </label>
              <input
                id="f2_inst"
                type="text"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                placeholder="Contoh: SMAN 1 Bandung / Komunitas Orang Tua"
                className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] placeholder:text-[#535E55]/60 focus:border-[#1B571E] focus:ring-2 focus:ring-[#1B571E]/15 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="f2_email"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Email <span className="text-[#1B571E]">*</span>
              </label>
              <input
                id="f2_email"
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
                htmlFor="f2_wa"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Nomor WhatsApp <span className="text-[#1B571E]">*</span>
              </label>
              <input
                id="f2_wa"
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="08xxxxxxxxxx"
                className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] placeholder:text-[#535E55]/60 focus:border-[#1B571E] focus:ring-2 focus:ring-[#1B571E]/15 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="f2_activity_cat"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Kategori Kegiatan <span className="text-[#1B571E]">*</span>
              </label>
              <select
                id="f2_activity_cat"
                value={activityCategory}
                onChange={(e) =>
                  setActivityCategory(e.target.value as ActivityCategory)
                }
                className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] focus:border-[#1B571E] focus:ring-2 focus:ring-[#1B571E]/15 focus:outline-none"
              >
                {ACTIVITY_CATEGORIES.map((cat) => (
                  <option key={cat.code} value={cat.code}>
                    {cat.label} — {cat.fullName}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="f2_participant_cat"
                className="block text-xs font-semibold text-[#1A221B]"
              >
                Kategori Peserta <span className="text-[#1B571E]">*</span>
              </label>
              <select
                id="f2_participant_cat"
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
          </div>

          {/* Tema Kesehatan Mental replacing Format Kolaborasi [Rev #24] */}
          <div className="space-y-1.5">
            <label
              htmlFor="f2_theme"
              className="block text-xs font-semibold text-[#1A221B]"
            >
              Tema <span className="text-[#1B571E]">*</span>
            </label>
            <select
              id="f2_theme"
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

          <div className="space-y-1.5">
            <label
              htmlFor="f2_brief"
              className="block text-xs font-semibold text-[#1A221B]"
            >
              Rincian Kebutuhan Layanan / Kolaborasi{" "}
              <span className="text-[#1B571E]">*</span>
            </label>
            <textarea
              id="f2_brief"
              rows={3}
              required
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="Jelaskan kebutuhan pendampingan harian, minat bakat, atau rencana sesi edukasi kesehatan mental..."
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
            <Send className="h-4 w-4" />
            Kirim Pengajuan Sharing Session
          </button>
        </form>
      )}
    </div>
  );
}
