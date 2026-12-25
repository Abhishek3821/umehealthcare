import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Photo } from "@/components/Photo";
import { WhyChoose } from "@/components/Sections";

export const metadata: Metadata = { title: "About", description: "What UME Healthcare does, and what it leaves to doctors." };

const does = [
  "Explain common surgeries in plain language, with their limits and risks.",
  "Take one enquiry with your city, preferred hospital and date.",
  "Contact you by phone or WhatsApp about that enquiry.",
];
const leaves = [
  "Diagnosing you, or telling you which treatment you need.",
  "Deciding whether surgery is safe for you.",
  "Carrying out surgery and follow-up care.",
];

export default function About() {
  return (
    <>
      <Hero title="We help you ask, before you agree" art={<Photo name="about" alt="A woman holding her medical file, listening to a doctor" preload className="object-[50%_30%]" />}>
        <p>UME Healthcare connects people who may need surgery with hospitals that offer it.</p>
        <div className="hero-actions">
          <Link href="/contact" className="btn btn-solid">Patient enquiry</Link>
          <Link href="/how-it-works" className="btn btn-line">How it works</Link>
        </div>
      </Hero>
      <section className="section bg-porcelain">
        <div className="wrap grid gap-5 md:grid-cols-2">
          {([["What we do", does, "border-t-leaf"], ["What we leave to doctors", leaves, "border-t-thread"]] as const).map(([title, items, edge]) => (
            <div key={title} className={`panel border-t-4 p-6 shadow-lift sm:p-10 ${edge}`}>
              <h2 className="mb-4 text-3xl">{title}</h2>
              <ul className="text-xl">{items.map((t) => <li key={t} className="border-b border-line py-4 last:border-b-0">{t}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section className="section wrap grid gap-10 lg:grid-cols-[4fr_7fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2>Why choose UME Healthcare</h2>
          <Link href="/contact" className="btn btn-solid mt-8">Patient enquiry</Link>
        </div>
        <WhyChoose />
      </section>
    </>
  );
}
