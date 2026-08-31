import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";

function toCsvValue(value: unknown): string {
  const str = String(value ?? "");
  if (/[",\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

export async function GET() {
  if (!hasSupabaseEnv()) {
    return NextResponse.json({ error: "Supabase není nakonfigurovaný" }, { status: 500 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = (await supabase?.auth.getUser()) ?? { data: { user: null } };

  if (!user) {
    return NextResponse.json({ error: "Nepřihlášeno" }, { status: 401 });
  }

  const { data: prihlasky } = await supabase!
    .from("prihlasky")
    .select("jmeno, email, telefon, poznamka, vytvoreno, kurzy(nazev)")
    .order("vytvoreno", { ascending: false });

  const hlavicka = ["Jméno", "E-mail", "Telefon", "Kurz", "Poznámka", "Vytvořeno"];
  const radky = (prihlasky ?? []).map((p) => {
    const kurz = (p as { kurzy?: { nazev?: string } }).kurzy;
    return [p.jmeno, p.email, p.telefon, kurz?.nazev ?? "", p.poznamka ?? "", p.vytvoreno]
      .map(toCsvValue)
      .join(",");
  });

  const csv = [hlavicka.join(","), ...radky].join("\n");

  return new NextResponse(`﻿${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="prihlasky.csv"`,
    },
  });
}
