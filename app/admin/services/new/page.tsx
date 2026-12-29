
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import classes from "../../admin.module.css";
import ServiceForm from "@/components/admin/ServiceForm";
import { Metadata } from "next";

export const instant = false;

export const metadata: Metadata = {
  title: "Tilføj behandling | Snude Pelspleje",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NewServicePage() {
  return (
    <section className={classes.page}>
      <Link href="/admin/services" className={classes.backLink}>
        <ArrowLeft size={16} />
        Tilbage til behandlinger
      </Link>

      <header className={classes.header}>
        <div>
          <p className={classes.eyebrow}>Administration</p>
          <h1 className={classes.title}>Tilføj behandling</h1>
          <p className={classes.subtitle}>
            Opret en ny behandling til salonens hjemmeside.
          </p>
        </div>
      </header>

      <div className={classes.content}>
        <ServiceForm mode="create" />
      </div>
    </section>
  );
}
