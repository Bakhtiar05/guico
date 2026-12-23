import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FOUR_PILLARS } from "@/data/mockData";

const CARD_SURFACE_CLASSES: Record<string, string> = {
  "creative-program": "bg-[#FCEBF4] border-[#DB2777]/15 hover:border-[#DB2777]/35",
  "development-program": "bg-[#FADCEB] border-[#DB2777]/15 hover:border-[#DB2777]/35",
  "growth-session-pillar": "bg-[#FDF2F8] border-[#DB2777]/15 hover:border-[#DB2777]/35",
  "sharing-session": "bg-[#FCE7F3] border-[#DB2777]/15 hover:border-[#DB2777]/35",
};

/**
 * Komponen 4 Program Utama Guico — Tanpa nomor urut dan tanpa daftar poin
 */
export function ProgramShowcase() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {FOUR_PILLARS.map((pillar) => (
        <article
          key={pillar.id}
          className={`flex flex-col justify-between rounded-2xl border p-7 shadow-xs transition-all hover:shadow-sm ${
            CARD_SURFACE_CLASSES[pillar.id] ??
            "bg-[#FCEBF4] border-[#DB2777]/15 hover:border-[#DB2777]/35"
          }`}
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold tracking-tight text-[#1A221B]">
                {pillar.title}
              </h3>
              <p className="text-sm font-medium text-[#DB2777]">
                {pillar.tagline}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-[#E2E8E2] pt-4">
            <Link
              href={pillar.ctaHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#DB2777] transition-colors hover:text-[#BE185D]"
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
