import type { Metadata } from "next";
import { PlayArt } from "@/components/art/SurgeryArt";
import { PageHead } from "@/components/Sections";
import { SurgeryTiles } from "@/components/SurgeryTiles";

export const metadata: Metadata = { title: "Surgeries", description: "Breast, nose, liposuction, lipoma, piles and fistula surgery: recovery, limits and risks." };

export default function Procedures() {
  return (
    <>
      <PageHead title="Surgeries and treatments" art={<PlayArt slug="rhinoplasty" className="aspect-square overflow-hidden rounded-3xl bg-coral" />}>
        Each page covers who it suits, how it is done, recovery, limits and risks.
      </PageHead>
      <div className="wrap section"><SurgeryTiles heading="h2" /></div>
    </>
  );
}
