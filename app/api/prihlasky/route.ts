import { NextResponse } from "next/server";
import { prihlaskaSchema } from "@/lib/validation";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { getSeedKurzBySlug, seedKurzy } from "@/lib/seed-kurzy";
import { jeObsazeny } from "@/lib/types";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Neplatné tělo požadavku" }, { status: 400 });
  }

  const parsed = prihlaskaSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Neplatná data", detaily: parsed.error.issues },
      { status: 400 }
    );
  }

  const input = parsed.data;

  if (!hasSupabaseEnv()) {
    // Bez napojeného Supabase (lokální náhled) nic nepersistujeme — jen ověříme
    // kapacitu proti seed datům, ať formulář reaguje realisticky.
    const kurz = seedKurzy.find((k) => k.id === input.kurzId) ?? getSeedKurzBySlug(input.kurzId);
    if (kurz && jeObsazeny(kurz)) {
      return NextResponse.json({ error: "Kurz je obsazený" }, { status: 409 });
    }
    console.warn(
      "[prihlasky] Supabase není nakonfigurovaný — přihláška se pouze validovala, nebyla uložena.",
      { kurzId: input.kurzId, email: input.email }
    );
    return NextResponse.json({ ok: true, demo: true });
  }

  const supabase = createServiceRoleClient();
  if (!supabase) {
    return NextResponse.json({ error: "Server není správně nakonfigurovaný" }, { status: 500 });
  }

  const { data, error } = await supabase.rpc("vytvorit_prihlasku", {
    p_kurz_id: input.kurzId,
    p_jmeno: input.jmeno,
    p_email: input.email,
    p_telefon: input.telefon,
    p_poznamka: input.poznamka ?? null,
  });

  if (error) {
    if (error.message?.includes("KURZ_OBSAZEN")) {
      return NextResponse.json({ error: "Kurz je obsazený" }, { status: 409 });
    }
    return NextResponse.json({ error: "Přihlášku se nepodařilo uložit" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, id: data });
}
