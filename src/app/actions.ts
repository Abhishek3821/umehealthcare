"use server";

import { readEnquiry, surgeryName, type EnquiryErrors } from "@/lib/enquiry";

export type CallbackResult = { ok: true } | { ok: false; errors?: EnquiryErrors; message?: string };

/** Sends a callback request to ENQUIRY_WEBHOOK_URL (setup steps in README.md). */
export async function requestCallback(form: FormData): Promise<CallbackResult> {
  if (form.get("website")) return { ok: true }; // hidden field that only bots fill in

  const { enquiry, errors } = readEnquiry(form);
  if (Object.keys(errors).length) return { ok: false, errors };

  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return { ok: false, message: "Callback requests are not open yet. Please try WhatsApp." };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...enquiry, surgery: surgeryName(enquiry.surgery), secret: process.env.ENQUIRY_WEBHOOK_SECRET ?? "" }),
      signal: AbortSignal.timeout(15000),
    });
    // The receiver must confirm, so a patient is never told a lost request was sent.
    const reply = await res.json();
    if (!res.ok || reply?.ok !== true) throw new Error(`Webhook replied ${res.status}`);
    return { ok: true };
  } catch (error) {
    console.error("Callback request failed:", error instanceof Error ? error.message : error);
    return { ok: false, message: "Your request did not go through. Try again, or use WhatsApp." };
  }
}
