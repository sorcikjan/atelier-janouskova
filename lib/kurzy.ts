import { createClient as createServerSupabase, createStaticClient } from "./supabase/server";
import { hasSupabaseEnv } from "./supabase/env";
import { Kurz } from "./types";
import { getSeedKurzBySlug, seedKurzy } from "./seed-kurzy";

function rowToKurz(row: Record<string, unknown>): Kurz {
  return {
    id: String(row.id),
    slug: String(row.slug),
    nazev: String(row.nazev),
    typ: row.typ as Kurz["typ"],
    typLabel: String(row.typ_label),
    popisKratky: String(row.popis_kratky),
    popisDlouhy: String(row.popis_dlouhy),
    termin: String(row.termin),
    terminText: String(row.termin_text),
    delka: String(row.delka),
    misto: String(row.misto),
    cena: Number(row.cena),
    kapacita: Number(row.kapacita),
    obsazeno: Number(row.obsazeno),
    fotoPopis: String(row.foto_popis ?? ""),
    fotoVystupuPopis: String(row.foto_vystupu_popis ?? ""),
    coDostanes: (row.co_dostanes as string[]) ?? [],
    proKoho: (row.pro_koho as string[]) ?? [],
  };
}

// Bez nastaveného Supabase (lokální náhled designu) padáme zpátky na seed data
// definovaná v design handoffu. Před spuštěním do produkce je nutné mít
// NEXT_PUBLIC_SUPABASE_URL a NEXT_PUBLIC_SUPABASE_ANON_KEY — viz README.
export async function getKurzy(): Promise<Kurz[]> {
  if (!hasSupabaseEnv()) return seedKurzy;

  const supabase = await createServerSupabase();
  if (!supabase) return seedKurzy;

  const { data, error } = await supabase
    .from("kurzy")
    .select("*")
    .order("termin", { ascending: true });

  if (error || !data) return seedKurzy;
  return data.map(rowToKurz);
}

// Pro generateStaticParams — běží při buildu bez HTTP requestu, takže nesmí
// jít přes cookie-based klienta z getKurzy().
export async function getKurzySlugs(): Promise<string[]> {
  if (!hasSupabaseEnv()) return seedKurzy.map((k) => k.slug);

  const supabase = createStaticClient();
  if (!supabase) return seedKurzy.map((k) => k.slug);

  const { data, error } = await supabase.from("kurzy").select("slug");
  if (error || !data) return seedKurzy.map((k) => k.slug);
  return data.map((row) => String(row.slug));
}

export async function getKurzBySlug(slug: string): Promise<Kurz | undefined> {
  if (!hasSupabaseEnv()) return getSeedKurzBySlug(slug);

  const supabase = await createServerSupabase();
  if (!supabase) return getSeedKurzBySlug(slug);

  const { data, error } = await supabase
    .from("kurzy")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) return getSeedKurzBySlug(slug);
  return rowToKurz(data);
}
