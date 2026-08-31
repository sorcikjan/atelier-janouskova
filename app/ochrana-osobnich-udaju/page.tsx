import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

// PLACEHOLDER: nahradit reálným textem ochrany osobních údajů před spuštěním.
export default function OchranaOsobnichUdajuPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-[720px] px-5 py-16">
        <h1 className="font-display font-semibold text-[32px]">
          Ochrana osobních údajů
        </h1>
        <p className="mt-4 text-[15px] leading-[1.6] text-text/68">
          Text zásad ochrany osobních údajů zatím chybí — je potřeba jej
          doplnit před spuštěním webu (viz README, sekce „Co musíte dodat
          před ostrým spuštěním“).
        </p>
      </main>
      <Footer />
    </>
  );
}
