const KROKY = [
  {
    cislo: "01",
    nadpis: "Vyberte si kurz",
    popis: "Podle techniky, termínu nebo toho, co vás láká vyzkoušet.",
  },
  {
    cislo: "02",
    nadpis: "Přihlaste se online",
    popis: "Tři pole ve formuláři, potvrzení do pár minut e-mailem.",
  },
  {
    cislo: "03",
    nadpis: "Přijďte do ateliéru",
    popis: "Vše potřebné je připravené — stačí dorazit.",
  },
  {
    cislo: "04",
    nadpis: "Odneste si výsledek",
    popis: "Hotovou práci i chuť pokračovat na dalším kurzu.",
  },
];

export function HowItWorks() {
  return (
    <section id="jak" className="px-5 py-9 md:px-12 md:py-[100px]">
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center">
          <p className="font-mono text-[10px] tracking-[.18em] uppercase text-accent-ink md:text-[10.5px]">
            jak to funguje
          </p>
          <h2 className="mt-2 font-display font-semibold text-[38px] leading-none md:text-[60px]">
            Od nápadu k hotovému obrazu
          </h2>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-4 md:gap-[30px]">
          {KROKY.map((krok) => (
            <div
              key={krok.cislo}
              className="flex gap-4 md:block"
            >
              <p
                className="w-11 shrink-0 font-display text-[46px] leading-none md:w-auto md:text-[72px]"
                style={{ color: "rgba(192,138,46,.55)" }}
              >
                {krok.cislo}
              </p>
              <div>
                <h4 className="font-display font-semibold text-[25px] md:text-[27px]">
                  {krok.nadpis}
                </h4>
                <p className="mt-1 text-[15.5px] text-text/68">{krok.popis}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 mx-auto max-w-[620px] rounded-2xl bg-surface p-6 text-center text-[15.5px] text-text/68">
          Vhodné pro absolutní začátečníky. Nemusíš nic přinášet — vše je v
          ceně.
        </div>
      </div>
    </section>
  );
}
