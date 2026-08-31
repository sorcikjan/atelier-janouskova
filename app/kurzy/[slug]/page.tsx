import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { getKurzBySlug, getKurzySlugs } from "@/lib/kurzy";
import { jeObsazeny, volnaMista } from "@/lib/types";

export async function generateStaticParams() {
  const slugy = await getKurzySlugs();
  return slugy.map((slug) => ({ slug }));
}

export default async function KurzDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const kurz = await getKurzBySlug(slug);
  if (!kurz) notFound();

  const obsazeny = jeObsazeny(kurz);
  const zbyva = volnaMista(kurz);

  return (
    <>
      <Nav />
      <main>
        <div className="relative">
          <PhotoPlaceholder
            popis={`hlavička detailu kurzu — ${kurz.nazev}, 16:9`}
            className="h-[220px] w-full md:h-[300px]"
            gradientIndex={1}
          />
          <Link
            href="/#kurzy"
            className="absolute left-4 top-4 rounded-full bg-bg/90 px-4 py-2 text-[13.5px] font-medium text-primary md:left-8 md:top-8"
          >
            ← Všechny kurzy
          </Link>
          <span
            className="absolute bottom-4 left-4 rounded-full px-3 py-1 text-[12px] font-medium md:bottom-8 md:left-8"
            style={{
              background: kurz.typ === "serie" ? "var(--color-accent)" : "var(--color-primary)",
              color: kurz.typ === "serie" ? "var(--color-dark)" : "var(--color-bg)",
            }}
          >
            {kurz.typLabel}
          </span>
        </div>

        <div className="mx-auto max-w-[1080px] px-5 py-8 md:grid md:grid-cols-[1.5fr_1fr] md:gap-11 md:px-12 md:py-12">
          <div>
            <h2 className="font-display font-semibold text-[40px] leading-[1.02] md:text-[56px]">
              {kurz.nazev}
            </h2>

            <h3 className="mt-8 font-display font-semibold text-[25px] md:text-[28px]">
              Co vytvoříš
            </h3>
            <PhotoPlaceholder
              popis={kurz.fotoVystupuPopis}
              className="mt-3 h-[180px] w-full rounded-2xl md:h-[220px]"
              gradientIndex={2}
            />
            <p className="mt-4 text-[16px] leading-[1.6] text-text/75 md:text-[17px] md:leading-[1.7]">
              {kurz.popisDlouhy}
            </p>

            <h3 className="mt-8 font-display font-semibold text-[25px] md:text-[28px]">
              Pro koho je kurz
            </h3>
            <ul className="mt-3 flex flex-col gap-2">
              {kurz.proKoho.map((polozka) => (
                <li key={polozka} className="flex gap-2 text-[15px] text-text/75 md:text-[16.5px]">
                  <span aria-hidden="true" className="text-accent-ink">
                    —
                  </span>
                  {polozka}
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-display font-semibold text-[25px] md:text-[28px]">
              Co dostaneš
            </h3>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {kurz.coDostanes.map((polozka) => (
                <div
                  key={polozka}
                  className="rounded-2xl bg-surface p-4 text-[14.5px] text-text/75"
                >
                  {polozka}
                </div>
              ))}
            </div>
          </div>

          <aside className="mt-10 md:mt-0">
            <div className="rounded-[20px] bg-surface p-7 md:sticky md:top-6">
              <p className="font-display text-[46px] text-text">
                {kurz.cena.toLocaleString("cs-CZ")} Kč
              </p>

              <dl className="mt-4 flex flex-col gap-2 border-t border-black/[.08] pt-4 text-[14.5px]">
                <Row label="Termín" value={kurz.terminText} />
                <Row label="Délka" value={kurz.delka} />
                <Row label="Místo" value={kurz.misto} />
                <Row
                  label="Volná místa"
                  value={obsazeny ? "Obsazeno" : `${zbyva} z ${kurz.kapacita}`}
                  danger
                />
              </dl>

              {obsazeny ? (
                <span className="mt-5 block rounded-full border border-black/20 py-3.5 text-center text-[14.5px] font-medium text-text/68">
                  Čekací listina →
                </span>
              ) : (
                <Link
                  href={`/kurzy/${kurz.slug}/prihlaska`}
                  className="mt-5 block rounded-full bg-primary py-3.5 text-center text-[14.5px] font-medium text-bg hover:bg-primary-hover"
                >
                  Přihlásit se
                </Link>
              )}

              <p className="mt-3 text-center text-[13px] text-text/55">
                Nebo zavolej: 777 123 456
              </p>
            </div>
          </aside>
        </div>

        {/* Mobilní sticky spodní lišta */}
        <div className="fixed inset-x-0 bottom-0 z-30 flex h-[52px] items-center gap-3 bg-bg/95 px-4 shadow-[var(--shadow-sticky-cta)] md:hidden">
          <div>
            <p className="font-display text-[20px] leading-none">
              {kurz.cena.toLocaleString("cs-CZ")} Kč
            </p>
            <p className="text-[11px] text-text/55">materiály v ceně</p>
          </div>
          {obsazeny ? (
            <span className="flex-1 rounded-full border border-black/20 py-2.5 text-center text-[14px] font-medium">
              Čekací listina →
            </span>
          ) : (
            <Link
              href={`/kurzy/${kurz.slug}/prihlaska`}
              className="flex-1 rounded-full bg-primary py-2.5 text-center text-[14px] font-medium text-bg"
            >
              Přihlásit se
            </Link>
          )}
        </div>
        <div className="h-[68px] md:hidden" aria-hidden="true" />
      </main>
      <Footer />
    </>
  );
}

function Row({ label, value, danger }: { label: string; value: string; danger?: boolean }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-text/55">{label}</dt>
      <dd className={danger ? "font-medium text-danger" : "font-medium text-text"}>{value}</dd>
    </div>
  );
}
