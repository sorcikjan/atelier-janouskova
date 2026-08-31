# Ateliér Janoušková — web kurzů malování

Marketingový web a přihlašovací tok pro Ateliér Janoušková (kurzy malování,
Renata Janoušková, Čáslav). Postaveno podle design handoffu z Claude Design
(`design_handoff_atelier_janouskova`).

Stack: **Next.js (App Router) + TypeScript + Tailwind CSS + Supabase**
(Postgres + Auth).

## Spuštění

```bash
npm install
npm run dev
```

Web na `http://localhost:3000` běží i **bez Supabase** — homepage, detail
kurzu i registrační formulář fungují nad vestavěnými seed daty
(`lib/seed-kurzy.ts`). Registrace a newsletter se v tomto režimu jen
zvalidují, ale neuloží se (viz konzole serveru — `[prihlasky] Supabase není
nakonfigurovaný…`). Admin dashboard (`/admin`) bez Supabase nefunguje vůbec.

## Co musíte dodat před ostrým spuštěním

1. **Supabase projekt**
   - Založte projekt na [supabase.com](https://supabase.com).
   - Spusťte `supabase/schema.sql` v SQL editoru — vytvoří tabulky `kurzy`,
     `prihlasky`, `newsletter_signups`, RLS politiky, funkci
     `vytvorit_prihlasku` (atomická kontrola kapacity) a naseeduje 4
     placeholder kurzy.
   - Zkopírujte `.env.example` do `.env.local` a vyplňte `NEXT_PUBLIC_SUPABASE_URL`,
     `NEXT_PUBLIC_SUPABASE_ANON_KEY` a `SUPABASE_SERVICE_ROLE_KEY` (Project
     Settings → API).
   - V Supabase Auth vytvořte účet pro lektorku (Authentication → Users →
     Add user) — tímto účtem se přihlašuje do `/admin`.

2. **Reálné fotky** — všechny fotky jsou teď barevné placeholdery se štítkem
   `[FOTO — …]`. Nahraďte komponentu `PhotoPlaceholder` na příslušných
   místech skutečným `<img>`/`next/image`. Seznam potřebných fotek je v
   handoff specu (hero foto, 8× práce studentů do galerie, portrét lektorky,
   4× foto kurzu, 1× foto výstupu).

3. **Reálný obsah kurzů** — názvy, termíny, ceny, kapacity a popisy v
   `supabase/schema.sql` (a `lib/seed-kurzy.ts` pro lokální náhled) jsou
   vymyšlené placeholdery. Upravte je přímo v databázi přes `/admin`, nebo
   znovu naseedněte tabulku.

4. **Text ochrany osobních údajů (GDPR)** a cookie lišta, pokud přibude
   analytika. Stránka `/ochrana-osobnich-udaju` zatím neexistuje — je
   odkazovaná z patičky, ale je potřeba ji doplnit reálným textem.

5. **Reálná adresa, telefon, e-mail, sociální sítě** — teď jsou v patičce a
   kontaktní sekci placeholdery.

6. **Platba** — návrh počítá s převodem/hotovostí na místě, ne s online
   platební bránou. Pokud přibude platební brána, registrace i detail kurzu
   potřebují další krok a stav „čeká na platbu“.

## Struktura

- `app/` — stránky (homepage, detail kurzu, registrace, potvrzení, admin)
- `components/` — sdílené UI komponenty
- `lib/` — typy, validace (Zod), Supabase klienti, seed data
- `supabase/schema.sql` — kompletní DB schéma + seed data

## Poznámky k implementaci

- Kontrola kapacity kurzu při registraci běží v Postgres funkci
  `vytvorit_prihlasku` jako atomický `UPDATE ... WHERE obsazeno < kapacita`
  — race-safe i při souběžných přihláškách.
- Admin (`/admin`) je za Supabase Auth (middleware/proxy obnovuje session).
  Návrh je záměrně minimální (přehled, ne plný CRUD) — CRUD formuláře kurzů
  jsem doplnil nad stejnými design tokeny, protože handoff je nespecifikoval.
- GitHub repo se nepodařilo založit automaticky — `gh` CLI není v tomto
  prostředí nainstalované. Repo je zatím jen lokální (`git log` obsahuje
  historii), založte remote ručně (`gh repo create` nebo přes web) a
  napojte `git remote add origin <url>`.
