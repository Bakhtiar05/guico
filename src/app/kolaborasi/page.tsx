import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { MENTAL_HEALTH_THEMES } from "@/data/mockData";
import { SharingInvitationForm } from "@/components/forms/SharingInvitationForm";

export const metadata: Metadata = {
  title: "Sharing Session — Webinar & Workshop",
  description:
    "Formulir pengajuan Sharing Session (webinar dan workshop) bertema kesehatan mental untuk Remaja, Orang Tua, dan Pendidik/Guru.",
};

export default function CollaborationPage() {
  return (
    <div className="bg-[#F8FAF8] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <span className="inline-block rounded-full bg-[#E4EFE4] px-3.5 py-1 text-xs font-semibold text-[#1B571E]">
              Sharing Session
            </span>

            <div className="space-y-3">
              <h1 className="text-3xl font-bold tracking-tight text-[#1A221B] sm:text-4xl">
                Pengajuan Sharing Session (Webinar &amp; Workshop)
              </h1>
              <p className="text-sm leading-relaxed text-[#535E55] sm:text-base">
                Formulir khusus untuk mengajukan penyelenggaraan webinar atau
                workshop edukasi kesehatan mental bagi Remaja, Orang Tua, dan
                Pendidik/Guru.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-[#E2E8E2] bg-white p-6">
              <h2 className="text-sm font-bold text-[#1A221B]">
                Pilihan Tema Kesehatan Mental
              </h2>
              <ul className="space-y-2.5 text-xs leading-relaxed text-[#535E55]">
                {MENTAL_HEALTH_THEMES.map((theme) => (
                  <li key={theme} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B571E]" />
                    <span className="text-[#1A221B]">{theme}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SharingInvitationForm />
          </div>
        </div>
      </div>
    </div>
  );
}
