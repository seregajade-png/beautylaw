import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Playfair_Display, Cormorant_Garamond, Inter, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Елена Анатольевна — бьюти-юрист, эксперт в медицинском праве",
    template: "%s — Елена Анатольевна",
  },
  description:
    "Досудебное урегулирование споров в эстетической медицине и бьюти-индустрии. Юридический аудит, пакеты документов, сопровождение проверок. Санкт-Петербург и онлайн.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" data-font-set="a" className={`${playfair.variable} ${cormorant.variable} ${inter.variable} ${montserrat.variable}`}>
      <body>
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
