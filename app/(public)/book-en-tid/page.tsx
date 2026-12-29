import CTA from "@/components/public/CTA";
import BookingForm from "@/components/public/book-en-tid/BookingForm";
import MiniHero from "@/components/public/MiniHero";
import { Suspense } from "react";
import { Metadata } from "next";
import Loading from "@/app/loading";

export const metadata: Metadata = {
  title: "Book en tid | Snude Pelspleje",
  description:
    "Book en tid til professionel hundepleje hos Snude Pelspleje. Send en bookingforespørgsel, og find en tid, der passer dig og din firbenede ven.",
  openGraph: {
    title: "Book en tid | Snude Pelspleje",
    description:
      "Send en bookingforespørgsel hos Snude Pelspleje, og find en tid til kærlig og professionel pelspleje af din hund.",
    type: "website",
    url: "https://snudepelspleje.dk/book-en-tid",
    siteName: "Snude Pelspleje",
    locale: "da_DK",
  },
};

export default function Booking(){
    return (
      <main>
        <MiniHero>
          <h1>Book en tid</h1>
          <p>Vælg behandling, dato og tidspunkt, der passer dig og din fibenede ven.</p>
        </MiniHero>
        <section>
            <div className="container">
            <Suspense fallback={<Loading />}>
              <BookingForm />
            </Suspense>
                
            </div>
        </section>
        <CTA/>
      </main>
    );
}