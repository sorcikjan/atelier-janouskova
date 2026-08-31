import { PhotoPlaceholder } from "./PhotoPlaceholder";

const GALERIE_POPISY = [
  "akvarel — zátiší s ovocem",
  "kresba tuší — portrét",
  "akryl — krajina za soumraku",
  "skica — náměstí v Čáslavi",
  "akvarel — květiny",
  "kresba — ruce ve studii",
  "akryl — abstraktní kompozice",
  "skica — postava v pohybu",
];

// Čtyři sloupce, 2. a 4. posunuté dolů — dle handoffu. Na mobilu horizontální swipe.
export function Gallery() {
  const columns = [0, 1, 2, 3].map((col) =>
    GALERIE_POPISY.filter((_, i) => i % 4 === col)
  );

  return (
    <section className="bg-surface px-5 py-9 md:px-12 md:py-[100px]">
      <div className="mx-auto max-w-[1280px] text-center">
        <p className="font-mono text-[10px] tracking-[.18em] uppercase text-accent-ink md:text-[10.5px]">
          galerie prací
        </p>
        <h2 className="mt-2 font-display font-semibold text-[38px] leading-none md:text-[60px]">
          Co vznikne na našich kurzech
        </h2>
        <p className="mt-3 text-text/68 text-[15.5px] md:text-[17px]">
          Výběr prací z posledních běhů — od první akvarelové skvrny po hotové
          obrazy.
        </p>
      </div>

      {/* Desktop masonry */}
      <div className="mt-10 hidden md:grid md:grid-cols-4 md:gap-5">
        {columns.map((col, colIndex) => (
          <div
            key={colIndex}
            className="flex flex-col gap-5"
            style={{ marginTop: colIndex === 1 ? 26 : colIndex === 3 ? 34 : 0 }}
          >
            {col.map((popis, i) => (
              <PhotoPlaceholder
                key={popis}
                popis={popis}
                rotate={i % 2 === 0 ? -3 : 2.5}
                gradientIndex={colIndex + i}
                className="rounded-[14px]"
              />
            ))}
          </div>
        ))}
      </div>

      {/* Mobile horizontal swipe */}
      <div className="mt-8 -mx-5 overflow-x-auto md:hidden">
        <div className="flex gap-4 px-5 pb-2 w-max">
          <div className="flex flex-col gap-4">
            {GALERIE_POPISY.slice(0, 4).map((popis, i) => (
              <PhotoPlaceholder
                key={popis}
                popis={popis}
                gradientIndex={i}
                className="h-[180px] w-[180px] rounded-[14px]"
              />
            ))}
          </div>
          <div className="flex flex-col gap-4 mt-5">
            {GALERIE_POPISY.slice(4, 8).map((popis, i) => (
              <PhotoPlaceholder
                key={popis}
                popis={popis}
                gradientIndex={i + 4}
                className="h-[180px] w-[180px] rounded-[14px]"
              />
            ))}
          </div>
        </div>
        <p className="mt-2 px-5 text-[11.5px] text-text/55">
          ↔ vodorovný swipe · 8 prací
        </p>
      </div>

      <p className="mt-12 text-center font-display italic text-[24px] md:text-[32px]">
        A všichni z nich říkali, že neumí malovat.
      </p>
    </section>
  );
}
