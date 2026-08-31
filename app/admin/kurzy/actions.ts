"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function ulozitKurz(formData: FormData) {
  const supabase = await createClient();
  if (!supabase) throw new Error("Supabase není nakonfigurovaný");

  const id = String(formData.get("id") ?? "");
  const record = {
    slug: String(formData.get("slug")),
    nazev: String(formData.get("nazev")),
    typ: String(formData.get("typ")),
    typ_label: String(formData.get("typLabel")),
    popis_kratky: String(formData.get("popisKratky")),
    popis_dlouhy: String(formData.get("popisDlouhy")),
    termin: String(formData.get("termin")),
    termin_text: String(formData.get("terminText")),
    delka: String(formData.get("delka")),
    misto: String(formData.get("misto")),
    cena: Number(formData.get("cena")),
    kapacita: Number(formData.get("kapacita")),
    obsazeno: Number(formData.get("obsazeno")),
  };

  if (id) {
    await supabase.from("kurzy").update(record).eq("id", id);
  } else {
    await supabase.from("kurzy").insert(record);
  }

  redirect("/admin");
}

export async function smazatKurz(formData: FormData) {
  const supabase = await createClient();
  if (!supabase) throw new Error("Supabase není nakonfigurovaný");

  const id = String(formData.get("id"));
  await supabase.from("kurzy").delete().eq("id", id);

  redirect("/admin");
}
