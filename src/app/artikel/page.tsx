import type { Metadata } from "next";
import { ArticleGridClient } from "@/components/ArticleGridClient";

export const metadata: Metadata = {
  title: "Artikel Edukasi",
  description:
    "Kumpulan artikel edukasi kesehatan mental preventif, pengembangan diri, ekspresi kreatif, dan komunikasi keluarga dari Guico.",
};

export default function ArtikelListPage() {
  return (
    <div className="bg-[#F8FAF8] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="inline-block rounded-full bg-[#E4EFE4] px-3.5 py-1 text-xs font-semibold text-[#1B571E]">
            Ruang Baca &amp; Literasi Guico
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#1A221B] sm:text-5xl">
            Artikel Kesehatan Mental Preventif dan Pengembangan Diri
          </h1>
          <p className="text-base leading-relaxed text-[#535E55]">
            Bacaan ringan dan reflektif yang disusun oleh tim Growth Partner dan
            Creative Arts Facilitator untuk Remaja, Orang Tua, serta
            Pendidik/Guru.
          </p>
        </div>

        <ArticleGridClient />
      </div>
    </div>
  );
}
