import type { Metadata } from "next";
import Link from "next/link";
import { HospitalScene } from "@/components/art/Scenes";
import { Hero } from "@/components/Hero";
import { HospitalNetwork } from "@/components/Sections";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Hospital network", description: "Hospitals you can choose when you send an enquiry to UmeHealthTech." };

const checks = [
  ["Who will operate", "Ask for the surgeon's name, specialist qualification and medical council registration."],
  ["What happens in an emergency", "Ask whether the hospital has intensive care, or where you would be moved."],
  ["What the bill includes", "Ask for a written estimate covering the room, anaesthesia, tests, medicines and follow-up visits."],
  ["Who you call afterwards", "Ask for a number that is answered at night and on holidays."],
];

export default function Hospitals() {
  return (
    <>
      <Hero title="A network of hospitals" tone="hero-wide bg-mint text-night" art={<HospitalScene play className="absolute bottom-0 left-1/2 aspect-5/2 h-full -translate-x-1/2" />}>
        <p>Name the hospital you prefer in your enquiry, or leave it open and tell us your city.</p>
        <div className="hero-actions"><Link href="/contact" className="btn btn-night">Patient enquiry</Link></div>
      </Hero>
      <div className="wrap section">
        <h2 className="mb-8">Partner hospitals</h2>
        <HospitalNetwork />
        <h2 className="mt-24 mb-10">Four things to ask any hospital</h2>
        <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {checks.map(([t, d]) => <Reveal as="li" key={t}><h3>{t}</h3><p className="mt-2 max-w-md">{d}</p></Reveal>)}
        </ul>
        <Link href="/contact" className="btn btn-solid mt-14">Patient enquiry</Link>
      </div>
    </>
  );
}
