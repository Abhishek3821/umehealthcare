import Link from "next/link";
import { concerns, procedures } from "@/lib/procedures";
import { PlayArt } from "./art/SurgeryArt";
import { toneOf } from "./art/tones";

/** Every surgery at once, led by the complaint. Each picture plays from before to after, again on hover. */
export function SurgeryGrid({ heading: H = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 lg:grid-cols-4">
      {procedures.map((p) => (
        <li key={p.slug}>
          <Link href={`/procedures/${p.slug}`} className="group flex h-full flex-col">
            <div className={`overflow-hidden ${toneOf(p.slug)}`}>
              <PlayArt slug={p.slug} className="aspect-square transition-transform duration-500 group-hover:scale-105" />
            </div>
            <p className="mt-4 text-sm font-medium text-leaf sm:text-base">{p.name}</p>
            <H className="mt-1 text-lg leading-snug font-medium group-hover:text-leaf sm:text-xl">{concerns[p.slug] ?? p.summary}</H>
          </Link>
        </li>
      ))}
      <li>
        <Link href="/contact" className="on-dark flex h-full min-h-64 flex-col justify-between bg-night p-5 text-white transition-colors hover:bg-leaf sm:p-7">
          <span className="text-2xl leading-tight font-medium tracking-tight sm:text-3xl">Something else, or not sure?</span>
          <span>
            <span className="mb-4 hidden text-sage sm:block">Tell us what you are noticing. We will help you find the right doctor to ask.</span>
            <span className="btn btn-solid w-full">Patient enquiry</span>
          </span>
        </Link>
      </li>
    </ul>
  );
}
