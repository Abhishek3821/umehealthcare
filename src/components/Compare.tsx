"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { StillArt } from "./art/SurgeryArt";
import { toneOf } from "./art/tones";

type Props = { label: string; before?: string; after?: string; slug?: string; fill?: boolean };

/** Drag (or use arrow keys) to move between before and after. */
export function Compare({ before, after, slug, label, fill }: Props) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const sweep = useRef<{ stop: () => void } | null>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const still = useReducedMotion();

  // One sweep on first view shows what the handle does. Touching it takes over.
  useEffect(() => {
    if (!seen || still) return;
    const run = animate(50, [50, 96, 4, 50], { duration: 3.2, ease: "easeInOut", onUpdate: setPos });
    sweep.current = run;
    return () => run.stop();
  }, [seen, still]);

  const side = (src: string | undefined, name: string, at: number) =>
    src ? <Image src={src} alt={`${name}: ${label}`} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
      : slug ? <div className={`absolute inset-0 ${toneOf(slug)}`}><StillArt slug={slug} at={at} className="h-full w-full" /></div> : null;
  return (
    <div ref={ref} className={`relative overflow-hidden ${fill ? "h-full" : "aspect-square rounded-3xl"} has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-leaf`}>
      {side(after, "After", 1)}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>{side(before, "Before", 0)}</div>
      <span className="absolute top-4 left-4 rounded-full bg-white px-3 text-base font-medium text-night">Before</span>
      <span className="absolute top-4 right-4 rounded-full bg-white px-3 text-base font-medium text-night">After</span>
      <div aria-hidden className="absolute inset-y-0 w-1.5 -translate-x-1/2 bg-thread" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-thread">
          <svg viewBox="0 0 24 24" className="size-6"><path d="M9 6 L3 12 L9 18 M15 6 L21 12 L15 18" fill="none" stroke="#140b3d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </div>
      <input type="range" min={0} max={100} value={pos} step="any" onPointerDown={() => sweep.current?.stop()} onChange={(e) => { sweep.current?.stop(); setPos(+e.target.value); }} aria-label={`Compare before and after: ${label}`} className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
    </div>
  );
}
