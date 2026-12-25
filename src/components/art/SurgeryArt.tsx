"use client";

import { animate, m, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * A before/after pair per surgery, from public/images/surgery. `t` runs from 0
 * (before) to 1 (healed), so it can follow the scroll position, play once, or
 * stay still.
 */
const labels: Record<string, string> = {
  "breast-augmentation": "Side view of a torso showing an implant adding volume",
  "breast-reduction": "Side view of a torso with the bust before and after reduction",
  rhinoplasty: "Face in profile showing the nasal bone and cartilage being reshaped",
  liposuction: "Abdomen showing the waist before and after fat removal",
  "lipoma-removal": "Layers of skin with a fatty lump in the fat layer, then removed and stitched",
  "piles-surgery": "Cross-section of the anal canal with swollen haemorrhoids, then normal cushions",
  "fistula-surgery": "Cross-section showing a fistula tunnel with a drainage thread, then healed",
};

export function SurgeryArt({ slug, t, className }: { slug: string; t: MotionValue<number>; className?: string }) {
  const opacity = useTransform(t, [0.15, 0.85], [0, 1]);
  const label = labels[slug];
  if (!label) return null;
  const layer = (name: "before" | "after") => (
    <Image src={`/images/surgery/${slug}-${name}.webp`} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain object-bottom" />
  );
  return (
    <div className={className} role="img" aria-label={`Illustration: ${label}`}>
      <div className="relative aspect-square h-full w-full">
        {layer("before")}
        <m.div className="absolute inset-0" style={{ opacity }}>{layer("after")}</m.div>
      </div>
    </div>
  );
}

/** Fixed at one moment, for example 0 for before and 1 for after. */
export function StillArt({ slug, at, className }: { slug: string; at: number; className?: string }) {
  const t = useMotionValue(at);
  return <SurgeryArt slug={slug} t={t} className={className} />;
}

/** Plays when it scrolls into view, and again when its card is hovered. */
export function PlayArt({ slug, className }: { slug: string; className?: string }) {
  const t = useMotionValue(0);
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let run: { stop: () => void } | undefined;
    const play = () => {
      run?.stop();
      if (still) return t.set(1);
      t.set(0);
      run = animate(t, 1, { duration: 2.2, delay: 0.25, ease: [0.45, 0, 0.2, 1] });
    };
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { play(); seen.disconnect(); }
    }, { threshold: 0.5 });
    seen.observe(el);
    const card = el.closest("a");
    card?.addEventListener("mouseenter", play);
    return () => { run?.stop(); seen.disconnect(); card?.removeEventListener("mouseenter", play); };
  }, [t, still]);
  return <div ref={ref} className={className}><SurgeryArt slug={slug} t={t} className="h-full w-full" /></div>;
}
