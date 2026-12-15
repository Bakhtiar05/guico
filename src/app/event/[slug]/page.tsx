import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  UserCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { MOCK_EVENTS } from "@/data/mockData";

export function generateStaticParams() {
  return MOCK_EVENTS.map((ev) => ({
    slug: ev.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = MOCK_EVENTS.find((item) => item.slug === slug);
  if (!event) {
    return { title: "Program & Event Tidak Ditemukan" };
  }
  return {
    title: event.title,
    description: event.summary,
  };
}

async function EventDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = MOCK_EVENTS.find((item) => item.slug === slug);

  if (!event) {
    notFound();
  }

  return (
    <div className="bg-[#F8FAF8] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/event"
            className="inline-flex items-center gap-2 rounded-full border border-[#E2E8E2] bg-white px-4 py-2 text-xs font-semibold text-[#1A221B] transition-colors hover:border-[#1B571E]/40 hover:text-[#1B571E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Daftar Program &amp; Event
          </Link>
        </div>

        <article className="space-y-8 rounded-3xl border border-[#E2E8E2] bg-white p-7 shadow-xs sm:p-10">
          {/* Badges & Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#E4EFE4] px-3 py-1 text-xs font-bold text-[#1B571E]">
                {event.activityCategory}
              </span>
              <span className="rounded-full bg-[#E4EFE4] px-3 py-1 text-xs font-semibold text-[#1B571E]">
                {event.programType}
              </span>
              <span className="rounded-full bg-[#F0F4F0] px-3 py-1 text-xs font-medium text-[#535E55]">
                {event.format}
              </span>
              {event.isClosed ? (
                <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
                  Pendaftaran Ditutup
                </span>
              ) : null}
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#1A221B] sm:text-4xl">
              {event.title}
            </h1>

            <p className="text-base font-medium leading-relaxed text-[#535E55]">
              {event.subtitle}
            </p>
          </div>

          {/* Event Metadata Grid */}
          <div className="grid gap-4 rounded-2xl border border-[#E2E8E2] bg-[#F8FAF8] p-5 text-xs sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#1B571E]" />
              <div>
                <span className="block text-[#535E55]">Tanggal</span>
                <strong className="text-sm text-[#1A221B]">{event.date}</strong>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1B571E]" />
              <div>
                <span className="block text-[#535E55]">Waktu</span>
                <strong className="text-sm text-[#1A221B]">{event.time}</strong>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1B571E]" />
              <div>
                <span className="block text-[#535E55]">Media Sesi</span>
                <strong className="text-sm text-[#1A221B]">
                  {event.platform}
                </strong>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1B571E]" />
              <div>
                <span className="block text-[#535E55]">Narasumber</span>
                <strong className="text-sm text-[#1A221B]">
                  {event.speaker}
                </strong>
                <span className="block text-[11px] text-[#535E55]">
                  {event.speakerRole}
                </span>
              </div>
            </div>
          </div>

          {/* Participant Badges */}
          <div className="border-t border-[#E2E8E2] pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A221B]">
                <Users className="h-4 w-4 text-[#1B571E]" />
                Kategori Peserta:
              </span>
              {event.participantCategories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full bg-[#E4EFE4] px-3 py-1 text-xs font-semibold text-[#1B571E]"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* Full Narrative */}
          <div className="space-y-3 border-t border-[#E2E8E2] pt-6 text-sm leading-relaxed text-[#535E55] sm:text-base">
            <h2 className="text-lg font-bold text-[#1A221B]">
              Gambaran Kegiatan
            </h2>
            {event.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* Key Takeaways */}
          <div className="space-y-3 border-t border-[#E2E8E2] pt-6">
            <h2 className="text-lg font-bold text-[#1A221B]">
              Manfaat Mengikuti Sesi Ini
            </h2>
            <ul className="space-y-2.5">
              {event.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-[#1A221B]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B571E]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Separated Registration Action Box */}
          <div className="rounded-2xl border border-[#E2E8E2] bg-[#F8FAF8] p-6">
            {event.isClosed ? (
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#535E55] border border-[#E2E8E2]">
                    <Lock className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[#1A221B]">
                      Pendaftaran Program {event.activityCategory} Ditutup
                    </p>
                    <p className="text-xs leading-relaxed text-[#535E55]">
                      {event.closedReason ??
                        "Pendaftaran untuk program ini telah ditutup sehingga tidak lagi menerima peserta baru."}
                    </p>
                  </div>
                </div>
                <Link
                  href="/event"
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#1B571E] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#134115]"
                >
                  Lihat Program Lainnya
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#1B571E]">
                    {event.quotaInfo} — {event.priceLabel}
                  </p>
                  <h2 className="text-lg font-bold text-[#1A221B]">
                    Tertarik Mengikuti Program {event.activityCategory} Ini?
                  </h2>
                  <p className="text-xs text-[#535E55]">
                    Lanjutkan ke halaman formulir pendaftaran khusus untuk sesi
                    ini.
                  </p>
                </div>
                <Link
                  href={`/event/${event.slug}/daftar`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#1B571E] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#134115]"
                >
                  <UserPlus className="h-4 w-4" />
                  Daftar Program Ini
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="bg-[#F8FAF8] py-16">
          <div className="mx-auto max-w-4xl px-4 text-sm text-[#535E55] sm:px-6 lg:px-8">
            Memuat detail program...
          </div>
        </div>
      }
    >
      <EventDetailContent params={params} />
    </Suspense>
  );
}
