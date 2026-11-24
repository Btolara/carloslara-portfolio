import type { Metadata } from "next";
import CaseLayout from "@/components/case/CaseLayout";
import { playground } from "@/lib/cases";

export const metadata: Metadata = {
  title: "Playground TV | Carlos Lara",
  description: playground.anchor,
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CaseLayout c={playground} />;
}
