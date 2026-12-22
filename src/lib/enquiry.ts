import { hospitals } from "./site";
import { procedures } from "./procedures";

export type Enquiry = { name: string; phone: string; surgery: string; city: string; hospital: string; date: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const todayInIndia = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

/** Used in the browser for quick feedback and again on the server. */
export function readEnquiry(form: FormData): { enquiry: Enquiry; errors: EnquiryErrors } {
  const text = (key: string) => String(form.get(key) ?? "").replace(/\s+/g, " ").trim().slice(0, 100);
  const enquiry: Enquiry = {
    name: text("name"),
    phone: text("phone").replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, ""),
    surgery: text("surgery"),
    city: text("city"),
    hospital: text("hospital"),
    date: text("date"),
  };
  const errors: EnquiryErrors = {};
  if (!enquiry.name) errors.name = "Enter the patient's name.";
  if (!/^[6-9]\d{9}$/.test(enquiry.phone)) errors.phone = "Enter a 10-digit Indian mobile number.";
  if (!procedures.some((p) => p.slug === enquiry.surgery)) errors.surgery = "Choose a surgery.";
  if (!enquiry.city) errors.city = "Enter your city.";
  if (hospitals.length && enquiry.hospital && !hospitals.some((h) => h.name === enquiry.hospital)) errors.hospital = "Choose a hospital from the list.";
  if (enquiry.date && (!/^\d{4}-\d{2}-\d{2}$/.test(enquiry.date) || enquiry.date < todayInIndia())) errors.date = "Choose today or a later date.";
  return { enquiry, errors };
}

export const surgeryName = (slug: string) => procedures.find((p) => p.slug === slug)?.name ?? slug;

export function enquiryMessage(e: Enquiry) {
  return [
    "Hello, I have a surgery enquiry.",
    `Patient: ${e.name}`,
    `Phone: +91 ${e.phone}`,
    `Surgery: ${surgeryName(e.surgery)}`,
    `City: ${e.city}`,
    `Preferred hospital: ${e.hospital || "No preference"}`,
    `Preferred date: ${e.date || "Flexible"}`,
  ].join("\n");
}
