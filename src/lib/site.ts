/**
 * Company details. Everything left empty shows a visible placeholder on the
 * site, so fill these in before going live.
 */
export const site = {
  name: "UME Healthcare",
  url: "http://localhost:3000",
  phone: "", // e.g. "+91 98765 43210"
  whatsapp: "", // digits only with country code, e.g. "919876543210"
  email: "",
  address: [] as string[], // one entry per line
  hours: [] as { days: string; time: string }[],
  mapsUrl: "",
  social: [] as { label: string; url: string }[],
};

/**
 * Partner hospitals. List only hospitals that have agreed to be named.
 * The enquiry form offers these as choices, filtered by city.
 */
export const hospitals: {
  name: string;
  city: string;
  area?: string;
  photo?: string; // e.g. "/images/hospitals/name.jpg" inside /public
  surgeries?: string[]; // slugs from procedures.ts
}[] = [];

/** Real, verifiable figures only. The strip stays hidden while this is empty. */
export const stats: { value: string; label: string }[] = [];

/** Publish only with the patient's written consent. */
export const results: {
  procedure: string;
  timing: string;
  before: string;
  after: string;
}[] = [];

/** Genuine patient reviews only, with permission to publish. */
export const reviews: { quote: string; name: string; procedure?: string }[] = [];

export const telLink = site.phone ? `tel:${site.phone.replace(/\s/g, "")}` : "";

export function whatsappLink(message: string) {
  return site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
    : "";
}
