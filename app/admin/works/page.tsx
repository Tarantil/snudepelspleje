import Link from "next/link";
import { Plus, Images, Pencil } from "lucide-react";
import DeleteWorkButton from "@/components/admin/DeleteWorkButton";

import { requireAdmin } from "@/lib/supabase/auth";
import classes from "../admin.module.css";
import { Metadata } from "next";

type Work = {
  id: string;
  name: string;
  breed: string | null;
  description: string | null;
  before_image_url: string;
  after_image_url: string;
  is_published: boolean;
};

export const instant = false;

export const metadata: Metadata = {
  title: "Galleri | Snude Pelspleje",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminWorksPage() {
  const supabase = await requireAdmin();

  const { data: works, error } = await supabase
    .from("works")
    .select(
      "id, name, breed, description, before_image_url, after_image_url, is_published"
    )
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error("Kunne ikke hente galleriet.");
  }

  return (
    <section className={classes.page}>
      <header className={classes.header}>
        <div>
          <p className={classes.eyebrow}>Administration</p>
          <h1 className={classes.title}>Galleri</h1>
          <p className={classes.subtitle}>
            Administrer billeder af dine grooming-resultater.
          </p>
        </div>

        <Link href="/admin/works/new" className="btn btn-mini">
          <Plus size={18} />
          <span>Tilføj arbejde</span>
        </Link>
      </header>

      <div className={classes.content}>
        <div className={classes.resultsHeader}>
          <h2>Alle arbejder</h2>
          <span>{works?.length ?? 0} arbejder</span>
        </div>

        {!works || works.length === 0 ? (
          <div className={classes.emptyState}>
            <div className={classes.emptyIcon}>
              <Images size={28} strokeWidth={1.5} />
            </div>

            <h3>Ingen arbejder endnu</h3>

            <p>
              Tilføj dine første grooming-billeder, så de kan vises i galleriet.
            </p>

            <Link href="/admin/works/new" className={classes.emptyButton}>
              <Plus size={18} />
              Tilføj første arbejde
            </Link>
          </div>
        ) : (
          <div className={classes.grid}>
            {works.map((work: Work) => (
              <article key={work.id} className={classes.card}>
                <div className={classes.images}>
                  <div className={classes.imageWrapper}>
                    <img
                      src={work.before_image_url}
                      alt={`${work.name} før grooming`}
                    />
                    <span className={classes.imageLabel}>Før</span>
                  </div>

                  <div className={classes.imageWrapper}>
                    <img
                      src={work.after_image_url}
                      alt={`${work.name} efter grooming`}
                    />
                    <span className={classes.imageLabel}>Efter</span>
                  </div>
                </div>

                <div className={classes.cardContent}>
                  <div className={classes.cardHeading}>
                    <div>
                      <h3>{work.name}</h3>
                      {work.breed && (
                        <p className={classes.breed}>{work.breed}</p>
                      )}
                    </div>

                    <span
                      className={`${classes.status} ${
                        work.is_published
                          ? classes.published
                          : classes.unpublished
                      }`}
                    >
                      {work.is_published ? "Publiceret" : "Skjult"}
                    </span>
                  </div>

                  {work.description && (
                    <p className={classes.description}>{work.description}</p>
                  )}

                <div className={classes.cardActions}>
                  <Link
                    href={`/admin/works/${work.id}/edit`}
                    className={classes.editButton}
                  >
                    <Pencil size={16} />
                    Rediger
                  </Link>

                  <DeleteWorkButton workId={work.id} />
                </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
