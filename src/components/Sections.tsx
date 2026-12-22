import Image from "next/image";
import Link from "next/link";
import { hospitals, results, reviews, site, telLink, whatsappLink } from "@/lib/site";
import { procedures } from "@/lib/procedures";
import { posts } from "@/lib/posts";
import { hasArt } from "./art/tones";
import { Spot, type SpotName } from "./art/Spot";
import { Compare } from "./Compare";
import { Reveal } from "./Reveal";

export function PageHead({ title, art, children }: { title: string; art?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="on-dark overflow-hidden bg-green text-white">
      <div className={`wrap grid items-end gap-x-10 ${art ? "md:grid-cols-[7fr_4fr]" : ""}`}>
        <div className="self-center py-14 lg:py-24">
          <h1 className="max-w-4xl">{title}</h1>
          {children && <div className="mt-6 max-w-2xl text-xl text-mint">{children}</div>}
        </div>
        {art && <div className="mx-auto w-3/5 max-w-sm pb-10 md:w-full">{art}</div>}
      </div>
    </div>
  );
}

const reasons: { art: SpotName; title: string; body: string }[] = [
  { art: "network", title: "One enquiry, several hospitals", body: "Send your details once. You do not have to call each hospital separately." },
  { art: "calendar", title: "You set the preferences", body: "Tell us your city, the hospital you prefer and the date that suits you." },
  { art: "risk", title: "Risks are on the page", body: "Every surgery page covers recovery, limits and risks, not only the benefits." },
  { art: "chat", title: "WhatsApp or a phone call", body: "Choose how you want to hear back. Your enquiry does not commit you to surgery." },
];

export function WhyChoose() {
  return (
    <ul className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
      {reasons.map((r, i) => (
        <Reveal as="li" key={r.title} delay={(i % 2) * 0.1}>
          <Spot name={r.art} className="w-36 rounded-3xl bg-mint p-5" />
          <h3 className="mt-4">{r.title}</h3>
          <p className="mt-2 max-w-md">{r.body}</p>
        </Reveal>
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

/** Real patient photographs when there are any, otherwise clearly labelled drawings. */
export function ResultsGrid({ limit }: { limit?: number }) {
  if (!results.length) {
    return (
      <>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {procedures.filter((p) => hasArt(p.slug)).slice(0, limit).map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 3) * 0.1}>
              <Compare slug={p.slug} label={p.name} />
              <h3 className="mt-4"><Link className="hover:underline" href={`/procedures/${p.slug}`}>{p.name}</Link></h3>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-quiet">These are drawings, not patients. They show what each surgery sets out to change. Your result may differ.</p>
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

export function PostList({ heading: H = "h3", limit }: { heading?: "h2" | "h3"; limit?: number }) {
  return (
    <ul className="grid gap-4">
      {posts.slice(0, limit).map((p) => (
        <Reveal as="li" key={p.slug}>
          <Link href={`/blog/${p.slug}`} className="group grid items-center gap-x-10 gap-y-4 rounded-3xl bg-mint p-6 transition-colors hover:bg-sage sm:grid-cols-[9rem_1fr] sm:p-8">
            <Spot name={p.art} className="w-28 sm:w-36" />
            <div>
              <H className="text-2xl leading-tight sm:text-3xl">{p.title}</H>
              <p className="mt-2 max-w-2xl">{p.excerpt}</p>
            </div>
          </Link>
        </Reveal>
      ))}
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
