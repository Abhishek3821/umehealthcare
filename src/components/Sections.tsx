import Image from "next/image";
import Link from "next/link";
import { hospitals, results, reviews, site, telLink, whatsappLink } from "@/lib/site";
import { procedures } from "@/lib/procedures";
import { posts } from "@/lib/posts";
import { hasArt } from "./art/tones";
import { Compare } from "./Compare";
import { Photo } from "./Photo";

const reasons = [
  { title: "One enquiry, several hospitals", body: "Send your details once. You do not have to call each hospital separately." },
  { title: "You set the preferences", body: "Tell us your city, the hospital you prefer and the date that suits you." },
  { title: "Risks are on the page", body: "Every surgery page covers recovery, limits and risks, not only the benefits." },
  { title: "WhatsApp or a phone call", body: "Choose how you want to hear back. Your enquiry does not commit you to surgery." },
];

export function WhyChoose() {
  return (
    <ul className="border-t border-night">
      {reasons.map((r) => (
        <li key={r.title} className="grid gap-2 border-b border-line py-6 md:grid-cols-2 md:gap-10">
          <h3>{r.title}</h3>
          <p className="text-quiet">{r.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function HospitalNetwork() {
  if (!hospitals.length) return <p className="max-w-xl text-xl">Our partner hospitals will be listed here. Until then, name any hospital you prefer in your enquiry, or leave it open.</p>;
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {hospitals.map((h) => {
        const offered = procedures.filter((p) => h.surgeries?.includes(p.slug));
        return (
          <li key={h.name + h.city}>
            {h.photo && <div className="relative mb-4 aspect-3/2"><Image src={h.photo} alt={h.name} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" /></div>}
            <h3>{h.name}</h3>
            <p>{h.area ? `${h.area}, ${h.city}` : h.city}</p>
            {offered.length > 0 && <p className="mt-2 text-quiet">{offered.map((p) => p.name).join(", ")}</p>}
          </li>
        );
      })}
    </ul>
  );
}

/** Real patient photographs when there are any, otherwise clearly labelled illustrations. */
export function ResultsGrid({ limit }: { limit?: number }) {
  if (!results.length) {
    return (
      <>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {procedures.filter((p) => hasArt(p.slug)).slice(0, limit).map((p) => (
            <li key={p.slug}>
              <Compare slug={p.slug} label={p.name} />
              <h3 className="mt-4"><Link className="hover:underline" href={`/procedures/${p.slug}`}>{p.name}</Link></h3>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-quiet">These are computer-made illustrations, not patients. They show what each surgery sets out to change. Your result may differ.</p>
      </>
    );
  }
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {results.slice(0, limit).map((r) => (
        <li key={r.before}>
          <Compare before={r.before} after={r.after} label={r.procedure} />
          <h3 className="mt-4">{r.procedure}</h3>
          <p className="text-quiet">{r.timing}. Results vary.</p>
        </li>
      ))}
    </ul>
  );
}

export function Reviews() {
  return (
    <ul className="columns-1 gap-14 md:columns-2">
      {reviews.map((r) => (
        <li key={r.name + r.quote} className="mb-10 break-inside-avoid">
          <blockquote className="text-2xl leading-snug">{r.quote}</blockquote>
          <p className="mt-3 text-quiet">{r.name}{r.procedure && `, ${r.procedure}`}</p>
        </li>
      ))}
    </ul>
  );
}

/** Magazine layout: the first guide large, the rest beside it. */
export function PostList({ heading: H = "h3" }: { heading?: "h2" | "h3" }) {
  const [lead, ...rest] = posts;
  return (
    <ul className="grid gap-4 lg:grid-cols-2 lg:gap-6">
      <li>
        <Link href={`/blog/${lead.slug}`} className="on-dark group relative flex h-full min-h-[28rem] flex-col justify-end overflow-hidden bg-night text-white">
          <Photo name={`guides/${lead.slug}`} alt="" sizes="(min-width: 1024px) 80vw, 160vw" className="transition-transform duration-700 group-hover:scale-105" />
          <div className="relative bg-linear-to-t from-night via-night/85 to-transparent p-6 pt-28 sm:p-8 sm:pt-32">
            <H className="text-3xl leading-tight font-medium tracking-tight sm:text-4xl">{lead.title}</H>
            <p className="mt-3 max-w-lg text-[#cfcde0]">{lead.excerpt}</p>
          </div>
        </Link>
      </li>
      <li>
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-8">
          {rest.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group grid grid-cols-[7rem_1fr] items-center gap-4 sm:block">
                <div className="relative aspect-4/3 overflow-hidden">
                  <Photo name={`guides/${p.slug}`} alt="" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 112px" className="transition-transform duration-700 group-hover:scale-105" />
                </div>
                <H className="text-lg leading-snug font-medium group-hover:text-leaf sm:mt-3 sm:text-xl">{p.title}</H>
              </Link>
            </li>
          ))}
        </ul>
      </li>
    </ul>
  );
}

export const hasContact = Boolean(site.phone || site.whatsapp || site.address.length);

/** Shows only the contact details that have been filled in. */
export function ContactOptions() {
  const wa = whatsappLink("Hello, I would like to ask about a surgery.");
  return (
    <dl className="grid gap-8 md:grid-cols-3">
      {wa && <div><dt className="text-xl font-bold">WhatsApp</dt><dd><a className="link mt-2 inline-block" href={wa}>Message on WhatsApp</a></dd></div>}
      {telLink && <div><dt className="text-xl font-bold">Phone</dt><dd><a className="link mt-2 inline-block" href={telLink}>{site.phone}</a></dd></div>}
      {site.address.length > 0 && (
        <div>
          <dt className="text-xl font-bold">Office</dt>
          <dd className="mt-2">
            {site.address.map((l) => <span key={l} className="block">{l}</span>)}
            {site.hours.map((h) => <span key={h.days} className="block">{h.days}: {h.time}</span>)}
            {site.mapsUrl && <a className="link mt-2 inline-block" href={site.mapsUrl}>Get directions</a>}
          </dd>
        </div>
      )}
    </dl>
  );
}
