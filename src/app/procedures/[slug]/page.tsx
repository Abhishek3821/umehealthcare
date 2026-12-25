import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Compare } from "@/components/Compare";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PlayArt } from "@/components/art/SurgeryArt";
import { toneOf } from "@/components/art/tones";
import { Hero } from "@/components/Hero";
import { Photo } from "@/components/Photo";
import { getPost, posts } from "@/lib/posts";
import { concerns, getProcedure, procedures } from "@/lib/procedures";

// Every slug is prerendered, so these pages do not need a loading shell.
export const instant = false;

export function generateStaticParams() {
  return procedures.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/procedures/[slug]">): Promise<Metadata> {
  const p = getProcedure((await params).slug);
  return p ? { title: p.name, description: p.summary } : {};
}

const insurance: Record<string, string> = {
  "breast-augmentation": "Usually not covered",
  rhinoplasty: "Usually not covered",
  liposuction: "Usually not covered",
  "piles-surgery": "Often covered, sometimes after a waiting period",
  "fistula-surgery": "Often covered, sometimes after a waiting period",
};

const questions: Record<string, string[]> = {
  "breast-augmentation": ["Which implant, or fat transfer, and why that one for me?", "What follow-up or scans will the implant need?", "Where will the scar be?", "What happens if I want it changed or removed later?"],
  "breast-reduction": ["Where will the scars be, and how do they usually fade?", "Could this affect breastfeeding or nipple sensation?", "What size is realistic for my frame?", "Could insurance treat this as a medical need in my case?"],
  rhinoplasty: ["Will this change how I breathe?", "Are the cuts only inside the nose?", "When will the swelling be gone enough to judge the shape?", "How often do your patients need a second operation?"],
  liposuction: ["Is my problem fat, loose skin or muscle?", "How much can safely be removed in one session?", "How long do I wear the compression garment?", "How do you lower the risk of clots?"],
  "lipoma-removal": ["Does this lump need a scan first?", "Will it be sent for testing, and when do I get the report?", "Local or general anaesthesia?", "Can it come back?"],
  "piles-surgery": ["What grade are my piles, and do I need surgery at all?", "Which method do you suggest, and why?", "How will pain be managed in the first week?", "What should I do if there is bleeding at home?"],
  "fistula-surgery": ["Do I need an MRI to map the tunnel?", "How much of the sphincter muscle does it cross?", "What is the chance it comes back?", "Who dresses the wound, and for how long?"],
};

const tabs = [["Is it for you", "suits"], ["The operation", "method"], ["Recovery", "recovery"], ["Risks", "risks"], ["Enquire", "enquiry"]];

export default async function ProcedurePage({ params }: PageProps<"/procedures/[slug]">) {
  const p = getProcedure((await params).slug);
  if (!p) notFound();
  const facts = [
    ["Anaesthesia", p.glance?.anaesthesia],
    ["Back to work", p.glance?.backToWork],
    ["While you heal", p.glance?.healing],
    ["Health insurance", insurance[p.slug] ?? "Ask your insurer"],
  ];
  // Written once, in the preparation guide.
  const prepare = getPost("preparing-for-surgery")!.sections;
  const others = procedures.filter((o) => o.slug !== p.slug);
  const guide = posts.find((x) => x.related === p.slug) ?? posts.find((x) => x.slug === "questions-to-ask-your-surgeon");
  return (
    <>
      <Hero title={p.name} art={<div className={`h-full ${toneOf(p.slug)}`}><PlayArt slug={p.slug} className="h-full" /></div>}>
        <p>{p.summary}</p>
        <div className="hero-actions">
          <a href="#enquiry" className="btn btn-solid">Patient enquiry</a>
          <a href="#suits" className="btn btn-line">Read the details</a>
        </div>
      </Hero>

      <dl className="grid grid-cols-2 gap-px border-b border-line bg-white/15 lg:grid-cols-4">
        {facts.map(([label, value]) => (
          <div key={label} className="bg-night px-5 py-6 text-white lg:px-8 lg:py-8">
            <dt className="text-base text-thread">{label}</dt>
            <dd className="mt-2 text-lg leading-snug font-medium lg:text-xl">{value ?? "Ask your surgeon"}</dd>
          </div>
        ))}
      </dl>

      <nav aria-label="On this page" className="sticky top-18 z-10 border-b border-line bg-white">
        <ul className="wrap flex gap-1 overflow-x-auto">
          {tabs.map(([label, id]) => <li key={id}><a href={`#${id}`} className="nav-link block px-3 py-4 text-base font-medium whitespace-nowrap">{label}</a></li>)}
        </ul>
      </nav>

      <section id="suits" className="section wrap grid scroll-mt-16 items-center gap-10 lg:grid-cols-[6fr_5fr] lg:gap-16">
        <div>
          {concerns[p.slug] && <p className="mb-4 text-xl font-medium text-leaf">{concerns[p.slug]}?</p>}
          <h2>Is it for you?</h2>
          <p className="mt-5 text-xl leading-relaxed">{p.suits}</p>
          <div className="panel mt-8 border-t-4 border-t-thread p-6 shadow-lift sm:p-8">
            <h3>What it can&apos;t do</h3>
            <p className="mt-3 text-lg text-quiet">{p.limits}</p>
          </div>
        </div>
        <figure>
          <Compare slug={p.slug} label={p.name} />
          <figcaption className="mt-3 text-base text-quiet">Drag to compare. A computer-made illustration, not a patient.</figcaption>
        </figure>
      </section>

      <section id="method" className="section scroll-mt-16 bg-porcelain">
        <div className="wrap grid gap-10 lg:grid-cols-[4fr_7fr]">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <h2>The operation</h2>
            <p className="mt-5 text-xl leading-relaxed">{p.method}</p>
          </div>
          <div>
            <h3 className="mb-4">Before the day</h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {prepare.map((s) => (
                <li key={s.heading} className="panel p-6">
                  <h4 className="text-lg leading-snug font-medium">{s.heading}</h4>
                  <p className="mt-2 text-quiet">{s.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="recovery" className="section wrap grid scroll-mt-16 gap-10 lg:grid-cols-[4fr_7fr]">
        <h2>Recovery</h2>
        <div>
          <p className="text-2xl leading-snug font-medium">{p.recovery}</p>
          <p className="mt-4 text-quiet">Typical figures for planning. Your surgeon gives yours after examining you.</p>
          <Link href="/#leave" className="link mt-6 inline-block">Work out your time off</Link>
        </div>
      </section>

      <section id="risks" className="on-dark section scroll-mt-16 bg-night text-white">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[4fr_7fr]">
            <h2>Risks to discuss</h2>
            <div>
              <p className="text-2xl leading-snug font-medium">{p.risks}</p>
              <p className="mt-4 text-sage">Ask how often each happens with your surgeon, and what is done if it does.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap grid gap-10 lg:grid-cols-[4fr_7fr]">
        <div>
          <h2>Take these to your surgeon</h2>
          <p className="mt-4 max-w-sm text-lg text-quiet">Questions about {p.name.toLowerCase()} worth asking before you agree.</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {questions[p.slug]?.map((q) => <li key={q} className="border-l-4 border-thread bg-porcelain p-6 text-xl leading-snug font-medium">{q}</li>)}
        </ul>
      </section>

      <section id="enquiry" className="section scroll-mt-16 bg-porcelain">
        <div className="wrap grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-14">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <h2>Ask about {p.name.toLowerCase()}</h2>
            <p className="mt-5 max-w-sm text-xl">Fill this in once. Ask us to call you, or send the same details on WhatsApp.</p>
            <p className="mt-4 text-quiet">In an emergency, go to the nearest hospital or call 112.</p>
          </div>
          <div className="panel border-t-4 border-t-leaf p-6 shadow-lift sm:p-10"><EnquiryForm surgery={p.slug} /></div>
        </div>
      </section>

      {guide && (
        <section className="section wrap">
          <Link href={`/blog/${guide.slug}`} className="on-dark group grid bg-night text-white md:grid-cols-2">
            <div className="relative min-h-64 overflow-hidden"><Photo name={`guides/${guide.slug}`} alt="" sizes="(min-width: 768px) 40rem, 100vw" className="transition-transform duration-700 group-hover:scale-105" /></div>
            <div className="flex flex-col justify-center p-7 sm:p-12">
              <p className="text-thread">A guide to read first</p>
              <h2 className="mt-3 text-3xl sm:text-4xl">{guide.title}</h2>
              <p className="mt-4 text-sage">{guide.excerpt}</p>
              <span className="btn btn-solid mt-8 self-start">Read the guide</span>
            </div>
          </Link>
        </section>
      )}

      <nav aria-label="Other surgeries" className="wrap pb-[clamp(4rem,8vw,7.5rem)]">
        <h2 className="mb-10">Other surgeries</h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/procedures/${o.slug}`} className="group block">
                <div className={`overflow-hidden ${toneOf(o.slug)}`}><PlayArt slug={o.slug} className="aspect-square transition-transform duration-500 group-hover:scale-105" /></div>
                <p className="mt-3 font-medium group-hover:text-leaf">{o.name}</p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
