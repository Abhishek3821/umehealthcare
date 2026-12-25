"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { procedures } from "@/lib/procedures";
import { Compare } from "./Compare";

/** One large comparison, with every surgery a tap away. */
export function BeforeAfter() {
  const [slug, setSlug] = useState("liposuction");
  const p = procedures.find((x) => x.slug === slug)!;
  return (
    <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[5fr_6fr] lg:grid-rows-[auto_1fr]">
      <div>
        <h2>What surgery changes</h2>
        <p className="mt-4 max-w-md text-lg text-quiet">Pick a surgery, then drag across the picture.</p>
        <fieldset className="mt-8 grid grid-cols-4 gap-2 sm:gap-3">
          <legend className="sr-only">Surgery</legend>
          {procedures.map((x) => (
            <label key={x.slug} className="group cursor-pointer">
              <input type="radio" name="compare-surgery" value={x.slug} checked={slug === x.slug} onChange={() => setSlug(x.slug)} className="peer sr-only" />
              <span className="relative block aspect-square overflow-hidden rounded-sm border-2 border-transparent transition-colors group-hover:border-line peer-checked:border-leaf peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-leaf">
                <Image src={`/images/surgery/${x.slug}-after.webp`} alt="" fill sizes="160px" className="object-cover" />
              </span>
              <span className="mt-1.5 block text-center text-sm leading-tight text-quiet peer-checked:font-semibold peer-checked:text-leaf">{x.name}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <div className="w-full max-w-[38rem] justify-self-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
        <Compare key={slug} slug={slug} label={p.name} />
      </div>
      <div aria-live="polite">
        <dl className="border-t border-night">
          {[["What it does", p.summary], ["What it can't do", p.limits]].map(([term, text]) => (
            <div key={term} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <dt className="font-medium">{term}</dt>
              <dd className="text-quiet">{text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href={`/procedures/${slug}`} className="btn btn-solid">Read about {p.name.toLowerCase()}</Link>
          <Link href="/results" className="link">Compare every surgery</Link>
        </div>
        <p className="mt-5 text-base text-quiet">These are computer-made illustrations, not patients. Your result may differ.</p>
      </div>
    </div>
  );
}
