
"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/supabase/auth";

export async function deleteWork(workId: string) {
  const supabase = await requireAdmin();

  const { data: work, error: fetchError } = await supabase
    .from("works")
    .select("before_image_url, after_image_url")
    .eq("id", workId)
    .single();

  if (fetchError || !work) {
    throw new Error("Kunne ikke finde arbejdet.");
  }

  const getStoragePath = (url: string) => {
    const marker = "/storage/v1/object/public/works/";
    const index = url.indexOf(marker);

    if (index === -1) {
      throw new Error("Kunne ikke finde billedets storage-sti.");
    }

    return decodeURIComponent(url.slice(index + marker.length));
  };

  const imagePaths = [
    getStoragePath(work.before_image_url),
    getStoragePath(work.after_image_url),
  ];

  const { error: storageError } = await supabase.storage
    .from("works")
    .remove(imagePaths);

  if (storageError) {
    throw new Error("Kunne ikke slette billederne.");
  }

  const { error: deleteError } = await supabase
    .from("works")
    .delete()
    .eq("id", workId);

  if (deleteError) {
    throw new Error("Kunne ikke slette arbejdet.");
  }

  revalidatePath("/admin/works");
  revalidatePath("/galleri");

  return { success: true };
}
