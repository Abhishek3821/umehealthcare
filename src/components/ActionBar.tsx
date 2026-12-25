"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { telLink, whatsappLink } from "@/lib/site";

function Bar() {
  // The enquiry page already is the form.
  if (usePathname() === "/contact") return null;
  const wa = whatsappLink("Hello, I would like to ask about a surgery.");
  return (
    <div className="sticky bottom-0 z-20 flex gap-2 border-t border-line bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      {telLink && <a href={telLink} className="btn btn-line flex-1">Call</a>}
      {wa && <a href={wa} className="btn btn-line flex-1">WhatsApp</a>}
      <Link href="/contact" className="btn btn-night flex-[2]">Patient enquiry</Link>
    </div>
  );
}

/** Keeps the next step within thumb's reach on phones. */
export function ActionBar() {
  return <Suspense fallback={null}><Bar /></Suspense>;
}
