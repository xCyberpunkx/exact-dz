import type { Metadata } from "next";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Exact Technologies | Solutions de Traçabilité et Informatique Mobile",
  description: "Exact Technologies se distingue en tant qu'intégrateur leader en traçabilité en Algérie. Spécialistes de la traçabilité et de l'identification par codes-barres.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
