import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarCheck2,
  Clock,
  Quote,
  User,
} from "lucide-react";
import { MOCK_ARTICLES } from "@/data/mockData";

export function generateStaticParams() {
  return MOCK_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = MOCK_ARTICLES.find((item) => item.slug === slug);
  if (!article) {
    return { title: "Artikel Tidak Ditemukan" };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

async function ArtikelDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = MOCK_ARTICLES.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = MOCK_ARTICLES.filter(
    (item) => item.slug !== article.slug
  ).slice(0, 2);

  return (
    <div className="bg-[#F8FAF8] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/artikel"
            className="inline-flex items-center gap-2 rounded-full border border-[#E2E8E2] bg-white px-4 py-2 text-xs font-semibold text-[#1A221B] transition-colors hover:border-[#1B571E]/40 hover:text-[#1B571E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Daftar Artikel
          </Link>
        </div>

        <article className="rounded-3xl border border-[#E2E8E2] bg-white p-7 shadow-xs sm:p-12">
          {/* Header */}
          <header className="space-y-4 border-b border-[#E2E8E2] pb-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#E4EFE4] px-3 py-1 text-xs font-semibold text-[#1B571E]">
                {article.category}
              </span>
              <span className="rounded-full bg-[#F0F4F0] px-3 py-1 text-xs font-medium text-[#535E55]">
                Untuk {article.audienceTag}
              </span>
            </div>

            <h1 className="text-2xl leading-tight font-bold tracking-tight text-[#1A221B] sm:text-4xl">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#535E55]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1A221B]">
                <User className="h-4 w-4 text-[#1B571E]" />
                {article.author} ({article.authorRole})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#1B571E]" />
                {article.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#1B571E]" />
                {article.readTime}
              </span>
            </div>
          </header>

          {/* Body Content */}
          <div className="mt-8 space-y-8">
            <p className="text-base font-medium leading-relaxed text-[#1A221B] sm:text-lg">
              {article.lead}
            </p>

            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3.5">
                <h2 className="text-xl font-bold tracking-tight text-[#1A221B] sm:text-2xl">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-base leading-[1.8] text-[#535E55]"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}

            {/* Highlight Insight */}
            <div className="rounded-2xl border border-[#1B571E]/25 bg-[#E4EFE4]/60 p-6">
              <div className="flex items-start gap-3">
                <Quote className="mt-0.5 h-5 w-5 shrink-0 text-[#1B571E]" />
                <p className="text-sm font-semibold leading-relaxed text-[#1A221B] sm:text-base">
                  {article.keyInsight}
                </p>
              </div>
            </div>
          </div>

          {/* Footer CTA inside Article */}
          <footer className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E2E8E2] pt-8 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="text-sm font-bold text-[#1A221B]">
                Ingin berdiskusi lebih lanjut bersama Growth Partner?
              </p>
              <p className="text-xs text-[#535E55]">
                Layanan konsultasi harian non-klinis Guico terbuka setiap hari.
              </p>
            </div>
            <Link
              href="/konsultasi"
              className="inline-flex items-center gap-2 rounded-full bg-[#1B571E] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#134115]"
            >
              <CalendarCheck2 className="h-4 w-4" />
              Booking Konsultasi
            </Link>
          </footer>
        </article>

        {/* Related Articles & Back Link */}
        <div className="mt-12 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#1A221B]">
              Bacaan Edukasi Lainnya
            </h2>
            <Link
              href="/artikel"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B571E] hover:text-[#134115]"
            >
              Semua Artikel
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/artikel/${rel.slug}`}
                className="group rounded-2xl border border-[#E2E8E2] bg-white p-6 shadow-xs transition-all hover:border-[#1B571E]/40"
              >
                <span className="rounded-full bg-[#E4EFE4] px-2.5 py-0.5 text-xs font-semibold text-[#1B571E]">
                  {rel.category}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#1A221B] group-hover:text-[#1B571E]">
                  {rel.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#535E55]">
                  {rel.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ArtikelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="bg-[#F8FAF8] py-16">
          <div className="mx-auto max-w-4xl px-4 text-sm text-[#535E55] sm:px-6 lg:px-8">
            Memuat artikel...
          </div>
        </div>
      }
    >
      <ArtikelDetailContent params={params} />
    </Suspense>
  );
}
