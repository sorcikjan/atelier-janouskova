import Link from "next/link";
import { notFound } from "next/navigation";
import { getKurzBySlug, getKurzySlugs } from "@/lib/kurzy";
import { CourseRegistrationForm } from "@/components/CourseRegistrationForm";
import { Logo } from "@/components/Logo";

export async function generateStaticParams() {
  const slugy = await getKurzySlugs();
  return slugy.map((slug) => ({ slug }));
}

export default async function PrihlaskaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const kurz = await getKurzBySlug(slug);
  if (!kurz) notFound();

  return (
    <main className="min-h-screen px-5 py-6 md:flex md:items-start md:justify-center md:py-16">
      <div className="mx-auto w-full max-w-[560px]">
        <div className="flex items-center justify-between">
          <Link
            href={`/kurzy/${kurz.slug}`}
            className="text-[14.5px] text-primary underline underline-offset-4"
          >
            ← Zpět na kurz
          </Link>
          <Logo size={34} />
        </div>

        <h2 className="mt-5 font-display font-semibold text-[32px] md:text-[44px]">
          Přihláška na kurz
        </h2>

        <div className="mt-5 rounded-2xl bg-surface p-5">
          <p className="font-display text-[22px]">{kurz.nazev}</p>
          <p className="mt-1 text-[14.5px] text-text/68">{kurz.terminText}</p>
          <p className="mt-1 font-display text-[22px] text-primary">
            {kurz.cena.toLocaleString("cs-CZ")} Kč
          </p>
        </div>

        <div className="mt-6 pb-8">
          <CourseRegistrationForm kurz={kurz} />
        </div>
      </div>
    </main>
  );
}
