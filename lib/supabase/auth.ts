import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabaseServer";

export async function requireAdmin() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) {
    redirect("/admin/login");
  }

  return supabase;
}
