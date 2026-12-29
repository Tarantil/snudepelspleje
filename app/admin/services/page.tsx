import Link from "next/link";
import { Plus, Scissors, Pencil } from "lucide-react";

import { requireAdmin } from "@/lib/supabase/auth";
import classes from "../admin.module.css";
import { Service } from "@/types/services";
import DeleteServiceButton from "@/components/admin/DeleteServiceButton";
import { Metadata } from "next";

export const instant = false;

export const metadata: Metadata = {
  title: "Behandlinger | Snude Pelspleje",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminServicesPage() {
  const supabase = await requireAdmin();

  const { data: services, error } = await supabase
    .from("services")
    .select("*")
    .order("display_order", { ascending: true });

    const typedServices = services as Service[] | null;

  if (error) {
    throw new Error("Kunne ikke hente behandlinger.");
  }

  return (
    <section className={classes.page}>
      <header className={classes.header}>
        <div>
          <p className={classes.eyebrow}>Administration</p>
          <h1 className={classes.title}>Behandlinger</h1>
          <p className={classes.subtitle}>
            Administrer salonens behandlinger, priser og varighed.
          </p>
        </div>

        <Link href="/admin/services/new" className="btn btn-mini">
          <Plus size={18} />
          <span>Tilføj behandling</span>
        </Link>
      </header>

      <div className={classes.content}>
        <div className={classes.resultsHeader}>
          <h2>Alle behandlinger</h2>
          <span>{typedServices?.length ?? 0} behandlinger</span>
        </div>

        {!typedServices || typedServices.length === 0 ? (
          <div className={classes.emptyState}>
            <div className={classes.emptyIcon}>
              <Scissors size={28} strokeWidth={1.5} />
            </div>

            <h3>Ingen behandlinger endnu</h3>

            <p>Tilføj salonens første behandling.</p>

            <Link href="/admin/services/new" className={classes.emptyButton}>
              <Plus size={18} />
              Tilføj første behandling
            </Link>
          </div>
        ) : (
        <div className={classes.grid}>
            {typedServices.map((service) => (
              <article key={service.id} className={classes.serviceCard}>
                <div className={classes.serviceCardContent}>
                  <div className={classes.serviceCardHeading}>
                    <div>
                      <h3>{service.name}</h3>
                      <p className={classes.serviceDuration}>
                        {service.duration} min.
                      </p>
                    </div>
          
                    <span
                      className={`${classes.status} ${
                        service.is_published
                          ? classes.published
                          : classes.unpublished
                      }`}
                    >
                      {service.is_published ? "Publiceret" : "Ikke publiceret"}
                    </span>
                  </div>
          
                  <p className={classes.serviceDescription}>
                    {service.description}
                  </p>
          
                  <div className={classes.servicePrices}>
                  {service.pricing_type === "tiered" &&
                    service.prices?.map((priceItem) => (
                        <div key={priceItem.size} className={classes.servicePrice}>
                        <span>{priceItem.size}:</span>
                        <strong>{priceItem.price} kr.</strong>
                        </div>
                    ))}
          
                    {service.pricing_type === "fixed" && (
                      <div className={classes.servicePrice}>
                        <strong>{service.price} kr.</strong>
                      </div>
                    )}
                  </div>
          
                  <div className={classes.cardActions}>
                    <Link
                      href={`/admin/services/${service.id}/edit`}
                      className={classes.editButton}
                    >
                      <Pencil size={17} />
                      Rediger
                    </Link>
                    <DeleteServiceButton serviceId={service.id} />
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