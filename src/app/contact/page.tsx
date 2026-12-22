import type { Metadata } from "next";
import { Spot } from "@/components/art/Spot";
import { EnquiryForm } from "@/components/EnquiryForm";
import { HeroTitle } from "@/components/Hero";
import { ContactOptions, hasContact } from "@/components/Sections";

export const metadata: Metadata = { title: "Patient enquiry" };

/** On large screens the form itself is the hero. On phones it follows the opening screen. */
export default function Contact() {
  return (
    <>
      <section data-hero-lg className="on-dark bg-green text-white lg:grid lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-6 lg:px-[max(1.25rem,calc((100%-80rem)/2+1.25rem))] lg:py-6">
        <div data-hero className="hero lg:!flex lg:!min-h-0 lg:self-stretch lg:justify-center">
          <div className="hero-copy lg:!self-start lg:!p-0">
            <HeroTitle title="Patient enquiry" />
            <div className="hero-body text-mint">
              <p>Tell us which surgery you need and where. Ask for a call, or send the same details on WhatsApp.</p>
              <p className="mt-3 text-base">In an emergency, go to the nearest hospital or call 112.</p>
              <div className="hero-actions lg:hidden"><a href="#form" className="btn btn-solid">Fill in the form</a></div>
            </div>
          </div>
          <div className="hero-art lg:!mx-0 lg:mt-6 lg:!min-h-0 lg:max-h-64"><div><Spot name="chat" className="h-full w-full lg:w-auto" /></div></div>
        </div>
        <div id="form" className="px-5 pb-12 lg:p-0">
          <div className="rounded-3xl bg-white p-6 text-night sm:p-8"><EnquiryForm /></div>
        </div>
      </section>
      {hasContact && <div className="wrap section"><h2 className="mb-8">Other ways to reach us</h2><ContactOptions /></div>}
    </>
  );
}
