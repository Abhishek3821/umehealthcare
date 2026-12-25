import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Photo } from "@/components/Photo";
import { WhyChoose } from "@/components/Sections";

export const metadata: Metadata = { title: "About", description: "What UME Healthcare does, and what it leaves to doctors." };

const who = ["You", "UME Healthcare", "Hospital doctor"];
/** Each job, and the index in `who` of the one responsible. */
const jobs: [string, number][] = [
  ["Explain common surgeries in plain language", 1],
  ["Send one enquiry with your city, hospital and date", 0],
  ["Call or message you about that enquiry", 1],
  ["Diagnose you and say which treatment fits", 2],
  ["Decide whether surgery is safe for you", 2],
  ["Decide whether to go ahead", 0],
  ["Carry out surgery and follow-up care", 2],
];

const rules = [
  ["Patient photographs", "Published only with the patient's written consent. Until then we show illustrations, and say so."],
  ["Reviews", "Only genuine ones, from patients who have agreed to be quoted."],
  ["Hospital names", "A hospital is listed only after it has agreed to be named."],
  ["Figures", "Numbers appear only when they are real and can be checked."],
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

      <section className="section wrap">
        <h2>Who does what</h2>
        <p className="mt-4 max-w-xl text-xl text-quiet">We are not a hospital. Here is where our part starts and stops.</p>
        <table className="mt-10 w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-night align-bottom text-sm sm:text-lg">
              <th scope="col" className="w-[46%] py-3 font-medium sm:w-[52%]">The job</th>
              {who.map((w, i) => <th key={w} scope="col" className={`px-1 py-3 text-center font-semibold ${i === 1 ? "bg-leaf text-white" : ""}`}>{i === 1 ? <>UME<span className="max-sm:sr-only"> Healthcare</span></> : w}</th>)}
            </tr>
          </thead>
          <tbody>
            {jobs.map(([job, owner]) => (
              <tr key={job} className="border-b border-line">
                <th scope="row" className="py-5 pr-3 text-base font-medium sm:text-xl">{job}</th>
                {who.map((w, i) => (
                  <td key={w} className={`text-center ${i === 1 ? "bg-porcelain" : ""}`}>
                    {i === owner ? <><span aria-hidden className={`inline-block size-4 rounded-full ${i === 1 ? "bg-leaf" : "bg-thread"}`} /><span className="sr-only">Yes</span></> : <span className="sr-only">No</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="on-dark section bg-night text-white">
        <div className="wrap">
          <h2 className="mb-12 max-w-2xl">Rules we hold ourselves to</h2>
          <dl className="grid gap-px bg-white/15 sm:grid-cols-2">
            {rules.map(([term, rule]) => (
              <div key={term} className="bg-night py-8 sm:px-8">
                <dt className="text-thread">{term}</dt>
                <dd className="mt-3 text-2xl leading-snug font-medium">{rule}</dd>
              </div>
            ))}
          </dl>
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
