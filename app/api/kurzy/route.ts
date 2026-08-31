import { NextResponse } from "next/server";
import { getKurzy } from "@/lib/kurzy";

export async function GET() {
  const kurzy = await getKurzy();
  return NextResponse.json(kurzy);
}
