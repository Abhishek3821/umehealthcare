import type { Metadata } from "next";
import { PageHead } from "@/components/Hero";
import { SurgeryGrid } from "@/components/SurgeryGrid";

export const metadata: Metadata = { title: "Surgeries", description: "Breast, nose, liposuction, lipoma, piles and fistula surgery: recovery, limits and risks." };

export default function Procedures() {
  return (
    <>
      <PageHead title="Surgeries, explained plainly"><p>Each page covers who it suits, how it is done, recovery, limits and risks.</p></PageHead>
      <div className="wrap py-12 pb-[clamp(4rem,8vw,7.5rem)]"><h2 className="sr-only">All surgeries</h2><SurgeryGrid /></div>
    </>
  );
}
