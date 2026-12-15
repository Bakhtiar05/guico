import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FOUR_PILLARS } from "@/data/mockData";

/**
 * Komponen 4 Program Utama Guico — Tanpa nomor urut dan tanpa daftar poin
 */
export function ProgramShowcase() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {FOUR_PILLARS.map((pillar) => (
        <article
          key={pillar.id}
          className="flex flex-col justify-between rounded-2xl border border-[#E2E8E2] bg-white p-7 shadow-xs transition-all hover:border-[#1B571E]/35 hover:shadow-sm"
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold tracking-tight text-[#1A221B]">
                {pillar.title}
              </h3>
              <p className="text-sm font-medium text-[#1B571E]">
                {pillar.tagline}
              </p>
              <p className="text-sm leading-relaxed text-[#535E55]">
                {pillar.description}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-[#E2E8E2] pt-4">
            <Link
              href={pillar.ctaHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B571E] transition-colors hover:text-[#134115]"
            >
              {pillar.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
