import Link from "next/link";
import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Palette,
  Users,
} from "lucide-react";
import { FOUR_PILLARS } from "@/data/mockData";

const PILLAR_ICONS: Record<string, typeof Palette> = {
  "creative-program": Palette,
  "development-program": Compass,
  "growth-session-pillar": HeartHandshake,
  "sharing-session": Users,
};

/**
 * Komponen 4 Program Utama Guico — Tampilan modern, rapi, dengan tombol lihat program
 */
export function ProgramShowcase() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {FOUR_PILLARS.map((pillar) => {
        const Icon = PILLAR_ICONS[pillar.id] ?? Palette;

        return (
          <article
            key={pillar.id}
            className="group flex flex-col justify-between rounded-3xl border border-[#E2E8E2] bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1B571E]/35 hover:shadow-[0_16px_36px_rgba(27,87,30,0.08)] sm:p-8"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E4EFE4] text-[#1B571E] transition-colors duration-300 group-hover:bg-[#1B571E] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-[#F8FAF8] px-3 py-1 text-xs font-semibold text-[#535E55] ring-1 ring-[#E2E8E2]">
                  {pillar.facilitator}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold tracking-tight text-[#1A221B] transition-colors group-hover:text-[#1B571E] sm:text-2xl">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#535E55]">
                  {pillar.tagline}
                </p>
              </div>
            </div>

            <div className="mt-7 border-t border-[#E2E8E2]/80 pt-5">
              <Link
                href={pillar.ctaHref}
                className="inline-flex w-full items-center justify-between rounded-xl bg-[#F8FAF8] px-4 py-3 text-sm font-semibold text-[#1B571E] ring-1 ring-[#1B571E]/15 transition-all duration-200 hover:bg-[#1B571E] hover:text-white hover:ring-[#1B571E] sm:w-auto sm:justify-center sm:gap-2.5 sm:px-5"
              >
                <span>{pillar.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
