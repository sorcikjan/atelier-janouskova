-- Ateliér Janoušková — schéma databáze
-- Spustit v Supabase SQL editoru (Project → SQL Editor) v tomto pořadí.

create extension if not exists "pgcrypto";

create table if not exists kurzy (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  nazev text not null,
  typ text not null check (typ in ('jednorazovy', 'serie')),
  typ_label text not null,
  popis_kratky text not null,
  popis_dlouhy text not null,
  termin date not null,
  termin_text text not null,
  delka text not null,
  misto text not null,
  cena integer not null,
  kapacita integer not null check (kapacita > 0),
  obsazeno integer not null default 0 check (obsazeno >= 0),
  foto_popis text,
  foto_vystupu_popis text,
  co_dostanes text[] not null default '{}',
  pro_koho text[] not null default '{}',
  vytvoreno timestamptz not null default now(),
  constraint obsazeno_max check (obsazeno <= kapacita)
);

create table if not exists prihlasky (
  id uuid primary key default gen_random_uuid(),
  kurz_id uuid not null references kurzy (id) on delete cascade,
  jmeno text not null,
  email text not null,
  telefon text not null,
  poznamka text,
  gdpr_souhlas boolean not null default true,
  vytvoreno timestamptz not null default now()
);

create table if not exists newsletter_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  zajem text,
  vytvoreno timestamptz not null default now()
);

-- Row Level Security: kurzy jsou veřejně čitelné, zápisy jdou jen přes
-- service role klíč (API routes), ne přímo z prohlížeče.
alter table kurzy enable row level security;
alter table prihlasky enable row level security;
alter table newsletter_signups enable row level security;

create policy "Kurzy jsou veřejně čitelné" on kurzy
  for select using (true);

-- Přihlášená lektorka (jediný účet v Supabase Auth) smí kurzy spravovat
-- a číst přihlášky/newsletter z admin dashboardu. Veřejný insert/update na
-- kurzy a insert do prihlasky/newsletter_signups jde jen přes service role
-- (API routes v app/api/*), ne přímo z prohlížeče.
create policy "Přihlášení mohou spravovat kurzy" on kurzy
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "Přihlášení mohou číst přihlášky" on prihlasky
  for select using (auth.role() = 'authenticated');

create policy "Přihlášení mohou číst newsletter" on newsletter_signups
  for select using (auth.role() = 'authenticated');

-- Atomická kontrola kapacity + zápis přihlášky v jedné transakci.
-- UPDATE ... WHERE obsazeno < kapacita zamkne řádek kurzu, takže souběžné
-- přihlášky se vyřídí sekvenčně a nikdy nepřekročí kapacitu (race-safe).
create or replace function vytvorit_prihlasku(
  p_kurz_id uuid,
  p_jmeno text,
  p_email text,
  p_telefon text,
  p_poznamka text
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_prihlaska_id uuid;
begin
  update kurzy
  set obsazeno = obsazeno + 1
  where id = p_kurz_id and obsazeno < kapacita;

  if not found then
    raise exception 'KURZ_OBSAZEN' using errcode = 'P0001';
  end if;

  insert into prihlasky (kurz_id, jmeno, email, telefon, poznamka)
  values (p_kurz_id, p_jmeno, p_email, p_telefon, p_poznamka)
  returning id into v_prihlaska_id;

  return v_prihlaska_id;
end;
$$;

-- Seed data — placeholder obsah z design handoffu, PŘED SPUŠTĚNÍM nahradit
-- reálnými kurzy, termíny, cenami a kapacitami od klientky.
insert into kurzy (
  slug, nazev, typ, typ_label, popis_kratky, popis_dlouhy, termin, termin_text,
  delka, misto, cena, kapacita, obsazeno, foto_popis, foto_vystupu_popis,
  co_dostanes, pro_koho
) values
(
  'akvarel-pro-uplne-zacatecniky', 'Akvarel pro úplné začátečníky', 'jednorazovy', 'Jednorázový',
  'Jedno odpoledne, základy akvarelové techniky a hotový obrázek k odnesení domů.',
  'Kurz je stavěný pro ty, kteří v ruce nikdy nedrželi štětec, nebo to bylo naposledy na základní škole. Projdeme si základní tahy, míchání barev a práci s vodou — vše na jednom motivu, který si odnesete hotový.',
  '2026-03-14', 'Sobota 14. 3. 2026 · 9:00–13:00', '4 hodiny', 'Ateliér Janoušková, Čáslav',
  1290, 10, 4, 'Akvarelová malba květin na stole ateliéru', 'Hotová akvarelová krajina studenta',
  array['Všechny materiály (papír, barvy, štětce)', 'Malý občerstvovací servis', 'Hotový obrázek k odnesení', 'Fotky z kurzu do soukromé galerie'],
  array['Úplné začátečníky bez jakékoli zkušenosti', 'Ty, kdo chtějí vyzkoušet malování jako dárek nebo zážitek', 'Dospělé i starší studenty', 'Nikdo nepotřebuje kreslířský talent']
),
(
  'kresba-portretu-tusi', 'Kresba portrétu tuší', 'serie', 'Série · 4 večery',
  'Čtyři večery věnované kresbě lidské tváře — od proporcí po světlo a stín tuší.',
  'V sérii čtyř večerů se postupně naučíte stavět portrét od základní kostry přes proporce až po práci se světlem a stínem v tuši. Pracujeme na vlastních referenčních fotkách i modelu v ateliéru.',
  '2026-03-17', 'Út a Čt, 17.–26. 3. 2026 · 18:00–20:30', '4 večery', 'Ateliér Janoušková, Čáslav',
  3200, 8, 6, 'Detail kresby portrétu tuší na stojanu', 'Hotový portrét tuší od studentky kurzu',
  array['Tuš, pera a kvalitní papír na všechny lekce', 'Individuální zpětnou vazbu ke každé kresbě', 'Práci s modelem ve dvou lekcích', 'Fotodokumentaci postupu'],
  array['Mírně pokročilé, kteří už drželi tužku', 'Ty, kdo chtějí zvládnout portrétní proporce', 'Trpělivé — kresba tuší se nedá vzít zpět', 'Zájemce o kresbu jako meditativní praxi']
),
(
  'krajina-v-akrylu', 'Krajina v akrylu', 'jednorazovy', 'Jednorázový',
  'Rychleschnoucí akrylové barvy a jedna celá krajina od podkladu po detaily za jedno odpoledne.',
  'Akryl odpouští chyby a schne rychle, takže za jedno odpoledne zvládneme celou krajinu — od barevného podkladu přes velké plochy až po světelné akcenty. Ideální první kontakt s malbou na plátně.',
  '2026-04-11', 'Sobota 11. 4. 2026 · 9:00–14:00', '5 hodin', 'Ateliér Janoušková, Čáslav',
  1490, 10, 3, 'Akrylová malba krajiny na plátně', 'Hotová akrylová krajina studenta',
  array['Plátno a všechny barvy', 'Malý oběd v polovině kurzu', 'Hotový obraz na plátně k odnesení', 'Fotky z kurzu'],
  array['Začátečníky i mírně pokročilé', 'Ty, kdo chtějí zkusit malbu na plátno', 'Fanoušky rychlého výsledku', 'Nikdo nepotřebuje vlastní vybavení']
),
(
  'skicovani-v-plenerou', 'Skicování v plenéru', 'serie', 'Série · 3 víkendy',
  'Tři víkendy venku s blokem a tužkou — rychlá skica krajiny, architektury i lidí v pohybu.',
  'Tři víkendová dopoledne strávíme venku po Čáslavi a okolí — u rybníka, na náměstí i v parku. Naučíte se zachytit scénu rychle, pracovat se světlem v terénu a nebát se skicáku na veřejnosti.',
  '2026-05-02', 'So 2. 5., 16. 5. a 30. 5. 2026 · 9:00–12:00', '3 víkendy', 'Sraz na náměstí, Čáslav',
  2400, 8, 8, 'Skica náměstí v Čáslavi na skicáku', 'Rychlá skica krajiny tužkou',
  array['Skicák a sadu tužek na první lekci', 'Doprovod po všechny tři víkendy', 'Skupinu max. 8 lidí', 'Fotodokumentaci'],
  array['Ty, kdo už umí základy kresby', 'Milovníky procházek a venkovního prostředí', 'Trpělivé i za horšího počasí', 'Zájemce o rychlou observační kresbu']
)
on conflict (slug) do nothing;
