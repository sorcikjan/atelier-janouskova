"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Logo } from "@/components/Logo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [heslo, setHeslo] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const supabase = createClient();
    if (!supabase) {
      setError("Supabase není nakonfigurovaný — viz README repa.");
      return;
    }

    setSubmitting(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password: heslo,
    });
    setSubmitting(false);

    if (signInError) {
      setError("Nesprávný e-mail nebo heslo.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-bg px-5">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-[360px] rounded-2xl bg-surface p-7 shadow-[var(--shadow-card)]"
      >
        <div className="flex justify-center">
          <Logo size={40} />
        </div>
        <h1 className="mt-4 text-center font-display font-semibold text-[28px]">
          Přihlášení do administrace
        </h1>

        <label className="mt-6 block text-[13.5px] text-text/68">
          E-mail
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-black/[.18] bg-bg px-4 py-3 text-[15px]"
          />
        </label>

        <label className="mt-3 block text-[13.5px] text-text/68">
          Heslo
          <input
            type="password"
            required
            value={heslo}
            onChange={(e) => setHeslo(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-black/[.18] bg-bg px-4 py-3 text-[15px]"
          />
        </label>

        {error && <p className="mt-3 text-[13px] text-danger">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="mt-5 w-full rounded-full bg-primary py-3.5 text-[14.5px] font-medium text-bg disabled:opacity-60"
        >
          {submitting ? "Přihlašuji…" : "Přihlásit se"}
        </button>
      </form>
    </main>
  );
}
