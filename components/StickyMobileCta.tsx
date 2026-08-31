"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export function StickyMobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 h-[52px] bg-primary transition-transform duration-200 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ boxShadow: "0 -8px 16px rgba(21,34,48,.12)" }}
    >
      <Link
        href="/kurzy/akvarel-pro-uplne-zacatecniky/prihlaska"
        className="flex h-full items-center justify-center text-[15px] font-medium text-bg"
      >
        Přihlásit se na kurz
      </Link>
    </div>
  );
}
