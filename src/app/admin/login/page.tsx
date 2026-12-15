"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, Loader2, AlertCircle, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const supabase = createClient();
  const isLiveSupabase = Boolean(supabase);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (!supabase) {
      router.push("/admin");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMsg("Email atau kata sandi tidak valid. Pastikan akun Anda terdaftar di Supabase Auth.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setErrorMsg("Terjadi kesalahan saat menghubungi Supabase Auth.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <div className="rounded-3xl border border-border-warm bg-paper p-7 shadow-sm sm:p-8 space-y-6">
        <div className="space-y-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-soft text-sage-dark">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="font-editorial text-3xl font-semibold text-ink">
            Portal Admin &amp; Fasilitator
          </h1>
          <p className="text-xs leading-relaxed text-ink-muted">
            Khusus tim Growth Partner &amp; Creative Arts Facilitator GUICO
            Learning and Development Center.
          </p>
        </div>

        {!isLiveSupabase ? (
          <div className="space-y-4 rounded-2xl border border-ochre/40 bg-ochre-soft/65 p-4 text-xs leading-relaxed text-ink">
            <p className="font-semibold text-[#8C5F1C]">
              Mode Preview Lokal Aktif (Supabase Belum Dihubungkan)
            </p>
            <p className="text-ink-muted">
              Variabel <code>NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> belum diisi di{" "}
              <code>.env.local</code>. Anda dapat langsung membuka dashboard
              menggunakan data preview lokal, atau hubungkan Supabase untuk
              mengaktifkan autentikasi penuh.
            </p>
            <Link
              href="/admin"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sage px-5 py-2.5 text-sm font-semibold text-white hover:bg-sage-dark"
            >
              Masuk ke Dashboard Preview Lokal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin_email" className="block text-xs font-semibold text-ink">
                Email Fasilitator / Admin
              </label>
              <input
                id="admin_email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@guico.id"
                className="w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-sage focus:bg-paper focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin_password" className="block text-xs font-semibold text-ink">
                Kata Sandi
              </label>
              <input
                id="admin_password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-sage focus:bg-paper focus:outline-none"
              />
            </div>

            {errorMsg && (
              <div className="flex items-start gap-2 rounded-2xl border border-terracotta/40 bg-terracotta-soft px-3.5 py-2.5 text-xs font-medium text-terracotta-dark">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-sage-dark disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Memverifikasi...
                </>
              ) : (
                "Masuk ke Portal Admin"
              )}
            </button>
          </form>
        )}

        <div className="border-t border-border-warm pt-4 text-center">
          <Link href="/" className="text-xs font-medium text-ink-muted hover:text-ink">
            ← Kembali ke Beranda GUICO
          </Link>
        </div>
      </div>
    </div>
  );
}
