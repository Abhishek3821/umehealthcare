import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Faqs } from "@/components/Faqs";
import { Photo } from "@/components/Photo";
import { Steps } from "@/components/Steps";

export const metadata: Metadata = { title: "How it works", description: "What happens after you send a surgery enquiry to UME Healthcare." };

export default function HowItWorks() {
  return (
    <>
      <Hero title="What happens after you enquire" art={<Photo name="step-exam" alt="A doctor examining a patient" preload />}>
        <p>From your first message to your decision: you enquire, we contact you, a hospital doctor examines you, and you decide.</p>
        <div className="hero-actions">
          <Link href="/contact" className="btn btn-solid">Patient enquiry</Link>
          <a href="#questions" className="btn btn-line">Questions</a>
        </div>
      </Hero>
      <section className="on-dark section bg-night text-white"><div className="wrap"><h2 className="mb-10">The four steps</h2><Steps /></div></section>
      <section id="questions" className="section wrap grid gap-10 lg:grid-cols-[4fr_7fr]">
        <h2>Common questions</h2>
        <div>
          <div className="border-t border-night"><Faqs /></div>
          <Link href="/contact" className="btn btn-solid mt-10">Patient enquiry</Link>
        </div>
      </section>
    </>
  );
}
