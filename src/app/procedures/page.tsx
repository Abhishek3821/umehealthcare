import type { Metadata } from "next";
import Link from "next/link";
import { PlayArt } from "@/components/art/SurgeryArt";
import { toneOf } from "@/components/art/tones";
import { Hero } from "@/components/Hero";
import { getProcedure } from "@/lib/procedures";
import { SurgeryTiles } from "@/components/SurgeryTiles";

export const metadata: Metadata = { title: "Surgeries", description: "Breast, nose, liposuction, lipoma, piles and fistula surgery: recovery, limits and risks." };

export default function Procedures() {
  return (
    <>
      <Hero title="Surgeries, explained plainly" tone="bg-thread text-night" art={
        <div className="grid h-full grid-cols-3 gap-3 pb-5 lg:grid-cols-2 lg:grid-rows-2 lg:gap-4 lg:py-8">
          {["breast-reduction", "liposuction", "lipoma-removal", "rhinoplasty"].map((slug) => (
            <Link key={slug} href={`/procedures/${slug}`} aria-label={getProcedure(slug)?.name} className={`min-h-0 overflow-hidden rounded-3xl last:hidden lg:last:block ${toneOf(slug)}`}>
              <PlayArt slug={slug} className="h-full" />
            </Link>
          ))}
        </div>
      }>
        <p>Each page covers who it suits, how it is done, recovery, limits and risks.</p>
        <div className="hero-actions"><a href="#all" className="btn btn-night">See all surgeries</a></div>
      </Hero>
      <div id="all" className="wrap section"><SurgeryTiles heading="h2" /></div>
    </>
  );
}
