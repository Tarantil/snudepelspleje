import Hero from "@/components/public/Hero";
import Stats from "@/components/public/front-page/Stats";
import TwoColumnSection from "@/components/public/TwoColumnSection";
import Services from "@/components/public/front-page/Services";
import Steps from "@/components/public/front-page/Steps";
import GalleriSection from "@/components/public/front-page/GalleriSection";
import Link from "next/link";
import FAQs from "@/components/public/front-page/FAQs";
import CTA from "@/components/public/CTA";
import classes from "./page.module.css"


import { Heart, House, Leaf, PawPrint } from "lucide-react";

export default function Home() {
  return (
    <div>
      <main>
      <section className={classes.hero}>
            <div className="container">
                <div className={classes.content}>
                <div className="eyebrow">Personlig pelspleje</div>
                <h1>Små snuder. <br/> Stor kærlighed.</h1>
                <p>Professionel pelspleje til hunde og katte i rolige og trygge omgivelser</p>
                    <Link href="/book-en-tid" className={`btn ${classes.btn}`}>Book en tid</Link>
                </div>
            </div>
            <img src="/images/home-11.png" alt="" className={classes.heroImg}/>
            <img src="/images/home-21.png" alt="" className={classes.heroImg2}/>
            <svg className={classes.bubble1} width="922" height="598" viewBox="0 0 922 598" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.9306 554.104C-21.0693 518.604 187.836 311.268 240.931 144.103C326.286 5.03697 477.431 -5.78044 556.931 13.1035C636.431 31.9874 697 157.103 832.431 68.6035C967.861 -19.8964 902.432 261.825 876.431 567.604C787.488 610.478 38.9305 589.604 8.9306 554.104Z" fill="#F4E8D7" strokeWidth="12" stroke="#F4E8D7"/>
            </svg>
            <svg className={classes.bubble2} width="654" height="603" viewBox="0 0 654 603" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.6266 524.652C-14.3723 470.33 64.1996 251.331 191.618 111.892C297.697 13.5159 357.436 3.69135 464.106 6.36488C604.042 18.8314 617.056 51.881 637.598 111.892C663.053 196.814 642.499 506.626 568.101 568.733C493.703 630.84 35.6254 578.974 10.6266 524.652Z" fill="#D0E9E0" strokeWidth="12" stroke="#D0E9E0"/>
            </svg>


        </section>

        <Stats variant="compact"
          items={[
              {
                  icon: <Heart />,
                  title: 'Rolige atmosfære',
              },
              {
                  icon: <Leaf />,
                  title: 'Individuel pleje',
              },
              {
                  icon: <PawPrint />,
                  title: 'Skånsomme produkter',
              },
              {
                  icon: <House />,
                  title: 'Hjemligt miljø',
              },
          ]}/>
        <Services/>
        <Steps/>
        <GalleriSection/>
        <TwoColumnSection 
          left={
              <>
              <img src="/images/portrait2.jpg" alt="Portrait" />
              </>
          }
          right={
          <>
            <div className="eyebrow">Om mig</div>
            <h2>En tryg oplevelse for dit kæledyr</h2>
            <p>Jeg lægger stor vægt på en rolig atmosfære, individuel tilgang og skånsomme produkter. Hvert kæledyr er unikt, og behandlingen tilpasses altid efter behov, temperament og pels.</p>
            <div className="btn-wrap">
              <Link href='/om-mig' className="btn">Læs mere om mig</Link>
            </div>
          </>
          }
        />
        <FAQs/>
        <CTA/>
      </main>
    </div>
  );
}
