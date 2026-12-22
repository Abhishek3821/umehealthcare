import type { Metadata } from "next";
import { Spot } from "@/components/art/Spot";
import { Hero } from "@/components/Hero";

export const metadata: Metadata = { title: "Privacy" };

export default function Privacy() {
  return (
    <>
      <Hero title="Your details, and what we do with them" long art={<Spot name="lock" className="h-full w-full p-2 lg:p-20" />}>
        <p className="text-mint">What the enquiry form collects, where it goes, and how to have it deleted.</p>
        <div className="hero-actions"><a href="#policy" className="btn btn-solid">Read the policy</a></div>
      </Hero>
      <div id="policy" className="wrap section">
        <div className="grid max-w-2xl gap-5 text-xl">
          <p>The enquiry form asks for your name, phone number, city, the surgery you need, and your preferred hospital and date. We use them to answer your enquiry.</p>
          <p>If you request a callback, these details go to the UmeHealthTech enquiry record. If you enquire on WhatsApp, they are placed in a message that you choose whether to send, and WhatsApp&apos;s own privacy policy applies.</p>
          <p>Patient photographs and reviews are published only with written consent. You can ask us to remove yours, or to delete your enquiry.</p>
        </div>
      </div>
    </>
  );
}
