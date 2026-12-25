import Link from "next/link";
import { HeroTitle } from "./Hero";
import { Photo } from "./Photo";
import { StartEnquiry } from "./StartEnquiry";

const quick = [
  ["Piles", "piles-surgery"],
  ["Fistula", "fistula-surgery"],
  ["Lipoma", "lipoma-removal"],
  ["Liposuction", "liposuction"],
  ["Breast surgery", "breast-reduction"],
];

/** The photograph melts into the page, and the enquiry starter floats across its foot. */
export function HomeHero() {
  return (
    <section data-hero className="home-hero">
      <div className="home-hero-photo">
        <Photo name="home-hero" alt="A doctor talking with a patient across her desk" sizes="(min-width: 1024px) 62vw, 100vw" preload className="object-[50%_32%]" />
      </div>
      <div className="home-hero-copy">
        <HeroTitle title="From first question to full recovery." />
        <p>UME Healthcare connects patients with hospitals for cosmetic, lipoma, piles and fistula surgery. Read the facts, then send one enquiry.</p>
        <ul aria-label="Popular surgeries">
          {quick.map(([label, slug]) => <li key={slug}><Link href={`/procedures/${slug}`}>{label}</Link></li>)}
        </ul>
      </div>
      <div className="home-hero-bar"><StartEnquiry /></div>
    </section>
  );
}
