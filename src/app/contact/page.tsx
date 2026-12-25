import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { HeroTitle } from "@/components/Hero";
import { Photo } from "@/components/Photo";
import { ContactOptions, hasContact } from "@/components/Sections";

export const metadata: Metadata = { title: "Patient enquiry" };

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
      {hasContact && <div className="wrap section"><h2 className="mb-8">Other ways to reach us</h2><ContactOptions /></div>}
    </>
  );
}
