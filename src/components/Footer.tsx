import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND_INFO } from "@/lib/data/guico-content";

export function Footer() {
  return (
    <footer className="border-t border-[#E2E8E2] bg-[#1A221B] text-[#F8FAF8]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 lg:px-8">
        {/* Brand Column */}
        <div className="space-y-4 md:col-span-5">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#1B571E]">
              <Image
                src="/images/guico-logo-mark.jpg"
                alt="Logo Guico"
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
            <div>
              <span className="block text-xl font-bold tracking-tight text-white">
                {BRAND_INFO.masterBrand}
              </span>
              <span className="block text-xs font-medium text-[#CFE3CF]">
                {BRAND_INFO.tagline}
              </span>
            </div>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#C9D3CA]">
            {BRAND_INFO.aboutShort}
          </p>

          <div className="pt-1">
            <Link
              href="/konsultasi"
              className="inline-flex items-center gap-2 rounded-full bg-[#1B571E] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#134115]"
            >
              Booking Konsultasi
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Navigation */}
        <div className="space-y-3 md:col-span-2">
          <h3 className="text-sm font-semibold text-white">Navigasi Utama</h3>
          <ul className="space-y-2.5 text-sm text-[#C9D3CA]">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Beranda
              </Link>
            </li>
            <li>
              <Link
                href="/tentang-kami"
                className="transition-colors hover:text-white"
              >
                Tentang Kami
              </Link>
            </li>
            <li>
              <Link href="/event" className="transition-colors hover:text-white">
                Event
              </Link>
            </li>
            <li>
              <Link
                href="/artikel"
                className="transition-colors hover:text-white"
              >
                Artikel
              </Link>
            </li>
          </ul>
        </div>

        {/* 4 Pillars & Services (No Numbers per Rev #13) */}
        <div className="space-y-3 md:col-span-3">
          <h3 className="text-sm font-semibold text-white">
            Program &amp; Pilar Layanan
          </h3>
          <ul className="space-y-2.5 text-sm text-[#C9D3CA]">
            <li>
              <Link
                href="/#program-layanan"
                className="transition-colors hover:text-white"
              >
                Growth Session
              </Link>
            </li>
            <li>
              <Link href="/event" className="transition-colors hover:text-white">
                Webinar (Event)
              </Link>
            </li>
            <li>
              <Link
                href="/#program-layanan"
                className="transition-colors hover:text-white"
              >
                Premium Member
              </Link>
            </li>
            <li>
              <Link
                href="/#empat-pilar"
                className="transition-colors hover:text-white"
              >
                Creative Program
              </Link>
            </li>
            <li>
              <Link
                href="/#empat-pilar"
                className="transition-colors hover:text-white"
              >
                Development Program
              </Link>
            </li>
          </ul>
        </div>

        {/* Institutional Governance Links to /tentang-kami */}
        <div className="space-y-3 md:col-span-2">
          <h3 className="text-sm font-semibold text-white">Tata Kelola</h3>
          <ul className="space-y-2.5 text-sm text-[#C9D3CA]">
            <li>
              <Link
                href="/tentang-kami#etika-dan-rujukan"
                className="transition-colors hover:text-white"
              >
                Etika dan Rujukan
              </Link>
            </li>
            <li>
              <Link
                href="/tentang-kami#batas-profesi"
                className="transition-colors hover:text-white"
              >
                Batas Profesi
              </Link>
            </li>
            <li>
              <Link
                href="/tentang-kami#standar-komunikasi"
                className="transition-colors hover:text-white"
              >
                Standar Komunikasi
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-[#9AA89C] sm:flex-row sm:px-6 lg:px-8">
          <p>
            © 2026 GUICO Learning and Development Center. Seluruh hak cipta
            dilindungi.
          </p>
          <p>Layanan Edukasi &amp; Pendampingan Non-Klinis</p>
        </div>
      </div>
    </footer>
  );
}
