import Link from "next/link";
import { BeforeAfter } from "@/components/BeforeAfter";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Faqs } from "@/components/Faqs";
import { HomeHero } from "@/components/HomeHero";
import { CostGuide, HospitalQuestions } from "@/components/HomeSections";
import { LeavePlanner } from "@/components/LeavePlanner";
import { Photo } from "@/components/Photo";
import { SurgeryGrid } from "@/components/SurgeryGrid";
import { ContactOptions, hasContact, HospitalNetwork, PostList, Reviews } from "@/components/Sections";
import { Steps } from "@/components/Steps";
import { reviews, stats } from "@/lib/site";

function Heading({ title, intro, href, more }: { title: string; intro?: string; href?: string; more?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <div>
        <h2>{title}</h2>
        {intro && <p className="mt-4 max-w-xl text-lg text-quiet">{intro}</p>}
      </div>
      {href && <Link href={href} className="link">{more}</Link>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <HomeHero />

      <section className="section wrap">
        <Heading title="What is troubling you?" intro="Start with the problem. Each picture shows what the surgery sets out to change." href="/procedures" more="All surgeries" />
        <SurgeryGrid />
      </section>

      {stats.length > 0 && (
        <section className="wrap pb-20" aria-label="Key figures">
          <dl className="grid gap-8 sm:grid-cols-3">
            {stats.map((s) => <div key={s.label} className="flex flex-col-reverse border-t border-night pt-4"><dt>{s.label}</dt><dd className="text-6xl font-medium tracking-tight">{s.value}</dd></div>)}
          </dl>
        </section>
      )}

      <section className="on-dark section bg-night text-white">
        <div className="wrap">
          <Heading title="How an enquiry works" intro="Four steps. You can stop at any of them." href="/how-it-works" more="Read more" />
          <Steps />
        </div>
      </section>

      <section id="leave" className="section bg-porcelain">
        <div className="wrap">
          <Heading title="Plan your time off" intro="Pick a surgery and a date to see when you could be back at work." />
          <LeavePlanner />
        </div>
      </section>

      <div className="relative h-[clamp(16rem,52vw,40rem)]">
        <Photo name="hospitals" alt="The entrance of a modern hospital building" sizes="100vw" />
      </div>
      <section className="wrap relative pb-[clamp(4rem,8vw,7.5rem)]">
        <div className="bg-white pt-10 lg:-mt-28 lg:p-12 lg:shadow-lift">
          <Heading title="Four questions for any hospital" intro="Whichever hospital you choose, get these answered first." href="/hospitals" more="Our hospital network" />
          <HospitalQuestions />
          <div className="mt-12"><HospitalNetwork /></div>
        </div>
      </section>

      <section className="on-dark section bg-night text-white">
        <CostGuide />
      </section>

      <section className="section wrap">
        <BeforeAfter />
      </section>

      {reviews.length > 0 && <section className="wrap pb-24"><h2 className="mb-10">What patients say</h2><Reviews /></section>}

      <section className="wrap pb-[clamp(4rem,8vw,7.5rem)]">
        <Heading title="Read before you decide" href="/blog" more="All guides" />
        <PostList />
      </section>

      <section className="section wrap grid gap-10 border-t border-line lg:grid-cols-[4fr_7fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2>Common questions</h2>
          <p className="mt-4 max-w-sm text-lg text-quiet">Not answered here? Ask us with your enquiry.</p>
          <Link href="/contact" className="btn btn-line mt-6">Ask your own question</Link>
        </div>
        <div className="border-t border-night"><Faqs /></div>
      </section>

      <section id="enquiry" className="section bg-porcelain">
        <div className="wrap grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2>Patient enquiry</h2>
            <p className="mt-5 max-w-sm text-xl">Fill this in once. Ask us to call you, or send the same details on WhatsApp.</p>
            <p className="mt-4 text-quiet">In an emergency, go to the nearest hospital or call 112.</p>
          </div>
          <div className="panel border-t-4 border-t-leaf p-6 shadow-lift sm:p-10"><EnquiryForm /></div>
        </div>
      </section>

      {hasContact && <section className="section"><div className="wrap"><h2 className="mb-10">Reach us</h2><ContactOptions /></div></section>}
    </>
  );
}
