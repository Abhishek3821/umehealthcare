import type { Metadata } from "next";
import Link from "next/link";
import { Compare } from "@/components/Compare";
import { Hero } from "@/components/Hero";
import { ResultsGrid } from "@/components/Sections";
import { procedures } from "@/lib/procedures";

export const metadata: Metadata = { title: "Before and after" };

/** The last value shades the "after" frame to picture the trick being warned about. */
const checks = [
  ["Same light", "Softer or brighter light can hide lines, lumps and scars.", "bg-white text-night"],
  ["Same pose and angle", "A turned body or a lifted chin changes a shape without surgery.", "border border-white/25 text-sage [transform:perspective(12rem)_rotateY(-22deg)]"],
  ["Time since surgery", "Early pictures still show swelling. Ask how many months have passed.", "bg-white/10 text-white"],
  ["Real and permitted", "Ask whether it is that surgeon's own patient, shown with consent.", "border-2 border-thread text-thread"],
];

export default function Results() {
  return (
    <>
      <Hero title="Before and after" plain art={<Compare fill slug="liposuction" label="Liposuction" />}>
        <p>Drag across the picture to compare. It shows what an operation sets out to change, not a promise of your result.</p>
        <div className="hero-actions"><a href="#all" className="btn btn-solid">Compare every surgery</a></div>
      </Hero>
      <div id="all" className="wrap section">
        <h2 className="mb-10">Every surgery, side by side</h2>
        <ResultsGrid />
      </div>
      <section className="on-dark section bg-night text-white">
        <div className="wrap">
          <h2 className="max-w-2xl">How to read a before-and-after photograph</h2>
          <p className="mt-4 max-w-xl text-sage">Anywhere you see one, check these four things before you trust it.</p>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {checks.map(([title, body, mark]) => (
              <li key={title}>
                <div aria-hidden className="mb-5 grid aspect-4/3 grid-cols-2 gap-1">
                  <span className="grid place-items-center border border-white/25 text-base text-sage">Before</span>
                  <span className={`grid place-items-center text-base ${mark}`}>After</span>
                </div>
                <h3>{title}</h3>
                <p className="mt-2 text-sage">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section wrap">
        <h2 className="mb-10">When a result can be judged</h2>
        <dl className="border-t border-night">
          {procedures.map((p) => (
            <div key={p.slug} className="grid gap-2 border-b border-line py-6 lg:grid-cols-[4fr_7fr] lg:gap-10">
              <dt><Link className="text-2xl font-medium hover:text-leaf" href={`/procedures/${p.slug}`}>{p.name}</Link></dt>
              <dd className="text-lg text-quiet">{p.recovery}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
