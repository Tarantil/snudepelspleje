import Hero from "@/components/public/Hero";
import classes from "./page.module.css";
import Work from "@/components/public/galleri/Work";
import CTA from "@/components/public/CTA";
import { createClient } from "@/lib/supabaseServer";

export default async function Galleri() {
  const supabase = await createClient();

  const { data: works, error } = await supabase
    .from("works")
    .select("*")
    .eq("is_published", true)
    .order("display_order", { ascending: true });
  
  if (error) {
    console.error("Error fetching works:", error);
  }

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
          <div className={classes.grid}>
            {works?.map((work) => (
              <Work key={work.id} {...work} />
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}