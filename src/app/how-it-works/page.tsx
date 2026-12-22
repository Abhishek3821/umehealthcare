import type { Metadata } from "next";
import Link from "next/link";
import { Spot } from "@/components/art/Spot";
import { PageHead } from "@/components/Sections";
import { ThreadSteps } from "@/components/ThreadSteps";

export const metadata: Metadata = { title: "How it works", description: "What happens after you send a surgery enquiry to UmeHealthTech." };

const faqs = [
  ["Is UmeHealthTech a hospital?", "No. We take your enquiry and connect you with a hospital. The hospital's doctors examine you, advise you and carry out any treatment."],
  ["Do I have to choose a hospital?", "No. Leave that field empty and tell us your city."],
  ["Can I enquire for someone in my family?", "Yes. Enter the patient's name and a phone number we can reach."],
  ["Does an enquiry mean I have agreed to surgery?", "No. You decide only after a doctor has examined you and explained the options and risks."],
  ["What should I keep ready for the consultation?", "Bring earlier reports and scans, a list of your medicines and allergies, and the questions you want answered."],
  ["What if it is an emergency?", "Do not use the enquiry form. Go to the nearest hospital, or call 112."],
];

export default function HowItWorks() {
  return (
    <>
      <PageHead title="How it works" art={<Spot name="network" className="w-full" />}>From your first message to your decision, in four steps.</PageHead>
      <section className="section bg-mint"><div className="wrap"><h2 className="sr-only">The four steps</h2><ThreadSteps /></div></section>
      <section className="section wrap grid gap-10 lg:grid-cols-[4fr_7fr]">
        <h2>Common questions</h2>
        <div>
          {faqs.map(([q, a]) => (
            <details key={q} className="faq border-b-2 border-mint">
              <summary><h3>{q}</h3></summary>
              <p className="max-w-2xl pb-6 text-xl">{a}</p>
            </details>
          ))}
          <Link href="/contact" className="btn btn-solid mt-10">Patient enquiry</Link>
        </div>
      </section>
    </>
  );
}
