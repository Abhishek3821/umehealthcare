import Link from "next/link";
import { procedures } from "@/lib/procedures";
import { site, telLink } from "@/lib/site";

const pages = [["How it works", "/how-it-works"], ["Hospitals", "/hospitals"], ["Results", "/results"], ["Guides", "/blog"], ["About", "/about"], ["Patient enquiry", "/contact"], ["Privacy", "/privacy"]];

export function Footer() {
  const item = "inline-block py-1 underline-offset-4 hover:text-white hover:underline";
  return (
    <footer className="on-dark bg-night text-white">
      <div className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{site.name}</p>
          <p className="mt-4 max-w-sm text-mint">Surgery enquiries across a network of hospitals, with the risks explained before you decide.</p>
          {site.address.length > 0 && <address className="mt-5 text-mint not-italic">{site.address.map((l) => <span key={l} className="block">{l}</span>)}</address>}
          {telLink && <a className="link mt-4 inline-block" href={telLink}>{site.phone}</a>}
          {site.social.map((s) => <a key={s.url} className="link mt-2 mr-4 inline-block" href={s.url}>{s.label}</a>)}
        </div>
        <nav aria-label="Surgeries">
          <h2 className="text-xl">Surgeries</h2>
          <ul className="mt-3 text-mint">{procedures.map((p) => <li key={p.slug}><Link className={item} href={`/procedures/${p.slug}`}>{p.name}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="text-xl">Company</h2>
          <ul className="mt-3 text-mint">{pages.map(([l, h]) => <li key={h}><Link className={item} href={h}>{l}</Link></li>)}</ul>
        </nav>
      </div>
      <p className="wrap pb-10 text-base text-sage">This website gives general information. It does not replace an examination by a qualified doctor, and results vary from person to person.</p>
    </footer>
  );
}
