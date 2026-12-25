import Link from "next/link";
import { Logo } from "./Logo";
import { Photo } from "./Photo";
import { procedures } from "@/lib/procedures";
import { site, telLink, whatsappLink } from "@/lib/site";

const pages = [["How it works", "/how-it-works"], ["Hospitals", "/hospitals"], ["Results", "/results"], ["Guides", "/blog"], ["About", "/about"], ["Contact", "/contact"]];

export function Footer() {
  const item = "nav-link inline-block py-1 text-mint hover:text-white";
  const head = "mb-4 text-base font-semibold tracking-normal text-thread";
  const column = "lg:border-l lg:border-white/12 lg:pl-8";
  const wa = whatsappLink("Hello, I would like to ask about a surgery.");

  return (
    <footer className="on-dark bg-night text-base text-white">
      <div className="wrap">
        <div className="grid overflow-hidden rounded-sm bg-leaf md:grid-cols-[7fr_5fr] mt-12 lg:mt-16">
          <div className="p-6 sm:p-10">
            <p className="text-2xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">Not sure which surgery you need?</p>
            <p className="mt-3 max-w-md text-lg text-white/80">Tell us what you are noticing and ask us to call you.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-solid">Patient enquiry</Link>
              {wa && <a href={wa} className="btn btn-line">WhatsApp</a>}
              {telLink && <a href={telLink} className="btn btn-line">{site.phone}</a>}
            </div>
          </div>
          <div className="relative min-h-56 max-md:hidden">
            <Photo name="step-call" alt="" sizes="(min-width: 768px) 34rem, 1px" className="object-top" />
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-10 py-12 grid-cols-2 lg:grid-cols-[4fr_4fr_2fr_2fr] lg:py-16">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block"><Logo className="h-auto w-48" ink="#fff" /></Link>
            <p className="mt-4 max-w-xs text-sage">Surgery enquiries across a network of hospitals, with the risks explained before you decide.</p>
            {site.address.length > 0 && <address className="mt-4 text-sage not-italic">{site.address.map((l) => <span key={l} className="block">{l}</span>)}</address>}
            {site.email && <a className="link mt-3 inline-block" href={`mailto:${site.email}`}>{site.email}</a>}
            {site.social.length > 0 && <p className="mt-4 flex flex-wrap gap-5">{site.social.map((s) => <a key={s.url} className="link" href={s.url}>{s.label}</a>)}</p>}
          </div>
          <nav aria-label="Surgeries" className={`col-span-2 lg:col-span-1 ${column}`}>
            <h2 className={head}>Surgeries</h2>
            <ul className="columns-2 gap-6">{procedures.map((p) => <li key={p.slug}><Link className={item} href={`/procedures/${p.slug}`}>{p.name}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Company" className={column}>
            <h2 className={head}>Company</h2>
            <ul>{pages.slice(0, 3).concat(pages.slice(5)).map(([l, h]) => <li key={h}><Link className={item} href={h}>{l}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Reading" className={column}>
            <h2 className={head}>Read</h2>
            <ul>{[...pages.slice(3, 5), ["Privacy", "/privacy"]].map(([l, h]) => <li key={h}><Link className={item} href={h}>{l}</Link></li>)}</ul>
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 border-t border-white/15 py-6 text-sm text-sage">
          <p className="max-w-3xl">This website gives general information and does not replace an examination by a qualified doctor. In an emergency, call 112.</p>
          <a className="hover:text-white" href="#main">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
