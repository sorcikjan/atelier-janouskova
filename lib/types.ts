export type KurzTyp = "jednorazovy" | "serie";

export interface Kurz {
  id: string;
  slug: string;
  nazev: string;
  typ: KurzTyp;
  typLabel: string;
  popisKratky: string;
  popisDlouhy: string;
  termin: string;
  terminText: string;
  delka: string;
  misto: string;
  cena: number;
  kapacita: number;
  obsazeno: number;
  fotoPopis: string;
  fotoVystupuPopis: string;
  coDostanes: string[];
  proKoho: string[];
}

export interface Prihlaska {
  id: string;
  kurzId: string;
  jmeno: string;
  email: string;
  telefon: string;
  poznamka: string | null;
  gdprSouhlas: boolean;
  vytvoreno: string;
}

export interface NewsletterSignup {
  id: string;
  email: string;
  zajem: string | null;
  vytvoreno: string;
}

export function volnaMista(kurz: Pick<Kurz, "kapacita" | "obsazeno">): number {
  return Math.max(0, kurz.kapacita - kurz.obsazeno);
}

export function jeObsazeny(kurz: Pick<Kurz, "kapacita" | "obsazeno">): boolean {
  return volnaMista(kurz) === 0;
}
