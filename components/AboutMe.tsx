import { PhotoPlaceholder } from "./PhotoPlaceholder";

const STATS = [
  { cislo: "18+", popisek: "let praxe s barvou" },
  { cislo: "400+", popisek: "absolventů kurzů" },
  { cislo: "9", popisek: "kurzů v aktuální nabídce" },
];

export function AboutMe() {
  return (
    <section id="o-mne" className="px-5 py-9 md:px-12 md:py-[100px]">
      <div className="mx-auto max-w-[1280px] grid gap-8 md:grid-cols-[0.85fr_1fr] md:gap-16 md:items-center">
        <PhotoPlaceholder
          popis="portrét lektorky v ateliéru, autentický, na výšku"
          className="h-[300px] rounded-[20px] rotate-[-1.5deg] md:h-[520px]"
          gradientIndex={2}
        />

        <div>
          <p className="font-hand text-[22px] text-accent-ink md:text-[26px]">
            o mně
          </p>
          <h2 className="mt-2 font-display font-semibold text-[32px] leading-none md:text-[60px]">
            Ahoj, jsem Renata
          </h2>
          <p className="mt-4 max-w-[520px] text-[16px] leading-[1.6] text-text/68 md:text-[18px] md:leading-[1.68]">
            Malování se věnuji přes osmnáct let — nejdřív jako výtvarnice,
            posledních devět let jako lektorka. Ateliér v Čáslavi vedu proto,
            že věřím, že malovat může každý, kdo si dá čas a nikdo mu neříká,
            že to dělá špatně.
          </p>

          <div className="mt-8 flex gap-4">
            {STATS.map((stat) => (
              <div
                key={stat.popisek}
                className="flex-1 rounded-[14px] bg-surface p-4 text-center md:p-5"
              >
                <p className="font-display text-[30px] text-primary md:text-[38px]">
                  {stat.cislo}
                </p>
                <p className="mt-1 text-[12px] text-text/55 md:text-[13px]">
                  {stat.popisek}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
