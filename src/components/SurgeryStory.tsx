"use client";

import { useScroll } from "motion/react";
import { useRef } from "react";
import { SurgeryArt } from "./art/SurgeryArt";
import { toneOf } from "./art/tones";

/** The drawing stays in view and heals as the reader moves down the text. */
export function SurgeryStory({ slug, parts }: { slug: string; parts: { title: string; body: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.75"] });
  return (
    <div className="wrap grid gap-x-16 pt-6 lg:grid-cols-2 lg:pt-16">
      <div className="sticky top-18 z-10 -mx-5 bg-white px-5 py-3 lg:top-26 lg:mx-0 lg:self-start lg:p-0">
        <div className={`mx-auto flex h-[34dvh] justify-center overflow-hidden rounded-3xl lg:h-[min(36rem,calc(100dvh-9rem))] ${toneOf(slug)}`}>
          <SurgeryArt slug={slug} t={scrollYProgress} className="h-full w-full" />
        </div>
      </div>
      <div ref={ref}>
        {parts.map((p) => (
          <section key={p.title} className="py-12 lg:flex lg:min-h-[52vh] lg:flex-col lg:justify-center">
            <h2>{p.title}</h2>
            <p className="mt-4 text-xl leading-relaxed">{p.body}</p>
          </section>
        ))}
        <p className="pb-16 text-quiet">General information with a simplified illustration. Your own options, timings and risks are decided after an examination.</p>
      </div>
    </div>
  );
}
