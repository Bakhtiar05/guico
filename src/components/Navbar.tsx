"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { Menu, X, CalendarCheck2 } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/#program-layanan", label: "Program & Layanan" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/event", label: "Event" },
  { href: "/artikel", label: "Artikel" },
] as const;

function BrandLogo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="group flex items-center gap-3 focus:outline-none"
    >
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-[#1B571E]/15 bg-[#1B571E] shadow-xs transition-transform duration-200 group-hover:scale-[1.03]">
        <Image
          src="/images/guico-logo-mark.jpg"
          alt="Logo Guico Learning and Development Center"
          fill
          sizes="40px"
          className="object-cover"
          priority
        />
      </div>
      <div className="leading-tight">
        <span className="block text-lg font-bold tracking-tight text-[#1A221B]">
          GUICO
        </span>
        <span className="block text-[11px] font-medium tracking-wide text-[#535E55]">
          Learning &amp; Development Center
        </span>
      </div>
    </Link>
  );
}

function NavbarInteractive() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8E2] bg-[#F8FAF8]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <BrandLogo onClick={() => setMobileOpen(false)} />

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-1.5 md:flex"
          aria-label="Navigasi utama"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#E4EFE4] font-semibold text-[#1B571E]"
                    : "text-[#535E55] hover:bg-[#F0F4F0] hover:text-[#1A221B]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/konsultasi"
            className="inline-flex items-center gap-2 rounded-full bg-[#1B571E] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#134115]"
          >
            <CalendarCheck2 className="h-4 w-4" />
            Booking Konsultasi
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-[#E2E8E2] bg-white p-2 text-[#1A221B] transition-colors hover:bg-[#F0F4F0] md:hidden"
          aria-label="Buka menu navigasi"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-t border-[#E2E8E2] bg-white px-4 pt-3 pb-5 shadow-sm md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Navigasi seluler">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#E4EFE4] font-semibold text-[#1B571E]"
                      : "text-[#535E55] hover:bg-[#F0F4F0] hover:text-[#1A221B]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 border-t border-[#E2E8E2] pt-3">
              <Link
                href="/konsultasi"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B571E] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#134115]"
              >
                <CalendarCheck2 className="h-4 w-4" />
                Booking Konsultasi
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function NavbarFallback() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8E2] bg-[#F8FAF8]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <BrandLogo />
        <nav className="hidden items-center gap-1.5 md:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-[#535E55] hover:bg-[#F0F4F0] hover:text-[#1A221B]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/konsultasi"
            className="inline-flex items-center gap-2 rounded-full bg-[#1B571E] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#134115]"
          >
            <CalendarCheck2 className="h-4 w-4" />
            Booking Konsultasi
          </Link>
        </div>
      </div>
    </header>
  );
}

export function Navbar() {
  return (
    <Suspense fallback={<NavbarFallback />}>
      <NavbarInteractive />
    </Suspense>
  );
}
