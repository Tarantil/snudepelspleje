import Link from "next/link";
import {
  Scissors,
  Images,
  Eye,
  ArrowUpRight,
} from "lucide-react";

import { requireAdmin } from "@/lib/supabase/auth";
import classes from "./admin.module.css";

export const instant = false;

export default async function AdminDashboard() {
  const supabase = await requireAdmin();

  const [
    servicesResult,
    publishedServicesResult,
    worksResult,
  ] = await Promise.all([
    supabase
      .from("services")
      .select("id", { count: "exact", head: true }),

    supabase
      .from("services")
      .select("id", { count: "exact", head: true })
      .eq("is_published", true),

    supabase
      .from("works")
      .select("id", { count: "exact", head: true }),
  ]);

  const servicesCount = servicesResult.count ?? 0;
  const publishedServicesCount =
    publishedServicesResult.count ?? 0;
  const worksCount = worksResult.count ?? 0;

  const stats = [
    {
      label: "Behandlinger",
      value: servicesCount,
      description: "Oprettede behandlinger",
      icon: Scissors,
    },
    {
      label: "Galleri",
      value: worksCount,
      description: "Billeder i galleriet",
      icon: Images,
    },
    {
      label: "Publiceret",
      value: publishedServicesCount,
      description: "Behandlinger på hjemmesiden",
      icon: Eye,
    },
  ];

  return (
    <section className={classes.page}>
      <header className={classes.header}>
        <div>
            <p className={classes.eyebrow}>Administration</p>

            <h1 className={classes.title}>
            Velkommen til Snude Pelspleje
            </h1>

            <p className={classes.subtitle}>
            Her får du et overblik over salonens hjemmeside.
            </p>
        </div>
      </header>

      <div className={classes.statsGrid}>
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              key={stat.label}
              className={classes.statCard}
            >
              <div className={classes.statTop}>
                <span className={classes.statLabel}>
                  {stat.label}
                </span>

                <Icon
                  size={20}
                  className={classes.statIcon}
                />
              </div>

              <p className={classes.statValue}>
                {stat.value}
              </p>

              <p className={classes.statDescription}>
                {stat.description}
              </p>
            </article>
          );
        })}
      </div>

      <section className={classes.shortcuts}>
        <h2 className={classes.sectionTitle}>
          Hurtige genveje
        </h2>

        <div className={classes.shortcutsGrid}>
          <Link
            href="/admin/services"
            className={classes.shortcut}
          >
            <div>
              <Scissors size={20} />
              <span>Behandlinger</span>
            </div>

            <ArrowUpRight size={18} />
          </Link>

          <Link
            href="/admin/works"
            className={classes.shortcut}
          >
            <div>
              <Images size={20} />
              <span>Galleri</span>
            </div>

            <ArrowUpRight size={18} />
          </Link>

          <Link
            href="/"
            target="_blank"
            className={classes.shortcut}
          >
            <div>
              <Eye size={20} />
              <span>Se hjemmeside</span>
            </div>

            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </section>
  );
}
