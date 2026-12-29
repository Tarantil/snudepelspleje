import TwoColumnSection from "@/components/public/TwoColumnSection";
import CTA from "@/components/public/CTA";
import Hero from "@/components/public/Hero";
import Stats from "@/components/public/front-page/Stats";
import { Award, PawPrint, Scissors } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Om mig | Snude Pelspleje",
  description:
    "Læs historien bag Snude Pelspleje. Mød din groomer, og lær mere om min passion for dyr, professionelle uddannelse og kærlige tilgang til pelspleje.",
  openGraph: {
    title: "Om mig | Snude Pelspleje",
    description:
      "Mød personen bag Snude Pelspleje, og læs om min passion for dyr og mit ønske om at tilbyde tryg og professionel pelspleje.",
    url: "https://snudepelspleje.dk/om-mig",
    siteName: "Snude Pelspleje",
    type: "website",
    locale: "da_DK",
    images: [
      {
        url: "/images/portrait.png",
        alt: "Groomeren bag Snude Pelspleje",
      },
    ],
  },
};

export default function About(){
    return (
        <main>
            <Hero image="/images/portrait.png" link={{url:'/book-en-tid', title:'Book en tid'}}>
            <div className="eyebrow">Om mig</div>
            <h1>Fra kærlighed til dyr til professionel pelspleje</h1>
            <p>Jeg har altid elsket dyr og haft en stor omsorg for deres trivsel. At arbejde med dyr har været min drøm i mange år - og nu er drømmen blevet til virkelighed.</p>
            </Hero>
            <Stats variant="detailed"
            items={[
                {
                    icon: <PawPrint/>,
                    title:"Stor kærlighed til dyr",
                    description:"Dyrs trivsel og velvære er altid i fokus."
                },
                {
                    icon: <Award/>,
                    title:"Fokus på kvalitet",
                    description:"Jeg vælger altid gode og skånsomme produkter."
                }
                ,
                {
                    icon: <Scissors/>,
                    title:"Faglig uddanelse",
                    description:"Jeg har gennemført en professionel groomeruddannelse"
                }
            ]}
            />
            <TwoColumnSection
            left={
                <>
                <img src="/images/portrait2.jpg" alt="Portrait" />
                </>
            }
            right={
                <>
                <h2>Min historie</h2>
                <p>Jeg kommer oprindeligt fra Ukraine, hvor jeg havde specialbutik med dyreartikler. Her lærte jeg, hvor vigtigt der er med kvalitetsprodukter, god rådgivning og at tage ansvar for dyrenes behov.</p>
                <p>Gennem årene er min kærlighed til dyr kun blevet stærkere, og jeg har altid drømt om at arbejde endnu tættere med dem. Derfor har jeg taget en professionel groomeruddannelse, hvor jeg har fået den viden og erfaring, der gør mig klar til at tilbude tryg, omsorgsfuld og professionel pelspleje.</p>
                <p>I dag glæder jeg mig til at byde dig og dit kæledyr velkommen - og til at gøre din hund eller kat både velplejet, sund og glad.</p>
                </>
            }
            />
            <CTA/>
        </main>
    );
}