import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-darker px-5 py-9 text-bg/78 md:px-12 md:py-14">
      <div className="mx-auto grid max-w-[1280px] gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Logo size={40} variant="dark" />
            <span className="font-display text-[19px] font-semibold text-bg">
              Ateliér Janoušková
            </span>
          </div>
          <p className="mt-3 max-w-[260px] text-[13.5px]">
            Kurzy malování a kresby pro dospělé v Čáslavi. Talent není
            podmínka.
          </p>
        </div>

        <div>
          <h5 className="text-[13px] uppercase tracking-[.1em] text-bg/55">Kontakt</h5>
          <p className="mt-3 text-[14.5px]">Nám. Jana Žižky 1, Čáslav</p>
          <p className="text-[14.5px]">777 123 456</p>
          <p className="text-[14.5px]">info@atelierjanouskova.cz</p>
        </div>

        <div>
          <h5 className="text-[13px] uppercase tracking-[.1em] text-bg/55">
            Sociální sítě
          </h5>
          <p className="mt-3 text-[14.5px]">Instagram</p>
          <p className="text-[14.5px]">Facebook</p>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1280px] flex-col gap-2 border-t border-white/10 pt-6 text-[12.5px] md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Ateliér Janoušková. Všechna práva vyhrazena.</p>
        <div className="flex gap-4">
          <Link href="/ochrana-osobnich-udaju" className="hover:text-bg">
            Ochrana osobních údajů
          </Link>
          <Link href="/admin" className="text-bg/40 hover:text-bg/70">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
