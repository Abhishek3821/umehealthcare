import type { Metadata } from "next";
import { Spot } from "@/components/art/Spot";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ContactOptions, hasContact, PageHead } from "@/components/Sections";

export const metadata: Metadata = { title: "Patient enquiry" };

export default function Contact() {
  return (
    <>
      <PageHead title="Patient enquiry" art={<Spot name="chat" className="w-full" />}>Tell us which surgery you need and where. Ask for a call, or send the same details on WhatsApp.</PageHead>
      <div className="bg-mint">
        <div className="wrap section">
          <div className="mx-auto max-w-4xl rounded-3xl bg-white p-6 sm:p-10"><EnquiryForm /></div>
          <p className="mx-auto mt-8 max-w-4xl">In an emergency, do not wait for a reply. Go to the nearest hospital or call 112.</p>
          {hasContact && <div className="mt-16"><h2 className="mb-8">Other ways to reach us</h2><ContactOptions /></div>}
        </div>
      </div>
    </>
  );
}
