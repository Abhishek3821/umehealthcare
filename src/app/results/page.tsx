import type { Metadata } from "next";
import { PageHead, ResultsGrid } from "@/components/Sections";

export const metadata: Metadata = { title: "Before and after" };

export default function Results() {
  return (
    <>
      <PageHead title="Before and after">Drag across each picture to compare. It shows what an operation sets out to change, not a promise of your result.</PageHead>
      <div className="wrap section"><ResultsGrid /></div>
    </>
  );
}
