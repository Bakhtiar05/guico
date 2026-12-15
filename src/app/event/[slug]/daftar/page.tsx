import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, Calendar, Clock, MapPin, UserCheck } from "lucide-react";
import { MOCK_EVENTS } from "@/data/mockData";
import { ProgramRegistrationForm } from "@/components/forms/ProgramRegistrationForm";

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
    return { title: "Pendaftaran Tidak Ditemukan" };
  }
  return {
    title: `Daftar — ${event.title}`,
    description: `Formulir pendaftaran khusus untuk ${event.title}.`,
  };
}

async function EventRegisterContent({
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
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/event/${event.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#E2E8E2] bg-white px-4 py-2 text-xs font-semibold text-[#1A221B] transition-colors hover:border-[#1B571E]/40 hover:text-[#1B571E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Detail Program
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Concise Program Summary */}
          <aside className="space-y-5 rounded-2xl border border-[#E2E8E2] bg-white p-6 shadow-xs lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#E4EFE4] px-3 py-1 text-xs font-bold text-[#1B571E]">
                {event.activityCategory}
              </span>
              <span className="rounded-full bg-[#F0F4F0] px-3 py-1 text-xs font-semibold text-[#1A221B]">
                {event.programType}
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-xl font-bold leading-snug text-[#1A221B] sm:text-2xl">
                {event.title}
              </h1>
              <p className="text-xs leading-relaxed text-[#535E55]">
                {event.subtitle}
              </p>
            </div>

            <div className="space-y-3 border-t border-[#E2E8E2] pt-4 text-xs text-[#535E55]">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-4 w-4 shrink-0 text-[#1B571E]" />
                <span className="font-medium text-[#1A221B]">{event.date}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#1B571E]" />
                <span className="font-medium text-[#1A221B]">{event.time}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#1B571E]" />
                <span className="font-medium text-[#1A221B]">
                  {event.platform}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <UserCheck className="h-4 w-4 shrink-0 text-[#1B571E]" />
                <span className="font-medium text-[#1A221B]">
                  {event.speaker}
                </span>
              </div>
            </div>
          </aside>

          {/* Right Dedicated Registration Form */}
          <div className="lg:col-span-7">
            <ProgramRegistrationForm event={event} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EventRegisterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="bg-[#F8FAF8] py-16">
          <div className="mx-auto max-w-6xl px-4 text-sm text-[#535E55] sm:px-6 lg:px-8">
            Memuat formulir pendaftaran...
          </div>
        </div>
      }
    >
      <EventRegisterContent params={params} />
    </Suspense>
  );
}
