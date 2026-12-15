import { NextResponse } from "next/server";
import { growthConsultationSchema } from "@/lib/validations";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { addDemoGrowthConsultation } from "@/lib/data/demo-store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = growthConsultationSchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Data konsultasi tidak valid.";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const payload = {
      full_name: parsed.data.full_name.trim(),
      preferred_name: parsed.data.preferred_name?.trim() || null,
      email: parsed.data.email.trim().toLowerCase(),
      whatsapp: parsed.data.whatsapp.trim(),
      audience_type: parsed.data.audience_type,
      age: parsed.data.age,
      consultation_topic: parsed.data.consultation_topic,
      session_channel: parsed.data.session_channel,
      preferred_date: parsed.data.preferred_date,
      preferred_time_slot: parsed.data.preferred_time_slot,
      story_summary: parsed.data.story_summary.trim(),
      non_clinical_disclaimer_accepted: true,
    };

    if (isSupabaseConfigured()) {
      const supabase = await createServerSupabaseClient();
      if (!supabase) {
        return NextResponse.json(
          { error: "Konfigurasi Supabase belum lengkap." },
          { status: 500 }
        );
      }

      const id = crypto.randomUUID();
      const { error } = await supabase
        .from("growth_consultations")
        .insert({ id, ...payload });

      if (error) {
        console.error("Supabase consultation insert error:", error);
        return NextResponse.json(
          { error: "Gagal menyimpan jadwal konsultasi ke database Supabase." },
          { status: 500 }
        );
      }

      return NextResponse.json(
        {
          data: { id, created_at: new Date().toISOString() },
          storageMode: "supabase",
        },
        { status: 201 }
      );
    }

    const created = await addDemoGrowthConsultation(payload);
    return NextResponse.json(
      { data: { id: created.id, created_at: created.created_at }, storageMode: "local_demo" },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/consultations error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses permintaan." },
      { status: 500 }
    );
  }
}
