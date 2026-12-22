import Link from "next/link";
import { procedures } from "@/lib/procedures";
import { PlayArt } from "./art/SurgeryArt";
import { toneOf } from "./art/tones";
import { Reveal } from "./Reveal";

const spans = ["lg:col-span-5", "lg:col-span-7", "lg:col-span-7", "lg:col-span-5"];

export function SurgeryTiles({ heading: H = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
      {procedures.map((p, i) => {
        const wide = spans[i]?.endsWith("7");
        return (
          <Reveal as="li" key={p.slug} delay={(i % 2) * 0.08} className={spans[i] ?? "lg:col-span-4"}>
            <Link href={`/procedures/${p.slug}`} className={`group flex h-full flex-col overflow-hidden rounded-3xl ${wide ? "lg:flex-row" : ""} ${toneOf(p.slug)}`}>
              <div className={`p-7 sm:p-8 ${wide ? "lg:w-2/5 lg:shrink-0 lg:pr-0" : ""}`}>
                <H className="text-3xl underline-offset-8 group-hover:underline">{p.name}</H>
                <p className="mt-3">{p.summary}</p>
              </div>
              <PlayArt slug={p.slug} className={`mt-auto aspect-square ${wide ? "w-full lg:w-3/5" : "w-full"}`} />
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}
