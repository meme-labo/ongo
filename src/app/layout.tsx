import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "ONGO — Chaque pas te rapproche du sommet",
  description:
    "Le tapis de marche qui transforme ton salon en terrain d'ascension. Discipline, performance, esthétique.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${bebasNeue.variable} ${manrope.variable}`}>
      <body className="bg-noir text-creme min-h-screen">
        {children}
      </body>
    </html>
  );
}
