import Link from "next/link";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden px-5 pt-9 pb-8 md:px-12 md:pt-[76px] md:pb-[92px]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(38deg, #152230 0 1px, transparent 1px 7px)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] grid gap-9 md:grid-cols-2 md:gap-[60px] md:items-center">
        <div>
          <p className="font-hand text-[22px] md:text-[26px] text-accent-ink">
            kurzy pro dospělé
          </p>
          <h1 className="mt-2 font-display font-semibold text-[46px] leading-[.98] tracking-[-0.01em] md:text-[84px] md:leading-[.97] md:tracking-[-0.02em]">
            Tvoř.
            <br />
            <span className="italic">Talent</span> není podmínka.
          </h1>
          <p className="mt-5 max-w-[440px] text-[16px] leading-[1.6] text-text/68 md:text-[19px]">
            Kurzy malování a kresby v ateliéru v Čáslavi — bez ohledu na to,
            jestli jste to naposledy zkoušeli na základní škole nebo malujete
            pravidelně. Vedeme vás krok za krokem, materiály jsou v ceně.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link
              href="#kurzy"
              className="rounded-full bg-primary text-bg px-7 py-4 text-[15px] font-medium hover:bg-primary-hover"
            >
              Vybrat si kurz
            </Link>
            <a
              href="#jak"
              className="text-[15px] text-primary underline underline-offset-4 hover:text-primary-hover"
            >
              Jak kurzy probíhají? →
            </a>
          </div>

          <p className="mt-7 text-[13.5px] text-text/55">
            Přes 400 absolventů · Začátečníci vítáni · Materiály v ceně
          </p>
        </div>

        <div className="relative">
          <PhotoPlaceholder
            popis="hotové dílo z kurzu nebo lektorka při práci, teplé světlo, ~4:5"
            className="h-[260px] w-full rounded-[20px] shadow-[var(--shadow-hero-photo)] md:h-[520px]"
            gradientIndex={0}
          />
          <div className="hidden md:block absolute -left-6 bottom-8 w-[196px] rounded-2xl bg-surface p-5 shadow-[var(--shadow-card)] -rotate-3">
            <p className="font-display italic text-[20px] text-primary leading-snug">
              „Konečně jsem se přestala bát prázdného plátna.“
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
