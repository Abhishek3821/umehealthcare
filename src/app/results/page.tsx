import type { Metadata } from "next";
import { Compare } from "@/components/Compare";
import { Hero } from "@/components/Hero";
import { ResultsGrid } from "@/components/Sections";

export const metadata: Metadata = { title: "Before and after" };

export default function Results() {
  return (
    <>
      <Hero title="Before and after" plain art={<Compare fill slug="liposuction" label="Liposuction" />}>
        <p>Drag across the picture to compare. It shows what an operation sets out to change, not a promise of your result.</p>
        <div className="hero-actions"><a href="#all" className="btn btn-solid">Compare every surgery</a></div>
      </Hero>
      <div id="all" className="wrap section">
        <h2 className="mb-10">Every surgery, side by side</h2>
        <ResultsGrid />
      </div>
    </>
  );
}
