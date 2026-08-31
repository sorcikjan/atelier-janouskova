import { Kurz } from "./types";

// Placeholder data z design handoffu — termíny, ceny, kapacity a popisy jsou
// vymyšlené a MUSÍ být před spuštěním nahrazené reálnými daty od klientky.
export const seedKurzy: Kurz[] = [
  {
    id: "1",
    slug: "akvarel-pro-uplne-zacatecniky",
    nazev: "Akvarel pro úplné začátečníky",
    typ: "jednorazovy",
    typLabel: "Jednorázový",
    popisKratky:
      "Jedno odpoledne, základy akvarelové techniky a hotový obrázek k odnesení domů.",
    popisDlouhy:
      "Kurz je stavěný pro ty, kteří v ruce nikdy nedrželi štětec, nebo to bylo naposledy na základní škole. Projdeme si základní tahy, míchání barev a práci s vodou — vše na jednom motivu, který si odnesete hotový.",
    termin: "2026-03-14",
    terminText: "Sobota 14. 3. 2026 · 9:00–13:00",
    delka: "4 hodiny",
    misto: "Ateliér Janoušková, Čáslav",
    cena: 1290,
    kapacita: 10,
    obsazeno: 4,
    fotoPopis: "Akvarelová malba květin na stole ateliéru",
    fotoVystupuPopis: "Hotová akvarelová krajina studenta",
    coDostanes: [
      "Všechny materiály (papír, barvy, štětce)",
      "Malý občerstvovací servis",
      "Hotový obrázek k odnesení",
      "Fotky z kurzu do soukromé galerie",
    ],
    proKoho: [
      "Úplné začátečníky bez jakékoli zkušenosti",
      "Ty, kdo chtějí vyzkoušet malování jako dárek nebo zážitek",
      "Dospělé i starší studenty",
      "Nikdo nepotřebuje kreslířský talent",
    ],
  },
  {
    id: "2",
    slug: "kresba-portretu-tusi",
    nazev: "Kresba portrétu tuší",
    typ: "serie",
    typLabel: "Série · 4 večery",
    popisKratky:
      "Čtyři večery věnované kresbě lidské tváře — od proporcí po světlo a stín tuší.",
    popisDlouhy:
      "V sérii čtyř večerů se postupně naučíte stavět portrét od základní kostry přes proporce až po práci se světlem a stínem v tuši. Pracujeme na vlastních referenčních fotkách i modelu v ateliéru.",
    termin: "2026-03-17",
    terminText: "Út a Čt, 17.–26. 3. 2026 · 18:00–20:30",
    delka: "4 večery",
    misto: "Ateliér Janoušková, Čáslav",
    cena: 3200,
    kapacita: 8,
    obsazeno: 6,
    fotoPopis: "Detail kresby portrétu tuší na stojanu",
    fotoVystupuPopis: "Hotový portrét tuší od studentky kurzu",
    coDostanes: [
      "Tuš, pera a kvalitní papír na všechny lekce",
      "Individuální zpětnou vazbu ke každé kresbě",
      "Práci s modelem ve dvou lekcích",
      "Fotodokumentaci postupu",
    ],
    proKoho: [
      "Mírně pokročilé, kteří už drželi tužku",
      "Ty, kdo chtějí zvládnout portrétní proporce",
      "Trpělivé — kresba tuší se nedá vzít zpět",
      "Zájemce o kresbu jako meditativní praxi",
    ],
  },
  {
    id: "3",
    slug: "krajina-v-akrylu",
    nazev: "Krajina v akrylu",
    typ: "jednorazovy",
    typLabel: "Jednorázový",
    popisKratky:
      "Rychleschnoucí akrylové barvy a jedna celá krajina od podkladu po detaily za jedno odpoledne.",
    popisDlouhy:
      "Akryl odpouští chyby a schne rychle, takže za jedno odpoledne zvládneme celou krajinu — od barevného podkladu přes velké plochy až po světelné akcenty. Ideální první kontakt s malbou na plátně.",
    termin: "2026-04-11",
    terminText: "Sobota 11. 4. 2026 · 9:00–14:00",
    delka: "5 hodin",
    misto: "Ateliér Janoušková, Čáslav",
    cena: 1490,
    kapacita: 10,
    obsazeno: 3,
    fotoPopis: "Akrylová malba krajiny na plátně",
    fotoVystupuPopis: "Hotová akrylová krajina studenta",
    coDostanes: [
      "Plátno a všechny barvy",
      "Malý oběd v polovině kurzu",
      "Hotový obraz na plátně k odnesení",
      "Fotky z kurzu",
    ],
    proKoho: [
      "Začátečníky i mírně pokročilé",
      "Ty, kdo chtějí zkusit malbu na plátno",
      "Fanoušky rychlého výsledku",
      "Nikdo nepotřebuje vlastní vybavení",
    ],
  },
  {
    id: "4",
    slug: "skicovani-v-plenerou",
    nazev: "Skicování v plenéru",
    typ: "serie",
    typLabel: "Série · 3 víkendy",
    popisKratky:
      "Tři víkendy venku s blokem a tužkou — rychlá skica krajiny, architektury i lidí v pohybu.",
    popisDlouhy:
      "Tři víkendová dopoledne strávíme venku po Čáslavi a okolí — u rybníka, na náměstí i v parku. Naučíte se zachytit scénu rychle, pracovat se světlem v terénu a nebát se skicáku na veřejnosti.",
    termin: "2026-05-02",
    terminText: "So 2. 5., 16. 5. a 30. 5. 2026 · 9:00–12:00",
    delka: "3 víkendy",
    misto: "Sraz na náměstí, Čáslav",
    cena: 2400,
    kapacita: 8,
    obsazeno: 8,
    fotoPopis: "Skica náměstí v Čáslavi na skicáku",
    fotoVystupuPopis: "Rychlá skica krajiny tužkou",
    coDostanes: [
      "Skicák a sadu tužek na první lekci",
      "Doprovod po všechny tři víkendy",
      "Skupinu max. 8 lidí",
      "Fotodokumentaci",
    ],
    proKoho: [
      "Ty, kdo už umí základy kresby",
      "Milovníky procházek a venkovního prostředí",
      "Trpělivé i za horšího počasí",
      "Zájemce o rychlou observační kresbu",
    ],
  },
];

export function getSeedKurzBySlug(slug: string): Kurz | undefined {
  return seedKurzy.find((k) => k.slug === slug);
}
