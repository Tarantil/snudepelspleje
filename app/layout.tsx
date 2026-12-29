import type { Metadata } from "next";
import { Nunito, Open_Sans } from "next/font/google";
import "./globals.css";


const nunito = Nunito({
  weight: "variable",
  variable: "--font-nunito",
  subsets: ["latin"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://snudepelspleje.dk"),
  title: {
    default: "Snude Pelspleje | Små snuder. Stor kærlighed.",
    template: "%s | Snude Pelspleje",
  },
  description:
    "Professionel og omsorgsfuld pelspleje til hunde og katte i rolige og trygge omgivelser. Hos Snude Pelspleje er dit kæledyrs trivsel altid i fokus.",
  openGraph: {
    title: "Snude Pelspleje | Små snuder. Stor kærlighed.",
    description:
      "Professionel og omsorgsfuld pelspleje til hunde og katte i rolige og trygge omgivelser.",
    siteName: "Snude Pelspleje",
    type: "website",
    locale: "da_DK",
    url: "/",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Snude Pelspleje – Små snuder. Stor kærlighed.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Snude Pelspleje | Små snuder. Stor kærlighed.",
    description:
      "Professionel og omsorgsfuld pelspleje til hunde og katte.",
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="da" className={`${nunito.variable} ${openSans.variable}`}>
      <body>
        <div id="lightbox"></div>
        {children}
      </body>
    </html>
  );
}