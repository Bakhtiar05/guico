import { NextResponse } from "next/server";
import { programRegistrationSchema } from "@/lib/validations";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { addDemoProgramRegistration } from "@/lib/data/demo-store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = programRegistrationSchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Data pendaftaran tidak valid.";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const payload = {
      program_category: parsed.data.program_category,
      service_format: parsed.data.service_format,
      selected_module: parsed.data.selected_module,
      full_name: parsed.data.full_name.trim(),
      email: parsed.data.email.trim().toLowerCase(),
      whatsapp: parsed.data.whatsapp.trim(),
      audience_type: parsed.data.audience_type,
      age_or_grade: parsed.data.age_or_grade?.trim() || null,
      institution_name: parsed.data.institution_name?.trim() || null,
      goals_notes: parsed.data.goals_notes?.trim() || null,
      ethics_consent: true,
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
        .from("program_registrations")
        .insert({ id, ...payload });

      if (error) {
        console.error("Supabase registration insert error:", error);
        return NextResponse.json(
          { error: "Gagal menyimpan pendaftaran ke database Supabase." },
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

    const created = await addDemoProgramRegistration(payload);
    return NextResponse.json(
      { data: { id: created.id, created_at: created.created_at }, storageMode: "local_demo" },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/registrations error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses permintaan." },
      { status: 500 }
    );
  }
}
