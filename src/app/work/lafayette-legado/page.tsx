import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import LafayetteSlide from "@/components/case/LafayetteSlide";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Un legado que tejemos juntos | Carlos Lara",
  description: "Lafayette digital campaign, 2024.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main className={`${montserrat.variable} min-h-screen bg-white`}>
      <LafayetteSlide />
    </main>
  );
}
