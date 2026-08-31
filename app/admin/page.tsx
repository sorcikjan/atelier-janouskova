import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { jeObsazeny, volnaMista, type Kurz } from "@/lib/types";
import { seedKurzy } from "@/lib/seed-kurzy";
import { SignOutButton } from "./SignOutButton";

export default async function AdminDashboardPage() {
  const { supabase, user, configured } = await requireAdmin();

  if (!configured) {
    return (
      <main className="mx-auto max-w-[600px] px-5 py-16">
        <h1 className="font-display font-semibold text-[28px]">Administrace</h1>
        <p className="mt-3 text-[15px] text-text/68">
          Supabase zatím není nakonfigurovaný (chybí env proměnné). Admin
          dashboard bez něj nemůže fungovat — nastavte{" "}
          <code>NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> a{" "}
          <code>SUPABASE_SERVICE_ROLE_KEY</code> dle README repa.
        </p>
      </main>
    );
  }

  const [kurzyRes, prihlaskyRes, newsletterRes] = await Promise.all([
    supabase!.from("kurzy").select("*").order("termin", { ascending: true }),
    supabase!.from("prihlasky").select("id", { count: "exact", head: true }),
    supabase!.from("newsletter_signups").select("id", { count: "exact", head: true }),
  ]);

  const kurzy: Kurz[] = kurzyRes.data
    ? kurzyRes.data.map((row) => ({
        id: String(row.id),
        slug: String(row.slug),
        nazev: String(row.nazev),
        typ: row.typ,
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
        coDostanes: row.co_dostanes ?? [],
        proKoho: row.pro_koho ?? [],
      }))
    : seedKurzy;

  const aktivniKurzy = kurzy.filter((k) => !jeObsazeny(k)).length;
  const celkemPrihlasek = prihlaskyRes.count ?? 0;
  const newsletterOdberatelu = newsletterRes.count ?? 0;

  return (
    <main className="mx-auto max-w-[900px] px-5 py-10">
      <div className="flex items-center justify-between rounded-[14px] bg-surface p-5">
        <div>
          <h1 className="font-display font-semibold text-[24px]">Administrace</h1>
          <p className="text-[13px] text-text/55">{user?.email}</p>
        </div>
        <SignOutButton />
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <Metrika popisek="Aktivní kurzy" hodnota={aktivniKurzy} />
        <Metrika popisek="Přihlášení" hodnota={celkemPrihlasek} />
        <Metrika popisek="Newsletter" hodnota={newsletterOdberatelu} />
      </div>

      <div className="mt-6 overflow-x-auto rounded-[14px] bg-surface">
        <div className="grid grid-cols-[1.7fr_.7fr_.6fr_.8fr] gap-2 bg-bg px-4 py-3 text-[12.5px] font-medium text-text/55">
          <span>Kurz</span>
          <span>Termín</span>
          <span>Míst</span>
          <span>Stav</span>
        </div>
        {kurzy.map((kurz) => (
          <div
            key={kurz.id}
            className="grid grid-cols-[1.7fr_.7fr_.6fr_.8fr] gap-2 border-t border-black/[.08] px-4 py-3 text-[14px]"
          >
            <Link href={`/admin/kurzy/${kurz.id}`} className="text-primary hover:underline">
              {kurz.nazev}
            </Link>
            <span className="text-text/68">{kurz.termin}</span>
            <span className="text-text/68">
              {kurz.obsazeno}/{kurz.kapacita}
            </span>
            <StavBadge kurz={kurz} />
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/admin/kurzy/novy"
          className="rounded-full bg-primary px-5 py-3 text-[14px] font-medium text-bg"
        >
          + Nový kurz
        </Link>
        <Link
          href="/admin/prihlasky"
          className="rounded-full border border-black/20 px-5 py-3 text-[14px] font-medium"
        >
          Přihlášení
        </Link>
        <a
          href="/api/admin/export"
          className="rounded-full border border-black/20 px-5 py-3 text-[14px] font-medium"
        >
          Export CSV
        </a>
      </div>
    </main>
  );
}

function Metrika({ popisek, hodnota }: { popisek: string; hodnota: number }) {
  return (
    <div className="rounded-[14px] bg-bg p-4 text-center">
      <p className="font-display text-[28px] text-primary">{hodnota}</p>
      <p className="text-[12px] text-text/55">{popisek}</p>
    </div>
  );
}

function StavBadge({ kurz }: { kurz: Kurz }) {
  if (jeObsazeny(kurz)) {
    return <span className="text-text/50">Obsazeno</span>;
  }
  if (volnaMista(kurz) <= 3) {
    return <span className="font-medium text-danger">Poslední místa</span>;
  }
  return <span className="font-medium text-success">Aktivní</span>;
}
