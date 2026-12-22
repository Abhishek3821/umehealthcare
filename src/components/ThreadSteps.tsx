"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Spot, type SpotName } from "./art/Spot";

const steps: { art: SpotName; title: string; body: string }[] = [
  { art: "form", title: "You send an enquiry", body: "Tell us the surgery, your city, and the hospital and date you prefer." },
  { art: "phone", title: "We contact you", body: "We call you back, or continue on WhatsApp, to understand what you need." },
  { art: "hospital", title: "A hospital doctor examines you", body: "The doctor tells you what is possible, what it involves, and when surgery is not the answer." },
  { art: "decide", title: "You decide", body: "Take your time. Ask about risks, recovery and cost before you agree to anything." },
];

/** A thread that sews its way from the first step to the last. */
export function ThreadSteps() {
  const ref = useRef<HTMLOListElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.65", "end 0.65"] });
  const clipPath = useTransform(scrollYProgress, (v) => `inset(0 -20px ${still ? 0 : (1 - v) * 100}% -20px)`);
  const wave = "M50 0 C50 6 92 6 92 12.5 S8 30 8 37.5 S92 54 92 62.5 S8 80 8 87.5 S50 96 50 100";
  const svg = (color: string, dashed?: boolean) => (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible" aria-hidden>
      <path d={wave} fill="none" stroke={color} strokeWidth={dashed ? 4 : 8} strokeDasharray={dashed ? "2 14" : undefined} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
  return (
    <ol ref={ref} className="relative">
      <div className="absolute inset-y-0 left-0 w-10 md:left-1/2 md:w-40 md:-translate-x-1/2" aria-hidden>
        <div className="absolute inset-0">{svg("#8fc3b1", true)}</div>
        <motion.div className="absolute inset-0" style={{ clipPath }}>{svg("#ffb627")}</motion.div>
      </div>
      {steps.map((s, i) => (
        <li key={s.title} className="relative grid items-center gap-6 py-10 pl-16 md:min-h-80 md:grid-cols-2 md:gap-56 md:pl-0">
          <Spot name={s.art} className={`w-36 md:w-56 ${i % 2 ? "md:justify-self-end" : "md:order-2"}`} />
          <div className={i % 2 ? "" : "md:justify-self-end"}>
            <h3 className="text-3xl">{i + 1}. {s.title}</h3>
            <p className="mt-3 max-w-sm text-xl">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
