import Link from "next/link";
import { HeroScene, HospitalScene } from "@/components/art/Scenes";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ContactOptions, hasContact, HospitalNetwork, PostList, ResultsGrid, Reviews, WhyChoose } from "@/components/Sections";
import { SurgeryTiles } from "@/components/SurgeryTiles";
import { ThreadSteps } from "@/components/ThreadSteps";
import { reviews, stats } from "@/lib/site";

function Heading({ title, href, more }: { title: string; href: string; more: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <h2>{title}</h2>
      <Link href={href} className="link">{more}</Link>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="on-dark overflow-hidden bg-green text-white">
        <div className="wrap grid gap-x-8 lg:min-h-[min(46rem,calc(100dvh-4.5rem))] lg:grid-cols-[6fr_5fr]">
          <div className="self-center pt-14 pb-10 lg:py-20">
            <h1>From first question to full recovery.</h1>
            <p className="mt-7 max-w-lg text-xl text-mint">UmeHealthTech connects patients with hospitals for cosmetic, lipoma, piles and fistula surgery. Read the facts, then send one enquiry.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#enquiry" className="btn btn-solid">Patient enquiry</a>
              <Link href="/procedures" className="btn btn-line">See surgeries</Link>
            </div>
          </div>
          <HeroScene className="mx-auto w-full max-w-xl self-end lg:max-w-none" />
        </div>
      </section>

      <section className="section wrap">
        <Heading title="Surgeries we help with" href="/procedures" more="All surgeries" />
        <SurgeryTiles />
      </section>

      <section className="section bg-mint">
        <div className="wrap">
          <h2 className="mx-auto mb-12 max-w-2xl md:text-center">One thread, four steps</h2>
          <ThreadSteps />
        </div>
      </section>

      <section className="section wrap grid gap-12 lg:grid-cols-[4fr_7fr]">
        <h2 className="lg:sticky lg:top-28 lg:self-start">Why choose UmeHealthTech</h2>
        <WhyChoose />
      </section>

      {stats.length > 0 && (
        <section className="wrap pb-20" aria-label="Key figures">
          <dl className="grid gap-8 sm:grid-cols-3">
            {stats.map((s) => <div key={s.label} className="flex flex-col-reverse"><dt>{s.label}</dt><dd className="font-display text-6xl font-extrabold">{s.value}</dd></div>)}
          </dl>
        </section>
      )}

      <section className="overflow-hidden bg-mint pt-[clamp(4.5rem,9vw,8rem)]">
        <div className="wrap">
          <Heading title="A network of hospitals" href="/hospitals" more="All hospitals" />
          <HospitalNetwork />
        </div>
        <HospitalScene className="mx-auto mt-10 w-[170%] max-w-7xl -translate-x-[20%] sm:w-full sm:translate-x-0" />
      </section>

      <section id="enquiry" className="on-dark section bg-green text-white">
        <div className="wrap grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-14">
          <div>
            <h2>Patient enquiry</h2>
            <p className="mt-5 max-w-sm text-xl text-mint">Fill this in once. Ask us to call you, or send the same details on WhatsApp.</p>
          </div>
          <div className="rounded-3xl bg-white p-6 text-night sm:p-10"><EnquiryForm /></div>
        </div>
      </section>

      <section className="section wrap">
        <Heading title="What each surgery changes" href="/results" more="All before and after" />
        <ResultsGrid limit={3} />
      </section>

      {reviews.length > 0 && <section className="wrap pb-24"><h2 className="mb-10">What patients say</h2><Reviews /></section>}

      <section className="wrap pb-[clamp(4.5rem,9vw,8rem)]">
        <Heading title="Read before you decide" href="/blog" more="All guides" />
        <PostList limit={3} />
      </section>

      {hasContact && <section className="section bg-mint"><div className="wrap"><h2 className="mb-10">Reach us</h2><ContactOptions /></div></section>}
    </>
  );
}
