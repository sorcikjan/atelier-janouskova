"use client";

import { FormEvent, useState } from "react";

type NewsletterState = "idle" | "submitting" | "done" | "error";

export function ContactNewsletter() {
  const [state, setState] = useState<NewsletterState>("idle");
  const [email, setEmail] = useState("");
  const [zajem, setZajem] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setState("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, zajem: zajem || null }),
      });
      if (!res.ok) throw new Error("request failed");
      setState("done");
    } catch {
      setState("error");
    }
  }

  return (
    <section id="kontakt" className="bg-dark px-5 py-9 text-bg md:px-12 md:py-[100px]">
      <div className="mx-auto grid max-w-[1100px] gap-9 md:grid-cols-2 md:gap-[72px]">
        <div>
          <p className="font-hand text-[22px] text-accent md:text-[26px]">napište mi</p>
          <h2 className="mt-2 font-display font-semibold text-[38px] leading-none md:text-[58px]">
            Zůstaňme v kontaktu
          </h2>
          <p className="mt-4 text-[15.5px] text-bg/78 md:text-[17px]">
            Přihlaste se k odběru novinek — nové termíny kurzů, občas fotka z
            ateliéru, žádný spam.
          </p>
        </div>

        <div className="rounded-[20px] border border-white/[.15] bg-white/[.07] p-6 md:p-7">
          {state === "done" ? (
            <p className="text-[16px]">
              Díky! Ozveme se, jakmile bude nový kurz nebo termín.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-3">
              <label className="text-[13.5px] text-bg/78">
                E-mail
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/[.15] bg-white/10 px-4 py-3 text-[15px] text-bg placeholder:text-bg/50"
                  placeholder="vas@email.cz"
                />
              </label>

              <label className="text-[13.5px] text-bg/78">
                Co tě zajímá?
                <select
                  value={zajem}
                  onChange={(e) => setZajem(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/[.15] bg-white/10 px-4 py-3 text-[15px] text-bg"
                >
                  <option value="">Vše</option>
                  <option value="akvarel">Akvarel</option>
                  <option value="kresba">Kresba</option>
                  <option value="akryl">Akryl</option>
                  <option value="plener">Plenér</option>
                </select>
              </label>

              <button
                type="submit"
                disabled={state === "submitting"}
                className="mt-2 rounded-full bg-accent px-6 py-3.5 text-[15px] font-medium text-dark disabled:opacity-60"
              >
                {state === "submitting" ? "Odesílám…" : "Přihlásit se k odběru"}
              </button>

              {state === "error" && (
                <p className="text-[13px] text-red-300">
                  Něco se nepovedlo, zkuste to prosím znovu.
                </p>
              )}

              <p className="mt-1 text-[12.5px] text-bg/78">
                Žádný spam. Jen nové kurzy, občas fotka z ateliéru.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
