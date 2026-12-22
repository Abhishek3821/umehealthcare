"use client";

import { MotionConfig } from "motion/react";

/** Turns movement off for people whose device asks for reduced motion. */
export function Motion({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
