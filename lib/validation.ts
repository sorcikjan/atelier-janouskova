import { z } from "zod";

// Český formát: +420 XXX XXX XXX nebo 9 číslic bez předvolby.
const telefonRegex = /^(\+420\s?)?\d{3}\s?\d{3}\s?\d{3}$/;

export const prihlaskaSchema = z.object({
  kurzId: z.string().min(1),
  jmeno: z.string().trim().min(2, "Jméno musí mít alespoň 2 znaky"),
  email: z.string().trim().email("Zadejte platný e-mail"),
  telefon: z
    .string()
    .trim()
    .regex(telefonRegex, "Zadejte telefon ve formátu +420 XXX XXX XXX nebo 9 číslic"),
  poznamka: z.string().trim().max(500).optional().nullable(),
  gdprSouhlas: z
    .boolean()
    .refine((v) => v === true, { message: "Je nutné odsouhlasit zpracování osobních údajů" }),
});

export type PrihlaskaInput = z.infer<typeof prihlaskaSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Zadejte platný e-mail"),
  zajem: z.string().trim().max(100).optional().nullable(),
});
