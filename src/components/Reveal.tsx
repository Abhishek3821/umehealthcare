"use client";

import { motion } from "motion/react";

/** Lifts content into place the first time it scrolls into view. */
export function Reveal({ as = "div", delay = 0, className, children }: { as?: "div" | "li"; delay?: number; className?: string; children: React.ReactNode }) {
  const Tag = motion[as];
  return (
    <Tag data-reveal className={className} initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </Tag>
  );
}
