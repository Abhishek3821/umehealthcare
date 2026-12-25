import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { CostGuide, HospitalQuestions } from "@/components/HomeSections";
import { Photo } from "@/components/Photo";
import { HospitalNetwork } from "@/components/Sections";

export const metadata: Metadata = { title: "Hospital network", description: "Hospitals you can choose when you send an enquiry to UME Healthcare." };

export default function Hospitals() {
  return (
    <>
      <Hero title="A network of hospitals" art={<Photo name="hospitals" alt="The entrance of a modern hospital building" sizes="(min-width: 1024px) 62vw, 100vw" preload />}>
        <p>Name the hospital you prefer in your enquiry, or leave it open and tell us your city.</p>
        <div className="hero-actions"><Link href="/contact" className="btn btn-solid">Patient enquiry</Link></div>
      </Hero>
      <section className="section wrap grid gap-10 lg:grid-cols-[4fr_7fr]">
        <h2>Partner hospitals</h2>
        <HospitalNetwork />
      </section>
      <section className="section bg-porcelain">
        <div className="wrap">
          <h2 className="mb-10">Four things to ask any hospital</h2>
          <HospitalQuestions />
        </div>
      </section>
      <section className="on-dark section bg-night text-white"><CostGuide /></section>
    </>
  );
}
