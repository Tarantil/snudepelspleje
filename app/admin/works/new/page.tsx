import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { requireAdmin } from "@/lib/supabase/auth";
import classes from "../../admin.module.css";
import WorkForm from "@/components/admin/WorkForm";
import { Metadata } from "next";

export const instant = false;

export const metadata: Metadata = {
  title: "Tilføj arbejde | Snude Pelspleje",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function NewWorkPage() {
  await requireAdmin();

  return (
    <main className={classes.page}>
      <Link href="/admin/works" className={classes.backLink}>
        <ArrowLeft size={18} />
        <span>Tilbage til galleri</span>
      </Link>

      <header className={classes.header}>
        <div>
        <p className={classes.eyebrow}>Administration</p>
        <h1 className={classes.title}>Tilføj arbejde</h1>
        <p className={classes.subtitle}>
          Tilføj billeder af et grooming-resultat til dit galleri.
        </p>
        </div>
      </header>

      <section className={classes.content}>
        <WorkForm mode="create"/>
      </section>
    </main>
  );
}
