"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Kurz, jeObsazeny, volnaMista } from "@/lib/types";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

type Filtr = "vse" | "jednorazovy" | "serie";

const FILTRY: { value: Filtr; label: string }[] = [
  { value: "vse", label: "Vše" },
  { value: "jednorazovy", label: "Jednorázové" },
  { value: "serie", label: "Série" },
];

export function CoursesList({ kurzy }: { kurzy: Kurz[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const aktivniFiltr = (searchParams.get("typ") as Filtr) ?? "vse";

  const zobrazene =
    aktivniFiltr === "vse" ? kurzy : kurzy.filter((k) => k.typ === aktivniFiltr);

  function setFiltr(hodnota: Filtr) {
    const params = new URLSearchParams(searchParams.toString());
    if (hodnota === "vse") params.delete("typ");
    else params.set("typ", hodnota);
    const query = params.toString();
    router.replace(`/${query ? `?${query}` : ""}#kurzy`, { scroll: false });
  }

  return (
    <section id="kurzy" className="bg-surface px-5 py-9 md:px-12 md:py-[100px]">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] tracking-[.18em] uppercase text-accent-ink md:text-[10.5px]">
              nabídka kurzů
            </p>
            <h2 className="mt-2 font-display font-semibold text-[38px] leading-none md:text-[60px]">
              Aktuální kurzy
            </h2>
          </div>

          <div className="flex gap-2">
            {FILTRY.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setFiltr(f.value)}
                className={`rounded-full px-4 py-2 text-[13.5px] transition-colors ${
                  aktivniFiltr === f.value
                    ? "bg-primary text-bg"
                    : "border border-black/20 text-text/68"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4">
          {zobrazene.map((kurz, i) => {
            const obsazeny = jeObsazeny(kurz);
            const zbyva = volnaMista(kurz);
            const rowClassName = `flex flex-col gap-4 rounded-[18px] border border-black/[.08] bg-bg p-4 md:flex-row md:gap-[26px] md:p-[18px] ${
              obsazeny
                ? "opacity-90"
                : "hover:-translate-y-[3px] hover:shadow-[var(--shadow-card-hover)]"
            }`;

            const content = (
              <>
                <PhotoPlaceholder
                  popis={kurz.fotoPopis}
                  gradientIndex={i}
                  className="h-[150px] w-full rounded-[13px] md:h-auto md:w-[280px]"
                />

                <div className="flex-1 md:max-w-[520px]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-full px-3 py-1 text-[12px] font-medium"
                      style={{
                        background:
                          kurz.typ === "serie" ? "var(--color-accent)" : "var(--color-primary)",
                        color: kurz.typ === "serie" ? "var(--color-dark)" : "var(--color-bg)",
                      }}
                    >
                      {kurz.typLabel}
                    </span>
                    {obsazeny ? (
                      <span className="text-[13px] font-medium text-black/85">Obsazeno</span>
                    ) : zbyva <= 3 ? (
                      <span className="text-[13px] font-medium text-danger">
                        Zbývají {zbyva} místa
                      </span>
                    ) : null}
                  </div>

                  <h4 className="mt-2 font-display font-semibold text-[26px] leading-[1.08] md:text-[32px] md:leading-[1.06]">
                    {kurz.nazev}
                  </h4>
                  <p className="mt-1.5 text-[15.5px] text-text/68">{kurz.popisKratky}</p>
                  <p className="mt-2 text-[14.5px] text-text/55">
                    {kurz.terminText} · {kurz.misto}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-black/[.08] pt-3 md:mt-0 md:w-[210px] md:flex-col md:items-end md:border-l md:border-t-0 md:pl-[26px] md:pt-0">
                  <p
                    className={`font-display text-[27px] md:text-[34px] ${
                      obsazeny ? "text-text/50" : "text-text"
                    }`}
                  >
                    {kurz.cena.toLocaleString("cs-CZ")} Kč
                  </p>
                  {obsazeny ? (
                    <span className="rounded-full border border-black/20 px-4 py-2 text-[13.5px] text-text/68">
                      Čekací listina →
                    </span>
                  ) : (
                    <span className="rounded-full bg-primary px-4 py-2 text-[13.5px] font-medium text-bg">
                      Přihlásit se
                    </span>
                  )}
                </div>
              </>
            );

            return obsazeny ? (
              <div key={kurz.id} className={rowClassName}>
                {content}
              </div>
            ) : (
              <Link key={kurz.id} href={`/kurzy/${kurz.slug}`} className={rowClassName}>
                {content}
              </Link>
            );
          })}
        </div>

        <p className="mt-8 text-center">
          <a href="#kontakt" className="text-[14.5px] text-primary underline underline-offset-4">
            Chystají se další kurzy →
          </a>
        </p>
      </div>
    </section>
  );
}
