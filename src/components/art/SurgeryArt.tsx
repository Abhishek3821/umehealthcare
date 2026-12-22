"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { useEffect, useId, useRef } from "react";
import { c } from "./colors";

/**
 * One drawing per surgery. `t` runs from 0 (before) to 1 (healed), so the same
 * drawing can follow the scroll position, play once, or stay still.
 */
type Draw = (props: { t: MotionValue<number>; id: string }) => React.ReactNode;

const dash = { fill: "none", stroke: c.white, strokeWidth: 5, strokeDasharray: "2 13", strokeLinecap: "round" } as const;

/** Small stitches that close along a line as the drawing heals. */
function Stitches({ t, at }: { t: MotionValue<number>; at: [number, number, number][] }) {
  const pathLength = useTransform(t, [0.6, 0.95], [0, 1]);
  const opacity = useTransform(t, [0.58, 0.64], [0, 1]);
  return (
    <motion.g style={{ opacity }}>
      {at.map(([x, y, r]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
          <motion.path d="M-9 -9 L9 9" stroke={c.thread} strokeWidth={5} strokeLinecap="round" style={{ pathLength }} />
          <motion.path d="M9 -9 L-9 9" stroke={c.thread} strokeWidth={5} strokeLinecap="round" style={{ pathLength }} />
        </g>
      ))}
    </motion.g>
  );
}

const sideBody = (x: number, y: number) =>
  `M182 0 C182 40 178 60 164 82 C150 108 ${x} ${y - 40} ${x} ${y} C${x} ${y + 34} 146 ${y + 34} 160 232 C152 274 142 320 138 400 L300 400 C312 350 304 300 276 262 C292 200 300 130 274 84 C256 62 248 40 248 0 Z`;
const sideTop = (x: number, y: number) =>
  `M164 82 C150 108 ${x} ${y - 40} ${x} ${y} C${x} ${y + 34} 146 ${y + 34} 160 232 C200 246 250 246 283 232 C295 180 294 130 274 84 C262 112 240 132 214 132 C190 130 172 110 164 82 Z`;
const sideEdge = (x: number, y: number) => `M164 82 C150 108 ${x} ${y - 40} ${x} ${y} C${x} ${y + 34} 146 ${y + 34} 160 232`;

function SideTorso({ t, from, to, skin, arm, top }: { t: MotionValue<number>; from: [number, number]; to: [number, number]; skin: string; arm: string; top: string }) {
  const range = [0.15, 0.8];
  const body = useTransform(t, range, [sideBody(...from), sideBody(...to)]);
  const cloth = useTransform(t, range, [sideTop(...from), sideTop(...to)]);
  return (
    <>
      <motion.path d={body} fill={skin} />
      <motion.path d={cloth} fill={top} />
      <path d={sideEdge(...from)} {...dash} />
      <path d={sideEdge(...to)} {...dash} opacity={0.55} />
      <path d="M240 118 C250 180 252 220 246 268 C242 310 232 350 226 420" fill="none" stroke={arm} strokeWidth={46} strokeLinecap="round" />
    </>
  );
}

const Augmentation: Draw = ({ t }) => <SideTorso t={t} from={[142, 170]} to={[106, 172]} skin={c.skin} arm={c.skinDeep} top={c.butter} />;

const Reduction: Draw = ({ t }) => (
  <g transform="translate(400 0) scale(-1 1)">
    <SideTorso t={t} from={[66, 200]} to={[116, 170]} skin={c.skinDark} arm={c.skinDarker} top={c.mint} />
  </g>
);

const face = (nose: string) =>
  `M330 62 C250 70 204 132 202 204 C201 226 194 240 198 258 ${nose} C168 406 178 408 176 418 C172 432 152 438 152 452 C153 462 170 464 182 468 C168 472 158 480 162 494 C166 506 180 506 178 520 C174 534 164 546 168 568 C174 596 206 606 240 604 C280 602 312 604 326 640 C336 668 330 700 318 740 L560 740 C520 680 516 610 530 540 C600 440 620 300 570 190 C528 98 430 50 330 62 Z`;
const humpNose = "C190 274 146 296 122 372 C112 396 132 410 156 406";
const newNose = "C206 298 172 340 142 372 C130 388 140 402 156 404";

const Rhinoplasty: Draw = ({ t }) => {
  const d = useTransform(t, [0.15, 0.8], [face(humpNose), face(newNose)]);
  return (
    <g transform="translate(-52 -20) scale(0.74)">
      <motion.path d={d} fill={c.skin} />
      <path d="M326 60 C420 34 536 90 578 186 C628 300 606 446 534 548 C500 520 470 480 452 430 C446 400 450 360 440 336 C426 306 396 300 380 322 C372 270 372 230 340 190 C306 168 262 160 232 130 C254 88 288 64 326 60 Z" fill={c.night} />
      <path d="M386 332 C402 306 438 316 440 352 C442 384 422 396 414 418 C406 436 388 432 388 412 Z" fill={c.skinDeep} />
      <path d="M212 236 C238 214 276 216 304 236" fill="none" stroke={c.night} strokeWidth={9} strokeLinecap="round" />
      <path d="M226 284 C242 298 266 300 288 286" fill="none" stroke={c.night} strokeWidth={7} strokeLinecap="round" />
      <path d="M182 468 C196 472 208 470 218 462" fill="none" stroke={c.night} strokeWidth={6} strokeLinecap="round" />
      <path d={`M198 258 ${humpNose}`} {...dash} strokeWidth={7} strokeDasharray="2 18" />
      <path d={`M198 258 ${newNose}`} {...dash} strokeWidth={7} strokeDasharray="2 18" opacity={0.6} />
    </g>
  );
};

const waist = (w: number, h: number) =>
  `M112 0 C112 60 ${w} 90 ${w} 150 C${w} 200 ${h} 220 ${h} 280 C${h} 330 ${h + 6} 360 ${h + 8} 400 L${392 - h} 400 C${394 - h} 360 ${400 - h} 330 ${400 - h} 280 C${400 - h} 220 ${400 - w} 200 ${400 - w} 150 C${400 - w} 90 288 60 288 0 Z`;

const Liposuction: Draw = ({ t, id }) => {
  const d = useTransform(t, [0.15, 0.85], [waist(70, 52), waist(124, 84)]);
  return (
    <>
      <clipPath id={id}><motion.path d={d} /></clipPath>
      <path d={waist(70, 52)} {...dash} />
      <motion.path d={d} fill={c.skinDeep} />
      <g clipPath={`url(#${id})`}>
        <path d="M0 0 H400 V44 C300 74 100 74 0 44 Z" fill={c.coral} />
        <path d="M0 262 C120 300 280 300 400 262 V400 H0 Z" fill={c.night} />
      </g>
      <path d="M200 188 C193 198 193 208 200 214 C207 208 207 198 200 188 Z" fill={c.skinDarker} />
    </>
  );
};

const surface = (peak: number, y: number, bottom = 400) =>
  `M0 ${y} C90 ${y} 120 ${y - peak} 200 ${y - peak} C280 ${y - peak} 310 ${y} 400 ${y} L400 ${bottom} L0 ${bottom} Z`;

const Lipoma: Draw = ({ t }) => {
  const skin = useTransform(t, [0.35, 0.8], [surface(76, 168), surface(0, 168)]);
  const deep = useTransform(t, [0.35, 0.8], [surface(58, 204), surface(0, 204)]);
  const y = useTransform(t, [0.1, 0.7], [0, -122]);
  const scale = useTransform(t, [0.1, 0.7], [1, 0.8]);
  return (
    <>
      <motion.path d={skin} fill={c.skin} />
      <motion.path d={deep} fill={c.coral} />
      <path d="M0 300 C70 284 120 316 200 300 S330 286 400 302 V400 H0 Z" fill={c.butter} />
      <path d="M60 352 h.1 M130 340 h.1 M200 360 h.1 M270 342 h.1 M340 358 h.1" stroke={c.thread} strokeWidth={26} strokeLinecap="round" opacity={0.55} />
      <motion.g style={{ y, scale }}>
        <path d="M138 206 C130 172 164 156 190 164 C214 148 256 162 262 190 C276 216 246 240 216 232 C186 246 146 236 138 206 Z" fill={c.butter} />
        <path d="M168 196 C178 184 192 182 202 188 M214 208 C226 212 238 206 240 196" fill="none" stroke={c.thread} strokeWidth={6} strokeLinecap="round" />
      </motion.g>
      <Stitches t={t} at={[[160, 180, 0], [200, 180, 0], [240, 180, 0]]} />
    </>
  );
};

const canal = "M96 0 C84 90 120 150 168 196 C184 214 186 240 186 290 C186 340 180 372 160 400 L240 400 C220 372 214 340 214 290 C214 240 216 214 232 196 C280 150 316 90 304 0 Z";

/** Tissue around the canal: lining, sphincter muscles and the skin below. */
function CanalBlock({ children }: { children: React.ReactNode }) {
  return (
    <>
      <rect width="400" height="400" fill={c.blush} />
      <path d={canal} fill="none" stroke={c.coral} strokeWidth={30} />
      <ellipse cx="138" cy="300" rx="22" ry="48" fill={c.coral} />
      <ellipse cx="262" cy="300" rx="22" ry="48" fill={c.coral} />
      <path d="M0 366 H146 C158 366 164 380 150 400 H0 Z M400 366 H254 C242 366 236 380 250 400 H400 Z" fill={c.skinDeep} />
      {children}
    </>
  );
}

const Piles: Draw = ({ t }) => {
  const scale = useTransform(t, [0.15, 0.8], [1, 0.35]);
  return (
    <CanalBlock>
      <path d={canal} fill={c.night} />
      <motion.g style={{ scale, transformBox: "fill-box", originX: 0, originY: 0.5 }}>
        <path d="M140 164 C176 140 204 170 199 208 C196 240 188 262 182 262 C186 226 176 200 140 164 Z" fill={c.berry} />
      </motion.g>
      <motion.g style={{ scale, transformBox: "fill-box", originX: 1, originY: 0.5 }}>
        <path d="M260 164 C224 140 201 176 204 216 C206 250 212 276 218 276 C214 226 224 200 260 164 Z" fill={c.berry} />
      </motion.g>
      <ellipse cx="200" cy="210" rx="92" ry="84" {...dash} />
    </CanalBlock>
  );
};

const Fistula: Draw = ({ t }) => {
  const tunnel = "M214 232 C268 214 318 280 326 404";
  const width = useTransform(t, [0.45, 0.95], [30, 5]);
  const pathLength = useTransform(t, [0.1, 0.5], [0, 1]);
  return (
    <CanalBlock>
      <motion.path d={tunnel} fill="none" stroke={c.berry} style={{ strokeWidth: width }} />
      <path d={canal} fill={c.night} />
      <motion.path d={tunnel} fill="none" stroke={c.thread} strokeWidth={7} strokeLinecap="round" style={{ pathLength }} />
      <circle cx="214" cy="232" r="9" fill={c.thread} />
    </CanalBlock>
  );
};

const art: Record<string, { draw: Draw; label: string }> = {
  "breast-augmentation": { draw: Augmentation, label: "Side view of a torso with the bust outline before and after added volume" },
  "breast-reduction": { draw: Reduction, label: "Side view of a torso with the bust outline before and after reduction" },
  rhinoplasty: { draw: Rhinoplasty, label: "Face in profile with the nose outline before and after reshaping" },
  liposuction: { draw: Liposuction, label: "Waist and hips with the outline before and after fat removal" },
  "lipoma-removal": { draw: Lipoma, label: "Layers of skin with a fatty lump being lifted out and the skin closed" },
  "piles-surgery": { draw: Piles, label: "Cross-section of the anal canal with swollen cushions that shrink" },
  "fistula-surgery": { draw: Fistula, label: "Cross-section showing a fistula tunnel beside the anal canal, with a drainage thread" },
};

/** Cross-sections fill their panel; figures stand on its lower edge. */
const fullBleed = new Set(["lipoma-removal", "piles-surgery", "fistula-surgery"]);

export function SurgeryArt({ slug, t, className }: { slug: string; t: MotionValue<number>; className?: string }) {
  const id = useId();
  const entry = art[slug];
  if (!entry) return null;
  const Draw = entry.draw;
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio={fullBleed.has(slug) ? "xMidYMid slice" : "xMidYMax meet"} className={className} role="img" aria-label={`Illustration: ${entry.label}`}>
      <Draw t={t} id={id} />
    </svg>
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
