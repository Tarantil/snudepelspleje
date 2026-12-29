import type { Metadata } from "next";
import { Nunito, Open_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const nunito = Nunito({
  weight:'variable',
  variable: "--font-nunito",
  subsets: ["latin"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Små snuder. Stor kærlighed.",
  description: "Professionel pelspleje til hunde og katte i rolige og trygge omgivelser",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="da" className={`${nunito.variable} ${openSans.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
