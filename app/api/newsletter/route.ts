import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validation";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Neplatné tělo požadavku" }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Neplatná data" }, { status: 400 });
  }

  if (!hasSupabaseEnv()) {
    console.warn("[newsletter] Supabase není nakonfigurovaný — přihlášení nebylo uloženo.", {
      email: parsed.data.email,
    });
    return NextResponse.json({ ok: true, demo: true });
  }

  const supabase = createServiceRoleClient();
  if (!supabase) {
    return NextResponse.json({ error: "Server není správně nakonfigurovaný" }, { status: 500 });
  }

  const { error } = await supabase
    .from("newsletter_signups")
    .insert({ email: parsed.data.email, zajem: parsed.data.zajem ?? null });

  if (error) {
    return NextResponse.json({ error: "Přihlášení se nepodařilo uložit" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
