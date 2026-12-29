import Hero from "@/components/public/Hero";
import CTA from "@/components/public/CTA";
import BookingForm from "@/components/public/book-en-tid/BookingForm";
import MiniHero from "@/components/public/MiniHero";
export default function Booking(){
    return (
      <main>
        <MiniHero>
          <h1>Book en tid</h1>
          <p>Vælg behandling, dato og tidspunkt, der passer dig og din fibenede ven.</p>
        </MiniHero>
        <section>
            <div className="container">
                <BookingForm />
            </div>
        </section>
        <CTA/>
      </main>
    );
}