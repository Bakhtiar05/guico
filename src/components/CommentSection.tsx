"use client";

import { useState } from "react";
import { MessageSquareText, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { INITIAL_COMMENTS, type CommentItem } from "@/data/mockData";

function computeInitials(rawName: string): string {
  const parts = rawName
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "GC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function CommentSection() {
  const [comments, setComments] = useState<CommentItem[]>(INITIAL_COMMENTS);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setError("Mohon lengkapi Nama dan isi Komentar sebelum mengirim.");
      return;
    }

    setError(null);

    setComments((prev) => [
      {
        id: `comment-user-${prev.length + 1}`,
        name: trimmedName,
        initials: computeInitials(trimmedName),
        timestamp: "Baru saja",
        message: trimmedMessage,
      },
      ...prev,
    ]);

    setName("");
    setMessage("");
    setNotification("Terima kasih! Komentar Anda berhasil ditampilkan.");
  }

  return (
    <section
      aria-labelledby="comment-section-heading"
      className="border-t border-[#E2E8E2] bg-[#F0F4F0] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Intro & Comment Input Card */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold tracking-wider text-[#1B571E] uppercase">
                Ruang Apresiasi &amp; Masukan Pengunjung
              </p>
              <h2
                id="comment-section-heading"
                className="text-2xl font-bold tracking-tight text-[#1A221B] sm:text-3xl"
              >
                Bagikan Komentar dan Pengalaman Anda
              </h2>
              <p className="text-sm leading-relaxed text-[#535E55]">
                Sampaikan kesan, pertanyaan ringan, atau masukan membangun untuk
                ruang belajar dan pendampingan Guico.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4 rounded-2xl border border-[#E2E8E2] bg-white p-6 shadow-xs"
            >
              <div className="space-y-1.5">
                <label
                  htmlFor="comment_author_name"
                  className="block text-xs font-semibold text-[#1A221B]"
                >
                  Nama <span className="text-[#1B571E]">*</span>
                </label>
                <input
                  id="comment_author_name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Masukkan nama Anda"
                  className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] placeholder:text-[#535E55]/60 focus:border-[#1B571E] focus:ring-2 focus:ring-[#1B571E]/15 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="comment_body_text"
                  className="block text-xs font-semibold text-[#1A221B]"
                >
                  Komentar <span className="text-[#1B571E]">*</span>
                </label>
                <textarea
                  id="comment_body_text"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Tulis komentar atau kesan Anda di sini..."
                  className="w-full rounded-xl border border-[#E2E8E2] bg-white px-3.5 py-2.5 text-sm text-[#1A221B] placeholder:text-[#535E55]/60 focus:border-[#1B571E] focus:ring-2 focus:ring-[#1B571E]/15 focus:outline-none"
                />
              </div>

              {error ? (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              ) : null}

              {notification ? (
                <div
                  role="status"
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#1B571E]/25 bg-[#E4EFE4] px-3.5 py-2.5 text-xs font-medium text-[#1B571E]"
                >
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    {notification}
                  </span>
                  <button
                    type="button"
                    onClick={() => setNotification(null)}
                    className="text-[11px] font-semibold underline hover:text-[#134115]"
                  >
                    Tutup
                  </button>
                </div>
              ) : null}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B571E] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#134115]"
              >
                <Send className="h-4 w-4" />
                Kirim Komentar
              </button>
            </form>
          </div>

          {/* Right Comment Feed */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1A221B]">
                <MessageSquareText className="h-4 w-4 text-[#1B571E]" />
                <span>Daftar Komentar ({comments.length})</span>
              </div>
              <span className="rounded-full bg-[#E4EFE4] px-3 py-1 text-xs font-semibold text-[#1B571E]">
                Diskusi Terbuka
              </span>
            </div>

            <div className="space-y-3.5">
              {comments.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#E2E8E2] bg-white p-5 shadow-xs transition-colors hover:border-[#1B571E]/30"
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E4EFE4] text-xs font-bold text-[#1B571E]"
                    >
                      {item.initials}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#1A221B]">
                          {item.name}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            item.timestamp === "Baru saja"
                              ? "bg-[#E4EFE4] font-semibold text-[#1B571E]"
                              : "bg-[#F0F4F0] text-[#535E55]"
                          }`}
                        >
                          {item.timestamp}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#535E55]">
                        {item.message}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
