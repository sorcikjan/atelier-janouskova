import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function DekujemePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-dark px-5 py-10 text-bg">
      <div className="w-full max-w-[460px] rounded-[20px] bg-dark p-7 text-center md:border md:border-white/[.15] md:p-14">
        <div className="flex justify-center md:justify-end">
          <Logo size={34} variant="dark" />
        </div>

        <p className="mt-6 font-hand text-[22px] text-accent">a je to</p>
        <h2 className="mt-2 font-display font-semibold text-[46px] leading-[1.02] md:text-[52px]">
          Přihláška odeslána
        </h2>
        <p className="mt-4 text-[15.5px] text-bg/78">
          Potvrzení najdete ve své e-mailové schránce. Těšíme se na vás v
          ateliéru!
        </p>

        <div className="mt-6 rounded-2xl border border-white/[.15] bg-white/[.07] p-5 text-left text-[14.5px]">
          <p className="text-bg/55">Termín</p>
          <p className="mt-0.5">Podle vámi vybraného kurzu — viz potvrzovací e-mail</p>
          <p className="mt-3 text-bg/55">Adresa</p>
          <p className="mt-0.5">Ateliér Janoušková, Čáslav</p>
        </div>

        <div className="mt-7 flex flex-col gap-3">
          <a
            href="#"
            className="rounded-full bg-accent py-3.5 text-[14.5px] font-medium text-dark"
          >
            Přidat do kalendáře
          </a>
          <Link
            href="/#kurzy"
            className="rounded-full border border-white/[.3] py-3.5 text-[14.5px] font-medium"
          >
            Prohlédnout další kurzy
          </Link>
        </div>
      </div>
    </main>
  );
}
