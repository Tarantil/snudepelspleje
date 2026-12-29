
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { requireAdmin } from "@/lib/supabase/auth";
import classes from "../../../admin.module.css";
import ServiceForm from "@/components/admin/ServiceForm";
import { Metadata } from "next";

type ServicePrice = {
  size: string;
  description: string;
  price: number;
};

type Service = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  animal_type: "dog" | "cat" | "puppy";
  pricing_type: "fixed" | "tiered";
  price: number | null;
  prices: ServicePrice[];
  duration: number;
  includes: string[];
  icon: string | null;
  display_order: number;
  is_published: boolean;
};

type EditServicePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export const instant = false;

export const metadata: Metadata = {
  title: "Rediger behandling | Snude Pelspleje",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function EditServicePage({
  params,
}: EditServicePageProps) {
  const { id } = await params;
  const supabase = await requireAdmin();

  const { data: service, error } = await supabase
    .from("services")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !service) {
    notFound();
  }

  return (
    <section className={classes.page}>
      <Link href="/admin/services" className={classes.backLink}>
        <ArrowLeft size={16} />
        Tilbage til behandlinger
      </Link>

      <header className={classes.header}>
        <div>
          <p className={classes.eyebrow}>Administration</p>
          <h1 className={classes.title}>Rediger behandling</h1>
          <p className={classes.subtitle}>
            Opdater behandlingens information, priser og varighed.
          </p>
        </div>
      </header>

      <div className={classes.content}>
        <ServiceForm
          mode="edit"
          initialData={service as Service}
        />
      </div>
    </section>
  );
}
