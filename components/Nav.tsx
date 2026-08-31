"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { href: "#kurzy", label: "Kurzy" },
  { href: "#o-mne", label: "O mně" },
  { href: "#jak", label: "Jak to funguje" },
  { href: "#kontakt", label: "Kontakt" },
];

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-black/[.08] backdrop-blur-[10px] bg-bg/88">
        <div className="mx-auto max-w-[1280px] flex items-center justify-between px-5 py-3.5 md:px-12 md:py-[18px]">
          <Link href="/" className="flex items-center gap-3">
            <Logo size={30} className="md:hidden" />
            <Logo size={42} className="hidden md:block" />
            <span className="flex flex-col leading-tight">
              <span className="font-display text-[19px] md:text-[23px] font-semibold text-primary">
                Ateliér Janoušková
              </span>
              <span className="hidden md:block font-mono text-[10.5px] tracking-[.17em] uppercase text-text/55">
                Renata Janoušková · Čáslav
              </span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[15px] text-text/75 hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/kurzy/akvarel-pro-uplne-zacatecniky/prihlaska"
              className="rounded-full bg-primary text-bg px-5 py-2.5 text-[14.5px] font-medium hover:bg-primary-hover hover:shadow-[var(--shadow-sticky-cta)]"
            >
              Přihlásit se na kurz
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="md:hidden flex h-11 w-11 items-center justify-center"
            aria-label="Otevřít menu"
            aria-expanded={menuOpen}
          >
            <span className="relative block h-4 w-6">
              <span className="absolute top-0 left-0 h-[1.5px] w-full bg-text" />
              <span className="absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 bg-text" />
              <span className="absolute bottom-0 left-0 h-[1.5px] w-full bg-text" />
            </span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-dark px-6 py-5 md:hidden">
          <div className="flex items-center justify-between">
            <Logo size={30} variant="dark" />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Zavřít menu"
              className="text-2xl text-bg h-11 w-11 flex items-center justify-center"
            >
              ×
            </button>
          </div>

          <nav className="mt-8 flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-[38px] text-bg py-[15px] border-b border-white/[.14]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto pb-6">
            <Link
              href="/kurzy/akvarel-pro-uplne-zacatecniky/prihlaska"
              onClick={() => setMenuOpen(false)}
              className="block text-center rounded-full bg-accent text-dark font-medium py-4 text-[15px]"
            >
              Přihlásit se na kurz
            </Link>
            <p className="mt-4 text-center text-[13.5px] text-bg/78">
              777 123 456 · info@atelierjanouskova.cz
            </p>
          </div>
        </div>
      )}
    </>
  );
}
