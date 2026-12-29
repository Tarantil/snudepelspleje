import { Suspense } from "react";
import Hero from "@/components/public/Hero";
import classes from "./page.module.css";
import Work from "@/components/public/galleri/Work";
import CTA from "@/components/public/CTA";
import { createPublicServerClient } from "@/lib/supabasePublicServer";
import { Metadata } from "next";
import Loading from "@/app/loading";

export const metadata: Metadata = {
  title: "Galleri | Se før og efter billeder af hunde",
  description:
    "Se billeder fra Snude Pelspleje – hundeklip, pelspleje og flotte før- og efterresultater. Find inspiration til din hunds næste grooming.",
  openGraph: {
    title: "Galleri | Snude Pelspleje",
    description:
      "Se før- og efterbilleder af hunde efter professionel pelspleje hos Snude Pelspleje.",
    type: "website",
    url: "https://snudepelspleje.dk/galleri",
    siteName: "Snude Pelspleje",
    locale: "da_DK",
  },
};

async function GalleryContent() {
  const supabase = createPublicServerClient();

  const { data: works, error } = await supabase
    .from("works")
    .select("*")
    .eq("is_published", true)
    .order("display_order", { ascending: true });

  if (error) {
    console.error("Error fetching works:", error);
    return <p>Kunne ikke indlæse galleriet.</p>;
  }

  return (
    <div className={classes.grid}>
      {works?.map((work) => (
        <Work key={work.id} {...work} />
      ))}
    </div>
  );
}

export default function Galleri() {
  return (
    <main>
      <Hero
        image="/images/galleri-banner.png"
        link={{ url: "/book-en-tid", title: "Book en tid" }}
        limitHeight={true}
      >
        <div className="eyebrow">Galleri</div>

        <h1>Små forandringer, stor forskel</h1>

        <p>
          Se eksempler på før og efter, og få en idé om, hvad jeg kan gøre
          for dit kæledyr. Hver behandling tilpasses individuelt med fokus
          på trivsel, komfort og et flot resultat.
        </p>
      </Hero>

      <section>
        <div className="container">
          <Suspense fallback={<Loading />}>
            <GalleryContent />
          </Suspense>
        </div>
      </section>

      <CTA />
    </main>
  );
}
