import { NextResponse } from "next/server";
import { adminUpdateRecordSchema } from "@/lib/validations";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getAllDemoData, updateDemoRecord } from "@/lib/data/demo-store";

async function verifySupabaseAdmin() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { supabase: null, error: "Supabase not configured", status: 500 };

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { supabase: null, error: "Autentikasi admin diperlukan.", status: 401 };
  }

  const { data: profile, error: profileError } = await supabase
    .from("admin_profiles")
    .select("id, full_name, role")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || !profile) {
    return {
      supabase: null,
      error: "Akun Anda belum terdaftar sebagai admin atau fasilitator GUICO.",
      status: 403,
    };
  }

  return { supabase, user, profile, error: null, status: 200 };
}

export async function GET() {
  try {
    if (!isSupabaseConfigured()) {
      const demo = await getAllDemoData();
      return NextResponse.json({
        storageMode: "local_demo",
        adminProfile: {
          full_name: "Mode Preview Lokal",
          role: "super_admin",
        },
        ...demo,
      });
    }

    const auth = await verifySupabaseAdmin();
    if (!auth.supabase) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const [registrationsRes, consultationsRes, invitationsRes] =
      await Promise.all([
        auth.supabase
          .from("program_registrations")
          .select("*")
          .order("created_at", { ascending: false }),
        auth.supabase
          .from("growth_consultations")
          .select("*")
          .order("created_at", { ascending: false }),
        auth.supabase
          .from("sharing_invitations")
          .select("*")
          .order("created_at", { ascending: false }),
      ]);

    if (
      registrationsRes.error ||
      consultationsRes.error ||
      invitationsRes.error
    ) {
      return NextResponse.json(
        { error: "Gagal memuat data dari Supabase." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      storageMode: "supabase",
      adminProfile: auth.profile,
      program_registrations: registrationsRes.data ?? [],
      growth_consultations: consultationsRes.data ?? [],
      sharing_invitations: invitationsRes.data ?? [],
    });
  } catch (err) {
    console.error("GET /api/admin/records error:", err);
    return NextResponse.json(
      { error: "Gagal memuat data dashboard admin." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const parsed = adminUpdateRecordSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Payload tidak valid." },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      const ok = await updateDemoRecord(parsed.data);
      if (!ok) {
        return NextResponse.json(
          { error: "Data tidak ditemukan di penyimpanan lokal." },
          { status: 404 }
        );
      }
      return NextResponse.json({ ok: true, storageMode: "local_demo" });
    }

    const auth = await verifySupabaseAdmin();
    if (!auth.supabase) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const updateFields: Record<string, unknown> = {
      status: parsed.data.status,
    };

    if (parsed.data.admin_notes !== undefined) {
      updateFields.admin_notes = parsed.data.admin_notes;
    }

    if (parsed.data.table === "growth_consultations") {
      if (parsed.data.referral_flag !== undefined) {
        updateFields.referral_flag = parsed.data.referral_flag;
      }
      if (parsed.data.referral_status !== undefined) {
        updateFields.referral_status = parsed.data.referral_status;
      }
      if (parsed.data.referral_partner_name !== undefined) {
        updateFields.referral_partner_name =
          parsed.data.referral_partner_name || null;
      }
      if (parsed.data.assigned_facilitator !== undefined) {
        updateFields.assigned_facilitator =
          parsed.data.assigned_facilitator || null;
      }
    }

    const { error } = await auth.supabase
      .from(parsed.data.table)
      .update(updateFields)
      .eq("id", parsed.data.id);

    if (error) {
      console.error("Supabase admin update error:", error);
      return NextResponse.json(
        { error: "Gagal memperbarui data di Supabase." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, storageMode: "supabase" });
  } catch (err) {
    console.error("PATCH /api/admin/records error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat menyimpan perubahan." },
      { status: 500 }
    );
  }
}
