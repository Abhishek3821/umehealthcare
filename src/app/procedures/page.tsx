import type { Metadata } from "next";
import Link from "next/link";
import { PlayArt } from "@/components/art/SurgeryArt";
import { toneOf } from "@/components/art/tones";
import { PageHead } from "@/components/Hero";
import { concerns, procedures, type CategoryId } from "@/lib/procedures";

export const metadata: Metadata = { title: "Surgeries", description: "Breast, nose, liposuction, lipoma, piles and fistula surgery: recovery, limits and risks." };

const groups: [string, CategoryId, string][] = [
  ["Breast", "breast", "Size, shape and comfort."],
  ["Nose", "face", "Shape and breathing."],
  ["Fat and lumps", "body", "Contour, and lumps under the skin."],
  ["Piles and fistula", "piles", "Common, treatable problems around the anus."],
];

export default function Procedures() {
  return (
    <>
      <PageHead title="Surgeries, explained plainly"><p>Each page covers who it suits, how it is done, recovery, limits and risks.</p></PageHead>

      <div className="wrap py-[clamp(3rem,6vw,5rem)]">
        {groups.map(([name, id, note]) => (
          <section key={id} className="grid gap-6 border-t border-night py-10 lg:grid-cols-[3fr_9fr] lg:gap-10">
            <div>
              <h2 className="text-3xl">{name}</h2>
              <p className="mt-2 text-quiet">{note}</p>
            </div>
            <ul className="grid gap-4">
              {procedures.filter((p) => p.category === id).map((p) => (
                <li key={p.slug}>
                  <Link href={`/procedures/${p.slug}`} className="group panel grid gap-5 p-4 transition-shadow hover:shadow-lift sm:grid-cols-[11rem_1fr] sm:items-center">
                    <div className={`overflow-hidden ${toneOf(p.slug)}`}><PlayArt slug={p.slug} className="mx-auto aspect-square max-w-44" /></div>
                    <div>
                      <h3 className="text-2xl group-hover:text-leaf">{p.name}</h3>
                      {concerns[p.slug] && <p className="mt-1 font-medium text-leaf">{concerns[p.slug]}</p>}
                      <p className="mt-2 text-quiet">{p.summary}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="on-dark section bg-night text-white">
        <div className="wrap">
          <h2>Side by side</h2>
          <p className="mt-4 text-sage">Typical figures for planning. Your surgeon gives yours after examining you.</p>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[44rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/40 text-thread">
                  {["Surgery", "Anaesthesia", "Back to work", "While you heal"].map((h) => <th key={h} scope="col" className="py-3 pr-6 font-medium">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {procedures.map((p) => (
                  <tr key={p.slug} className="border-b border-white/15 transition-colors hover:bg-white/5">
                    <th scope="row" className="py-4 pr-6 font-semibold"><Link className="link" href={`/procedures/${p.slug}`}>{p.name}</Link></th>
                    {[p.glance?.anaesthesia, p.glance?.backToWork, p.glance?.healing].map((v, i) => <td key={i} className="py-4 pr-6">{v ?? "Ask your surgeon"}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href="/contact" className="btn btn-solid mt-10">Not sure which one? Ask us</Link>
        </div>
      </section>
    </>
  );
}
