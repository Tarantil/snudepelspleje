"use server";

import { requireAdmin } from "@/lib/supabase/auth";
import { revalidatePath } from "next/cache";

export async function deleteService(serviceId: string) {
  const supabase = await requireAdmin();

  const { error } = await supabase
    .from("services")
    .delete()
    .eq("id", serviceId);

  if (error) {
    throw new Error("Kunne ikke slette behandlingen.");
  }

  revalidatePath("/admin/services");
}
