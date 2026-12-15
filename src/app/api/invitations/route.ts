import { NextResponse } from "next/server";
import { sharingInvitationSchema } from "@/lib/validations";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { addDemoSharingInvitation } from "@/lib/data/demo-store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = sharingInvitationSchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Data undangan tidak valid.";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const payload = {
      organization_name: parsed.data.organization_name.trim(),
      organization_type: parsed.data.organization_type,
      contact_person: parsed.data.contact_person.trim(),
      contact_role: parsed.data.contact_role?.trim() || null,
      email: parsed.data.email.trim().toLowerCase(),
      whatsapp: parsed.data.whatsapp.trim(),
      event_title: parsed.data.event_title.trim(),
      session_format: parsed.data.session_format,
      theme_focus: parsed.data.theme_focus,
      estimated_participants: parsed.data.estimated_participants,
      proposed_date: parsed.data.proposed_date?.trim() || null,
      location_or_mode: parsed.data.location_or_mode?.trim() || null,
      event_brief: parsed.data.event_brief.trim(),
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
        .from("sharing_invitations")
        .insert({ id, ...payload });

      if (error) {
        console.error("Supabase sharing invitation insert error:", error);
        return NextResponse.json(
          { error: "Gagal menyimpan undangan ke database Supabase." },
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

    const created = await addDemoSharingInvitation(payload);
    return NextResponse.json(
      { data: { id: created.id, created_at: created.created_at }, storageMode: "local_demo" },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/invitations error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses permintaan." },
      { status: 500 }
    );
  }
}
