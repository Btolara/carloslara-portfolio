import type { Metadata } from "next";
import CaseLayout from "@/components/case/CaseLayout";
import { storyplai } from "@/lib/cases";

export const metadata: Metadata = {
  title: "Storyplai | Carlos Lara",
  description: storyplai.anchor,
};

export default function Page() {
  return <CaseLayout c={storyplai} />;
}
