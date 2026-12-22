import type { Metadata } from "next";
import Link from "next/link";
import { HeroScene } from "@/components/art/Scenes";
import { PageHead, WhyChoose } from "@/components/Sections";

export const metadata: Metadata = { title: "About", description: "What UmeHealthTech does, and what it leaves to doctors." };

export default function About() {
  return (
    <>
      <div className="[&_.pb-10]:pb-0"><PageHead title="We help you ask, before you agree" art={<HeroScene className="w-full" />}>UmeHealthTech connects people who may need surgery with hospitals that offer it.</PageHead></div>
      <section className="section wrap grid gap-12 md:grid-cols-2">
        <div className="rounded-3xl bg-mint p-8 sm:p-10">
          <h2 className="text-4xl">What we do</h2>
          <ul className="mt-6 grid gap-4 text-xl">
            <li>Explain common surgeries in plain language, with their limits and risks.</li>
            <li>Take one enquiry with your city, preferred hospital and date.</li>
            <li>Contact you by phone or WhatsApp about that enquiry.</li>
          </ul>
        </div>
        <div className="on-dark rounded-3xl bg-green p-8 text-white sm:p-10">
          <h2 className="text-4xl">What we leave to doctors</h2>
          <ul className="mt-6 grid gap-4 text-xl text-mint">
            <li>Diagnosing you, or telling you which treatment you need.</li>
            <li>Deciding whether surgery is safe for you.</li>
            <li>Carrying out surgery and follow-up care.</li>
          </ul>
        </div>
      </section>
      <section className="wrap pb-[clamp(4.5rem,9vw,8rem)]">
        <h2 className="mb-12">Why choose UmeHealthTech</h2>
        <WhyChoose />
        <Link href="/contact" className="btn btn-solid mt-14">Patient enquiry</Link>
      </section>
    </>
  );
}
