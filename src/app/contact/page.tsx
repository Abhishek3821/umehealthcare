import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { HeroTitle } from "@/components/Hero";
import { Photo } from "@/components/Photo";
import { ContactOptions, hasContact } from "@/components/Sections";

export const metadata: Metadata = { title: "Patient enquiry" };

const next = [
  ["First", "We read your enquiry", "The surgery, your city, and the hospital and date you prefer."],
  ["Then", "We call or message you", "To understand what you need, and to answer what we can."],
  ["After that", "A hospital doctor sees you", "You decide only once you have been examined."],
];

const urgent = [
  "Breathlessness or chest pain",
  "A swollen, painful calf",
  "Heavy bleeding or dizziness",
  "Fever with swelling or severe pain",
  "Sudden swelling on one side",
  "A wound that is hot, red or leaking",
];

/** The form is the point of this page, so it sits beside the heading from the start. */
export default function Contact() {
  return (
    <>
      <section data-hero-lg className="bg-porcelain">
        <div className="wrap grid gap-10 py-10 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-14">
        <div className="flex flex-col">
          <HeroTitle title="Patient enquiry" />
          <p className="mt-5 max-w-md text-xl text-quiet">Tell us which surgery you need and where. Ask for a call, or send the same details on WhatsApp.</p>
          <p className="mt-3 text-quiet">In an emergency, go to the nearest hospital or call 112.</p>
          <div className="relative mt-8 min-h-64 flex-1 max-lg:hidden"><Photo name="contact" alt="A receptionist answering a call" sizes="(min-width: 1024px) 40vw, 1px" /></div>
        </div>
        <div id="form" className="panel border-t-4 border-t-leaf p-5 shadow-lift sm:p-10"><EnquiryForm /></div>
        </div>
      </section>
      <section className="section wrap">
        <h2 className="mb-12">After you press send</h2>
        <ol className="grid gap-8 md:grid-cols-3 md:gap-0">
          {next.map(([when, title, body]) => (
            <li key={title} className="relative border-t-2 border-leaf pt-8 md:pr-10">
              <span aria-hidden className="absolute -top-[9px] left-0 size-4 rounded-full border-4 border-leaf bg-white" />
              <p className="text-leaf">{when}</p>
              <h3 className="mt-1 text-2xl">{title}</h3>
              <p className="mt-3 text-quiet">{body}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="wrap pb-[clamp(4rem,8vw,7.5rem)]">
        <div className="border-2 border-error p-6 sm:p-10">
          <h2 className="text-3xl text-error">Do not wait for a call if you have any of these</h2>
          <ul className="mt-6 grid gap-x-10 gap-y-3 text-xl sm:grid-cols-2">
            {urgent.map((sign) => <li key={sign} className="border-b border-line pb-3">{sign}</li>)}
          </ul>
          <p className="mt-6 font-semibold">Go to the nearest hospital, or call <a className="link" href="tel:112">112</a>.</p>
        </div>
      </section>
      {hasContact && <div className="wrap section"><h2 className="mb-8">Other ways to reach us</h2><ContactOptions /></div>}
    </>
  );
}
