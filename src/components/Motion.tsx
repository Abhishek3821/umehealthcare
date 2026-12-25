"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";

/** Loads only the animation features the drawings use, and respects reduced motion. */
export function Motion({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
