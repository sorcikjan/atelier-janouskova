import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";
import { hasSupabaseEnv } from "./supabase/env";

export async function requireAdmin() {
  if (!hasSupabaseEnv()) {
    return { supabase: null, user: null, configured: false as const };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = (await supabase?.auth.getUser()) ?? { data: { user: null } };

  if (!user) redirect("/admin/login");

  return { supabase, user, configured: true as const };
}
