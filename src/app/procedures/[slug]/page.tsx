import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PlayArt } from "@/components/art/SurgeryArt";
import { toneOf } from "@/components/art/tones";
import { Hero } from "@/components/Hero";
import { SurgeryStory } from "@/components/SurgeryStory";
import { getProcedure, procedures } from "@/lib/procedures";

export function generateStaticParams() {
  return procedures.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/procedures/[slug]">): Promise<Metadata> {
  const p = getProcedure((await params).slug);
  return p ? { title: p.name, description: p.summary } : {};
}

export default async function ProcedurePage({ params }: PageProps<"/procedures/[slug]">) {
  const p = getProcedure((await params).slug);
  if (!p) notFound();
  const parts = [
    { title: "Who it suits", body: p.suits },
    { title: "How it is done", body: p.method },
    { title: "Recovery", body: p.recovery },
    { title: "What it can't do", body: p.limits },
    { title: "Risks to discuss", body: p.risks },
  ];
  const light = toneOf(p.slug).includes("text-night");
  const others = procedures.filter((o) => o.slug !== p.slug);
  return (
    <>
      <Hero title={p.name} tone={`${light ? "" : "on-dark"} ${toneOf(p.slug)}`} bleed art={<PlayArt slug={p.slug} className="h-full" />}>
        <p>{p.summary}</p>
        <div className="hero-actions">
          <a href="#enquiry" className={`btn ${light ? "btn-night" : "btn-solid"}`}>Patient enquiry</a>
          <a href="#details" className="btn btn-line">Read the details</a>
        </div>
      </Hero>
      <div id="details"><SurgeryStory slug={p.slug} parts={parts} /></div>
      <section id="enquiry" className="section bg-mint">
        <div className="wrap grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-14">
          <h2>Ask about {p.name.toLowerCase()}</h2>
          <div className="rounded-3xl bg-white p-6 sm:p-10"><EnquiryForm surgery={p.slug} /></div>
        </div>
      </section>
      <nav aria-label="Other surgeries" className="section wrap">
        <h2 className="text-3xl">Other surgeries</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {others.map((o) => <li key={o.slug}><Link className="btn btn-line" href={`/procedures/${o.slug}`}>{o.name}</Link></li>)}
        </ul>
      </nav>
    </>
  );
}
