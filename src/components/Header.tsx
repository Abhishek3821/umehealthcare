"use client";

import { AnimatePresence, motion, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { site } from "@/lib/site";

const links = [
  ["Surgeries", "/procedures"],
  ["How it works", "/how-it-works"],
  ["Hospitals", "/hospitals"],
  ["Results", "/results"],
  ["Guides", "/blog"],
  ["About", "/about"],
];

function NavLinks({ path, className, onClick }: { path?: string; className: string; onClick?: () => void }) {
  return links.map(([label, href]) => (
    <Link key={href} href={href} onClick={onClick} aria-current={path?.startsWith(href) ? "page" : undefined}
      className={`${className} decoration-thread decoration-3 underline-offset-8 hover:underline aria-[current=page]:underline`}>{label}</Link>
  ));
}

function CurrentNavLinks(props: { className: string; onClick?: () => void }) {
  return <NavLinks {...props} path={usePathname()} />;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const { scrollYProgress } = useScroll();
  const nav = (className: string, onClick?: () => void) => (
    <Suspense fallback={<NavLinks className={className} onClick={onClick} />}><CurrentNavLinks className={className} onClick={onClick} /></Suspense>
  );
  return (
    <header className="sticky top-0 z-20 bg-white" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Link href="/" onClick={close} className="flex items-center gap-2.5 font-display text-2xl font-extrabold tracking-tight">
          <svg viewBox="0 0 40 40" className="size-9" aria-hidden>
            <rect width="40" height="40" rx="12" fill="#0b3b36" />
            <path d="M11 9 V20 C11 32 29 32 29 20 V9" fill="none" stroke="#ffb627" strokeWidth="5" strokeLinecap="round" />
            <path d="M20 9 V18 M15.5 13.5 H24.5" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
          </svg>
          {site.name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {nav("font-medium")}
          <Link href="/contact" className="btn btn-solid">Patient enquiry</Link>
        </nav>
        <button type="button" className="btn btn-line lg:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </div>
      <motion.div aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left bg-thread" style={{ scaleX: scrollYProgress }} />
      <div id="mobile-nav" className="lg:hidden">
        <AnimatePresence>
          {open && (
            <motion.nav aria-label="Mobile" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto bg-white shadow-xl"
              initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.3, ease: "easeOut" }}>
              <div className="wrap grid py-5">
                {nav("py-3 text-2xl font-medium", close)}
                <Link href="/contact" onClick={close} className="btn btn-solid mt-4">Patient enquiry</Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
