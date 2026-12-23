import type { Metadata } from "next";
import { EventCatalogClient } from "@/components/EventCatalogClient";

export const metadata: Metadata = {
  title: "Event & Webinar",
  description:
    "Jadwal Webinar (Event) Guico dalam kategori PMB, MPLS, dan AKSEN untuk Remaja, Orang Tua, serta Pendidik/Guru.",
};

export default function EventListPage() {
  return (
    <div className="bg-[#F8FAF8] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="inline-block rounded-full bg-[#FCE7F3] px-3.5 py-1 text-xs font-semibold text-[#DB2777]">
            Agenda Edukasi &amp; Pengembangan Diri
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#1A221B] sm:text-5xl">
            Daftar Program dan Event Guico
          </h1>
          <p className="text-base leading-relaxed text-[#535E55]">
            Temukan jadwal Webinar (Event) untuk Creative Program maupun
            Development Program. Filter berdasarkan kategori kegiatan PMB, MPLS,
            dan AKSEN atau kategori peserta, lalu klik kartu event untuk mengisi
            formulir pendaftaran.
          </p>
        </div>

        <EventCatalogClient />
      </div>
    </div>
  );
}
