import { NextResponse } from "next/server";
import { getKurzBySlug } from "@/lib/kurzy";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const kurz = await getKurzBySlug(slug);
  if (!kurz) {
    return NextResponse.json({ error: "Kurz nenalezen" }, { status: 404 });
  }
  return NextResponse.json(kurz);
}
