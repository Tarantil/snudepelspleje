import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

import { requireAdmin } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabaseServer";
import WorkForm from "@/components/admin/WorkForm";

import classes from "../../../admin.module.css";
import { Metadata } from "next";

type EditPageProps = {
  params: Promise<{ id: string }>;
};

export const instant = false;

export const metadata: Metadata = {
  title: "Rediger arbejde | Snude Pelspleje",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function EditPage({ params }: EditPageProps) {
  await requireAdmin();

  const { id } = await params;
  const supabase = await createClient();

  const { data: work, error } = await supabase
    .from("works")
    .select(
      "id, name, breed, description, before_image_url, after_image_url, is_published"
    )
    .eq("id", id)
    .single();

  if (error || !work) {
    notFound();
  }

  return (
    <section className={classes.page}>
      <Link href="/admin/works" className={classes.backLink}>
        <ArrowLeft size={18} />
        <span>Tilbage til galleri</span>
      </Link>

      <header className={classes.header}>
        <div>
        <p className={classes.eyebrow}>Administration</p>
        <h1 className={classes.title}>Rediger arbejde</h1>
        <p className={classes.subtitle}>
          Opdater oplysninger og billeder af et grooming-resultat.
        </p>
        </div>
      </header>

      <section className={classes.content}>
        <WorkForm mode="edit" initialData={work} />
      </section>
    </section>
  );
}