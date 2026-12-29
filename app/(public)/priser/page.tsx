import PriceItem from "@/components/public/priser/PriceItem";
import classes from "./page.module.css";

import { createClient } from "@/lib/supabaseServer";

import { Heart, Info, PawPrint, Sparkles } from "lucide-react";
import MiniHero from "@/components/public/MiniHero";

export default async function Priser() {
  const supabase = await createClient();

  const { data: services, error } = await supabase
    .from("services")
    .select("*")
    .eq("is_published", true)
    .order("display_order", { ascending: true });

  if (error) {
    console.error("Error fetching services:", error);
  }

  const packages = services?.filter(
    (item) => item.pricing_type === "tiered"
  ) ?? [];

  const packagesMini = services?.filter(
    (item) => item.pricing_type === "fixed"
  ) ?? [];

  return (
    <>
      <MiniHero>
        <h1>Pelspleje pakker</h1>
        <p>
            Vælg den pakke, der passer til dit kæledyrs behov.
            Alle priser er vejledende og afhænger af dyrets størrelse,
            pels-type og tilstand.
        </p>
      </MiniHero>

      <section>
        <div className="container">
          <div className={classes.grid}>
            {packages.map((item) => (
              <PriceItem key={item.id} {...item} />
            ))}
          </div>

          <div className={classes.gridMini}>
            {packagesMini.map((item) => (
              <PriceItem key={item.id} {...item} />
            ))}
          </div>

          <div className={classes.footer}>
            <div className={classes.info}>
              <Info strokeWidth={1} />
              <p>
                Prisen kan variere afhængigt af dit kæledyrs størrelse,
                pelstype, tilstand og temperament
              </p>
            </div>

            <div className={classes.icons}>
              <div>
                <div className={classes.icon}>
                  <PawPrint strokeWidth={1} />
                </div>
                <span>Skånsom pleje</span>
              </div>

              <div>
                <div className={classes.icon}>
                  <Heart strokeWidth={1} />
                </div>
                <span>Trygge rammer</span>
              </div>

              <div>
                <div className={classes.icon}>
                  <Sparkles strokeWidth={1} />
                </div>
                <span>Professionelle produkter</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}