import type { Metadata } from "next";
import { Great_Vibes, Josefin_Sans, Raleway } from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import { LenisProvider } from "@/components/providers/lenis-provider";

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  weight: "400",
  subsets: ["latin"],
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

const josefinSans = Josefin_Sans({
  variable: "--font-josefin",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "La Nostra Casa | Restaurante Italiano",
  description:
    "Ingredientes de qualidade para manter a rica história, tradição e autenticidade da culinária italiana.",
};





export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${greatVibes.variable} ${raleway.variable} ${josefinSans.variable} h-full antialiased`}
    >
      <body className="font-sans min-h-full flex flex-col">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
