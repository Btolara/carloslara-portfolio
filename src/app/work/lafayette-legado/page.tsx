import type { Metadata } from "next";
import { Montserrat, TASA_Explorer } from "next/font/google";
import LafayetteSlide from "@/components/case/LafayetteSlide";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const tasa = TASA_Explorer({
  variable: "--font-tasa",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Un legado que tejemos juntos | Carlos Lara",
  description: "Lafayette digital campaign, 2024.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main className={`${montserrat.variable} ${tasa.variable} min-h-screen bg-[#F5F4F0]`}>
      <LafayetteSlide />
    </main>
  );
}
