import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import PlaygroundSlide from "@/components/case/PlaygroundSlide";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Cartoons that sound like home | Carlos Lara",
  description: "Playground TV digital campaigns, 2021 to 2023.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main className={`${montserrat.variable} min-h-screen bg-white`}>
      <PlaygroundSlide />
    </main>
  );
}
