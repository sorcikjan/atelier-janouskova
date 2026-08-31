import Link from "next/link";
import { requireAdmin } from "@/lib/admin";

export default async function PrihlaskyPage() {
  const { supabase, configured } = await requireAdmin();

  if (!configured) {
    return (
      <main className="mx-auto max-w-[700px] px-5 py-16">
        <p className="text-[15px] text-text/68">Supabase není nakonfigurovaný.</p>
      </main>
    );
  }

  const { data: prihlasky } = await supabase!
    .from("prihlasky")
    .select("id, jmeno, email, telefon, poznamka, vytvoreno, kurzy(nazev)")
    .order("vytvoreno", { ascending: false });

  return (
    <main className="mx-auto max-w-[900px] px-5 py-10">
      <div className="flex items-center justify-between">
        <h1 className="font-display font-semibold text-[26px]">Přihlášení</h1>
        <Link href="/admin" className="text-[13.5px] text-primary underline underline-offset-4">
          ← Dashboard
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto rounded-[14px] bg-surface">
        <div className="grid grid-cols-[1.4fr_1.4fr_1fr_1.6fr_1fr] gap-2 bg-bg px-4 py-3 text-[12.5px] font-medium text-text/55">
          <span>Jméno</span>
          <span>E-mail</span>
          <span>Telefon</span>
          <span>Kurz</span>
          <span>Datum</span>
        </div>
        {(prihlasky ?? []).map((p) => (
          <div
            key={p.id}
            className="grid grid-cols-[1.4fr_1.4fr_1fr_1.6fr_1fr] gap-2 border-t border-black/[.08] px-4 py-3 text-[14px]"
          >
            <span>{p.jmeno}</span>
            <span className="text-text/68">{p.email}</span>
            <span className="text-text/68">{p.telefon}</span>
            <span className="text-text/68">
              {(p as { kurzy?: { nazev?: string } }).kurzy?.nazev ?? "—"}
            </span>
            <span className="text-text/55">
              {new Date(p.vytvoreno).toLocaleDateString("cs-CZ")}
            </span>
          </div>
        ))}
        {(prihlasky ?? []).length === 0 && (
          <p className="px-4 py-6 text-[14px] text-text/55">Zatím žádné přihlášky.</p>
        )}
      </div>
    </main>
  );
}
