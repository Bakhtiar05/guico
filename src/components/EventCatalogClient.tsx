"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Users, Video, RotateCcw } from "lucide-react";
import {
  ACTIVITY_CATEGORIES,
  MOCK_EVENTS,
  PARTICIPANT_CATEGORIES,
  type ActivityCategory,
  type ParticipantCategory,
} from "@/data/mockData";

export function EventCatalogClient() {
  const [selectedActivity, setSelectedActivity] = useState<
    "ALL" | ActivityCategory
  >("ALL");
  const [selectedParticipant, setSelectedParticipant] = useState<
    "ALL" | ParticipantCategory
  >("ALL");

  const filteredEvents = MOCK_EVENTS.filter((item) => {
    const matchActivity =
      selectedActivity === "ALL" || item.activityCategory === selectedActivity;
    const matchParticipant =
      selectedParticipant === "ALL" ||
      item.participantCategories.includes(selectedParticipant);
    return matchActivity && matchParticipant;
  });

  const hasActiveFilter =
    selectedActivity !== "ALL" || selectedParticipant !== "ALL";

  return (
    <div className="space-y-8">
      {/* Filter Controls Card */}
      <div className="rounded-2xl border border-[#E2E8E2] bg-white p-6 shadow-xs">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Kategori Kegiatan Filter [Rev #25] */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold tracking-wider text-[#535E55] uppercase">
              Filter Kategori Kegiatan
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedActivity("ALL")}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  selectedActivity === "ALL"
                    ? "border-[#DB2777] bg-[#DB2777] text-white"
                    : "border-[#E2E8E2] bg-[#F8FAF8] text-[#535E55] hover:border-[#DB2777]/40 hover:text-[#1A221B]"
                }`}
              >
                Semua Kegiatan
              </button>
              {ACTIVITY_CATEGORIES.map((cat) => {
                const active = selectedActivity === cat.code;
                return (
                  <button
                    key={cat.code}
                    type="button"
                    onClick={() => setSelectedActivity(cat.code)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[#DB2777] bg-[#DB2777] text-white"
                        : "border-[#E2E8E2] bg-[#F8FAF8] text-[#535E55] hover:border-[#DB2777]/40 hover:text-[#1A221B]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kategori Peserta Filter [Rev #27] */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold tracking-wider text-[#535E55] uppercase">
              Filter Kategori Peserta
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedParticipant("ALL")}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  selectedParticipant === "ALL"
                    ? "border-[#DB2777] bg-[#DB2777] text-white"
                    : "border-[#E2E8E2] bg-[#F8FAF8] text-[#535E55] hover:border-[#DB2777]/40 hover:text-[#1A221B]"
                }`}
              >
                Semua Peserta
              </button>
              {PARTICIPANT_CATEGORIES.map((participant) => {
                const active = selectedParticipant === participant;
                return (
                  <button
                    key={participant}
                    type="button"
                    onClick={() => setSelectedParticipant(participant)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[#DB2777] bg-[#DB2777] text-white"
                        : "border-[#E2E8E2] bg-[#F8FAF8] text-[#535E55] hover:border-[#DB2777]/40 hover:text-[#1A221B]"
                    }`}
                  >
                    {participant}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {hasActiveFilter ? (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8E2] pt-4 text-xs text-[#535E55]">
            <span>
              Menampilkan <strong>{filteredEvents.length}</strong> dari{" "}
              {MOCK_EVENTS.length} program dan event
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedActivity("ALL");
                setSelectedParticipant("ALL");
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-[#DB2777] hover:text-[#BE185D]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filter
            </button>
          </div>
        ) : null}
      </div>

      {/* Event Cards Grid */}
      {filteredEvents.length === 0 ? (
        <div className="rounded-2xl border border-[#E2E8E2] bg-white p-10 text-center">
          <p className="text-base font-semibold text-[#1A221B]">
            Belum ada jadwal event untuk kombinasi filter ini.
          </p>
          <p className="mt-1 text-sm text-[#535E55]">
            Silakan pilih kategori kegiatan atau kategori peserta lainnya.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedActivity("ALL");
              setSelectedParticipant("ALL");
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#DB2777] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#BE185D]"
          >
            Tampilkan Semua Event
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((ev) => (
            <Link
              key={ev.slug}
              href={`/event/${ev.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#E2E8E2] bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#DB2777]/45 hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-[#FCE7F3] px-3 py-1 text-xs font-bold text-[#DB2777]">
                      {ev.activityCategory}
                    </span>
                    <span className="rounded-full bg-[#F0F4F0] px-3 py-1 text-xs font-semibold text-[#1A221B]">
                      {ev.programType}
                    </span>
                    {ev.isClosed ? (
                      <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
                        Ditutup
                      </span>
                    ) : null}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#DB2777]">
                    <Video className="h-3.5 w-3.5" />
                    {ev.format}
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-lg font-bold leading-snug text-[#1A221B] transition-colors group-hover:text-[#DB2777]">
                    {ev.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#535E55]">
                    {ev.summary}
                  </p>
                </div>

                {/* Participant Badges [Rev #27] */}
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#535E55]">
                    <Users className="h-3.5 w-3.5 text-[#DB2777]" />
                    Kategori Peserta:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {ev.participantCategories.map((participant) => (
                      <span
                        key={participant}
                        className="rounded-full bg-[#FCE7F3] px-2.5 py-0.5 text-xs font-semibold text-[#DB2777]"
                      >
                        {participant}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-[#E2E8E2] pt-4">
                <div className="space-y-1 text-xs text-[#535E55]">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-[#DB2777]" />
                    <span>{ev.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-[#DB2777]" />
                    <span>{ev.time}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-medium text-[#535E55]">
                    {ev.priceLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#DB2777] group-hover:translate-x-0.5 transition-transform">
                    Detail &amp; Daftar
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
