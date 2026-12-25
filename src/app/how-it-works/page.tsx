import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = { title: "How it works", description: "What happens after you send a surgery enquiry to UME Healthcare." };

const journey = [
  { photo: "step-enquiry", title: "You send an enquiry", you: "Fill the form, or send the same details on WhatsApp.", we: "We note the surgery, your city, and the hospital and date you prefer.", ready: "A phone number we can reach." },
  { photo: "step-call", title: "We contact you", you: "Tell us what you are noticing and what worries you.", we: "We call back, or continue on WhatsApp, to understand what you need.", ready: "Earlier reports, scans and prescriptions." },
  { photo: "step-exam", title: "A hospital doctor examines you", you: "Ask your questions and share your medical history.", we: "The hospital's doctor says what is possible, and when surgery is not the answer.", ready: "A list of your medicines and allergies." },
  { photo: "step-decide", title: "You decide", you: "Take your time. Ask about risks, recovery and cost.", we: "Nothing is agreed until you agree to it.", ready: "A written estimate from the hospital." },
];

const stages = [
  ["Before you enquire", [
    ["Is UME Healthcare a hospital?", "No. We take your enquiry and connect you with a hospital. Its doctors examine you, advise you and treat you."],
    ["Do I have to choose a hospital?", "No. Leave that field empty and tell us your city."],
  ]],
  ["While you enquire", [
    ["Can I enquire for someone in my family?", "Yes. Enter the patient's name and a phone number we can reach."],
    ["Does an enquiry mean I have agreed to surgery?", "No. You decide only after a doctor has examined you and explained the options and risks."],
  ]],
  ["Before the consultation", [
    ["What should I keep ready?", "Earlier reports and scans, a list of your medicines and allergies, and your questions."],
    ["What if it is an emergency?", "Do not use the enquiry form. Go to the nearest hospital, or call 112."],
  ]],
] as const;

export default function HowItWorks() {
  return (
    <>
      <Hero title="What happens after you enquire" art={<Photo name="step-exam" alt="A doctor examining a patient" preload />}>
        <p>From your first message to your decision: you enquire, we contact you, a hospital doctor examines you, and you decide.</p>
        <div className="hero-actions">
          <Link href="/contact" className="btn btn-solid">Patient enquiry</Link>
          <a href="#journey" className="btn btn-line">See each step</a>
        </div>
      </Hero>

      <section id="journey" className="section wrap">
        <h2 className="mb-14">Step by step</h2>
        <ol className="grid gap-16 lg:gap-24">
          {journey.map((s, i) => (
            <li key={s.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={`relative aspect-4/3 ${i % 2 ? "lg:order-2" : ""}`}>
                <Photo name={s.photo} alt="" sizes="(min-width: 1024px) 50vw, 100vw" />
                <span aria-hidden className="absolute bottom-0 left-0 grid size-20 place-items-center bg-leaf text-4xl font-medium text-white">{i + 1}</span>
              </div>
              <div>
                <h3 className="text-3xl sm:text-4xl">{s.title}</h3>
                <dl className="mt-6 border-t border-night">
                  {[["You", s.you], ["What happens", s.we], ["Keep ready", s.ready]].map(([term, text]) => (
                    <div key={term} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                      <dt className="font-semibold text-leaf">{term}</dt>
                      <dd className="text-lg">{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="questions" className="section bg-porcelain">
        <div className="wrap">
          <h2 className="mb-12">Questions, stage by stage</h2>
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-6">
            {stages.map(([stage, items]) => (
              <div key={stage}>
                <h3 className="border-b-2 border-leaf pb-3">{stage}</h3>
                {items.map(([q, a]) => (
                  <div key={q} className="panel mt-4 p-6">
                    <h4 className="text-lg leading-snug font-semibold">{q}</h4>
                    <p className="mt-2 text-quiet">{a}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
