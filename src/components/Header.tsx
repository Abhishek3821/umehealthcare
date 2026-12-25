"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { Logo } from "./Logo";
import { concerns, procedures } from "@/lib/procedures";

const links = [
  ["Surgeries", "/procedures"],
  ["How it works", "/how-it-works"],
  ["Hospitals", "/hospitals"],
  ["Results", "/results"],
  ["Guides", "/blog"],
  ["About", "/about"],
];

const bar = "nav-link flex h-18 items-center gap-1.5 px-3 text-base font-medium xl:px-4";

/** "Surgeries" opens a panel with every surgery, on hover or keyboard focus. */
function SurgeryMenu({ current }: { current: boolean }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <div
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={close}
      onFocus={(e) => e.target.matches(":focus-visible") && setOpen(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && close()}
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <Link href="/procedures" onClick={close} aria-current={current ? "page" : undefined} aria-expanded={open} className={bar}>
        Surgeries
        <span aria-hidden className="w-3 text-center text-quiet">{open ? "−" : "+"}</span>
      </Link>
      {open && (
        <div className="mobile-menu absolute inset-x-0 top-full border-y border-line bg-white shadow-lift">
          <ul className="wrap grid grid-cols-4 gap-x-5 py-6">
            {procedures.map((p) => (
              <li key={p.slug}>
                <Link href={`/procedures/${p.slug}`} onClick={close} className="group block h-full rounded-sm p-3 transition-colors hover:bg-porcelain">
                  <span className="block font-semibold group-hover:text-leaf">{p.name}</span>
                  <span className="mt-1 block text-sm leading-snug text-quiet">{concerns[p.slug] ?? p.summary}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" onClick={close} className="on-dark block h-full rounded-sm bg-night p-3 text-white transition-colors hover:bg-leaf">
                <span className="block font-semibold">Not sure which one?</span>
                <span className="mt-1 block text-sm leading-snug text-sage">Tell us what you are noticing.</span>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

function DesktopLinks({ path }: { path?: string }) {
  return links.map(([label, href]) => href === "/procedures"
    ? <SurgeryMenu key={href} current={Boolean(path?.startsWith(href))} />
    : <Link key={href} href={href} aria-current={path?.startsWith(href) ? "page" : undefined} className={bar}>{label}</Link>);
}

function MobileLinks({ path, onClick }: { path?: string; onClick: () => void }) {
  return links.map(([label, href]) => (
    <div key={href} className="border-b border-line">
      <Link href={href} onClick={onClick} aria-current={path?.startsWith(href) ? "page" : undefined}
        className="block py-3 text-xl font-medium aria-[current=page]:text-leaf">{label}</Link>
      {href === "/procedures" && (
        <ul className="grid grid-cols-2 gap-x-4 pb-3 text-base text-quiet">
          {procedures.map((p) => <li key={p.slug}><Link href={`/procedures/${p.slug}`} onClick={onClick} className="block py-1.5">{p.name}</Link></li>)}
        </ul>
      )}
    </div>
  ));
}

function CurrentDesktopLinks() {
  return <DesktopLinks path={usePathname()} />;
}

function CurrentMobileLinks({ onClick }: { onClick: () => void }) {
  return <MobileLinks path={usePathname()} onClick={onClick} />;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="wrap flex h-18 items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" onClick={close} className="shrink-0 justify-self-start">
          <Logo className="h-11 w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden lg:flex">
          <Suspense fallback={<DesktopLinks />}><CurrentDesktopLinks /></Suspense>
        </nav>
        <Link href="/contact" className="btn btn-solid justify-self-end max-lg:hidden">Patient enquiry</Link>
        <button type="button" className="btn btn-line lg:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </div>
      <div id="mobile-nav" className="lg:hidden">
        {open && (
          <nav aria-label="Mobile" className="mobile-menu absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-white shadow-lift">
            <div className="wrap grid pt-2 pb-5">
              <Suspense fallback={<MobileLinks onClick={close} />}><CurrentMobileLinks onClick={close} /></Suspense>
              <Link href="/contact" onClick={close} className="btn btn-solid mt-5">Patient enquiry</Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
