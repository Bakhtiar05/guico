"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, User } from "lucide-react";
import {
  MOCK_ARTICLES,
  PARTICIPANT_CATEGORIES,
  type ParticipantCategory,
} from "@/data/mockData";

export function ArticleGridClient() {
  const [selectedAudience, setSelectedAudience] = useState<
    "ALL" | ParticipantCategory
  >("ALL");

  const filteredArticles =
    selectedAudience === "ALL"
      ? MOCK_ARTICLES
      : MOCK_ARTICLES.filter((a) => a.audienceTag === selectedAudience);

  return (
    <div className="space-y-8">
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedAudience("ALL")}
          className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
            selectedAudience === "ALL"
              ? "border-[#1B571E] bg-[#1B571E] text-white"
              : "border-[#E2E8E2] bg-white text-[#535E55] hover:border-[#1B571E]/40 hover:text-[#1A221B]"
          }`}
        >
          Semua Topik ({MOCK_ARTICLES.length})
        </button>
        {PARTICIPANT_CATEGORIES.map((audience) => {
          const active = selectedAudience === audience;
          return (
            <button
              key={audience}
              type="button"
              onClick={() => setSelectedAudience(audience)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "border-[#1B571E] bg-[#1B571E] text-white"
                  : "border-[#E2E8E2] bg-white text-[#535E55] hover:border-[#1B571E]/40 hover:text-[#1A221B]"
              }`}
            >
              Untuk {audience}
            </button>
          );
        })}
      </div>

      {/* Responsive Article Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredArticles.map((article) => (
          <Link
            key={article.slug}
            href={`/artikel/${article.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-[#E2E8E2] bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#1B571E]/45 hover:shadow-md"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#E4EFE4] px-3 py-1 text-xs font-semibold text-[#1B571E]">
                  {article.category}
                </span>
                <span className="rounded-full bg-[#F0F4F0] px-2.5 py-0.5 text-[11px] font-medium text-[#535E55]">
                  {article.audienceTag}
                </span>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-bold leading-snug text-[#1A221B] transition-colors group-hover:text-[#1B571E]">
                  {article.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#535E55]">
                  {article.excerpt}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-[#E2E8E2] pt-4 text-xs text-[#535E55]">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#1A221B]">
                  <User className="h-3.5 w-3.5 text-[#1B571E]" />
                  {article.author}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#1B571E]" />
                  {article.readTime}
                </span>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <span>{article.publishedAt}</span>
                <span className="inline-flex items-center gap-1 font-bold text-[#1B571E] transition-transform group-hover:translate-x-0.5">
                  <BookOpen className="h-3.5 w-3.5" />
                  Baca Selengkapnya
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
