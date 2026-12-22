"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { c } from "./colors";
import { SpotGroup } from "./Spot";

function Bust({ skin, shade, clothes, children, hair }: { skin: string; shade: string; clothes: string; hair: React.ReactNode; children?: React.ReactNode }) {
  return (
    <>
      <path d="M-160 330 C-160 210 -110 176 -44 160 L44 160 C110 176 160 210 160 330 Z" fill={clothes} />
      <path d="M-34 90 H34 V158 C34 186 -34 186 -34 158 Z" fill={shade} />
      <path d="M-62 20 C-62 -40 62 -40 62 20 C62 84 34 124 0 124 C-34 124 -62 84 -62 20 Z" fill={skin} />
      {hair}
      <path d="M-34 34 C-28 28 -20 28 -14 34 M14 34 C20 28 28 28 34 34" fill="none" stroke={c.night} strokeWidth={5} strokeLinecap="round" />
      <path d="M0 42 C-4 56 -8 64 2 66" fill="none" stroke={shade} strokeWidth={5} strokeLinecap="round" />
      <path d="M-18 86 C-8 97 10 97 20 85" fill="none" stroke={c.night} strokeWidth={5} strokeLinecap="round" />
      {children}
    </>
  );
}

/** Doctor and patient in conversation. The stethoscope becomes the page's thread. */
export function HeroScene({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const far = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 90]);
  const near = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : -60]);
  return (
    <div ref={ref} className={className}><svg viewBox="0 0 680 640" preserveAspectRatio="xMidYMax meet" className="block h-full w-full" role="img" aria-label="Illustration of a doctor with a stethoscope talking with a patient">
      <motion.g style={{ y: far }}>
        <path d="M110 640 V270 C110 130 214 40 350 40 S590 130 590 270 V640 Z" fill={c.leaf} />
        <path d="M150 640 V276 C150 156 236 80 350 80 S550 156 550 276 V640 Z" fill={c.sage} />
        <path d="M350 80 V640 M150 330 H550" stroke={c.leaf} strokeWidth={12} />
      </motion.g>
      <g transform="translate(604 640)">
        <path d="M0 -70 C-10 -150 -66 -160 -72 -214 C-24 -212 6 -176 4 -120 C8 -190 40 -226 78 -230 C76 -170 50 -140 12 -110 L10 -70 Z" fill={c.sage} />
        <path d="M-44 -78 H52 L40 0 H-32 Z" fill={c.coral} />
      </g>
      <motion.g style={{ y: near }}>
        <g transform="translate(540 60) rotate(6)">
          <rect width="112" height="112" rx="18" fill={c.white} />
          <path d="M0 36 V18 A18 18 0 0 1 18 0 H94 A18 18 0 0 1 112 18 V36 Z" fill={c.coral} />
          <path d="M28 60 h.1 M56 60 h.1 M84 60 h.1 M28 86 h.1 M84 86 h.1" stroke={c.sage} strokeWidth="15" strokeLinecap="round" />
          <circle cx="56" cy="86" r="13" fill={c.thread} />
        </g>
        <path d="M60 110 H232 A30 30 0 0 1 262 140 V196 A30 30 0 0 1 232 226 H150 L112 264 V226 H60 A30 30 0 0 1 30 196 V140 A30 30 0 0 1 60 110 Z" fill={c.white} />
        <motion.path d="M64 168 C80 138 98 138 108 168 S138 198 150 168 S178 138 190 168 S214 192 230 164" fill="none" stroke={c.coral} strokeWidth={9} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 0.5, ease: "easeInOut" }} />
      </motion.g>
      <g transform="translate(440 296) scale(1.14)">
        <Bust skin={c.skinDeep} shade={c.skinDarker} clothes={c.white}
          hair={<><circle cx="14" cy="-62" r="30" fill={c.night} /><path d="M-68 34 C-78 -44 -30 -66 4 -64 C52 -62 80 -30 68 36 C60 6 40 -10 6 -14 C-30 -10 -58 0 -68 34 Z" fill={c.night} /></>}>
          <path d="M-44 160 L0 250 L44 160 C20 178 -20 178 -44 160 Z" fill={c.leaf} />
          <path d="M-44 160 L-76 204 L-34 226 L0 330 L34 226 L76 204 L44 160 L0 252 Z" fill={c.mint} />
        </Bust>
      </g>
      <motion.path d="M388 484 C372 560 420 584 440 584 S508 560 492 484 M440 584 C440 612 440 626 440 640" fill="none" stroke={c.thread} strokeWidth={11} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }} />
      <g transform="translate(196 392) scale(1.02)">
        <Bust skin={c.skin} shade={c.skinDeep} clothes={c.coral}
          hair={<path d="M-68 22 C-80 -48 -38 -72 6 -66 C58 -64 78 -28 66 24 C62 4 54 -8 44 -14 C10 2 -28 0 -48 -14 C-58 -4 -64 8 -68 22 Z" fill={c.night} />}>
          <path d="M-44 160 C-24 194 24 194 44 160 L56 165 C32 214 -32 214 -56 165 Z" fill={c.thread} />
        </Bust>
      </g>
    </svg></div>
  );
}

function Building({ x, w, h, fill, win, sign }: { x: number; w: number; h: number; fill: string; win: string; sign?: boolean }) {
  const cols = Math.floor((w - 30) / 44);
  const rows = Math.floor((h - 120) / 52);
  const pad = (w - cols * 44 + 18) / 2;
  return (
    <g transform={`translate(${x} ${420 - h})`}>
      <rect width={w} height={h} rx="10" fill={fill} />
      {Array.from({ length: rows * cols }, (_, i) => (
        <rect key={i} x={pad + (i % cols) * 44} y={(sign ? 74 : 34) + Math.floor(i / cols) * 52} width="26" height="32" rx="4" fill={win} />
      ))}
      <path d={`M${w / 2 - 24} ${h} V${h - 38} A24 24 0 0 1 ${w / 2 + 24} ${h - 38} V${h} Z`} fill={c.night} />
      {sign && <><circle cx={w / 2} cy="8" r="38" fill={c.white} /><path d={`M${w / 2} -12 V28 M${w / 2 - 20} 8 H${w / 2 + 20}`} stroke={c.coral} strokeWidth="13" strokeLinecap="round" /></>}
    </g>
  );
}

/** Several hospitals joined by one thread, drawn as the page scrolls. */
export function HospitalScene({ className, play }: { className?: string; play?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 0.7"] });
  const scrolled = useTransform(scrollYProgress, [0.25, 1], [still ? 1 : 0, 1]);
  const far = useTransform(scrollYProgress, [0, 1], [still || play ? 0 : 60, 0]);
  return (
    <div ref={ref} className={className}><svg viewBox="0 -60 1200 480" className="block h-full w-full" role="img" aria-label="Illustration of several hospital buildings joined by one thread">
      <motion.g style={{ y: far }}>
        <Building x={150} w={130} h={250} fill={c.sage} win={c.mint} />
        <Building x={500} w={120} h={330} fill={c.sage} win={c.mint} />
        <Building x={890} w={140} h={280} fill={c.sage} win={c.mint} />
      </motion.g>
      <Building x={20} w={190} h={210} fill={c.leaf} win={c.butter} sign />
      <Building x={300} w={230} h={300} fill={c.coral} win={c.butter} sign />
      <Building x={620} w={200} h={240} fill={c.green} win={c.butter} sign />
      <Building x={960} w={210} h={320} fill={c.leaf} win={c.butter} sign />
      {[250, 575, 860].map((x) => <g key={x}><path d={`M${x} 420 V350`} stroke={c.night} strokeWidth="8" /><ellipse cx={x} cy="330" rx="28" ry="40" fill={c.leaf} /></g>)}
      <motion.path d="M-10 250 C40 120 90 150 115 218 C160 300 260 20 415 128 C520 210 610 60 720 188 C800 280 920 -30 1065 108 C1120 160 1170 130 1210 60" fill="none" stroke={c.thread} strokeWidth="9" strokeLinecap="round"
        {...(play ? { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 2.4, delay: 0.4, ease: "easeInOut" as const } } : { style: { pathLength: scrolled } })} />
    </svg></div>
  );
}

const scene = { className: "block h-full w-full", preserveAspectRatio: "xMidYMid meet", role: "img", initial: "off", animate: "on" } as const;
const drawn = { variants: { off: { pathLength: 0 }, on: { pathLength: 1 } }, transition: { duration: 1.9, delay: 0.2, ease: "easeInOut" } } as const;
const sewn = { fill: "none", stroke: c.thread, strokeWidth: 11, strokeLinecap: "round", ...drawn } as const;

/** The four steps, threaded together. */
export function StepsScene() {
  return (
    <motion.svg viewBox="0 0 680 600" {...scene} aria-label="Illustration of a form, a phone, a hospital and a patient joined by one thread">
      <motion.path d="M10 40 C80 10 130 60 170 150 C230 290 420 20 510 160 C590 300 190 260 170 430 C160 560 400 580 510 440 C560 380 620 380 680 420" {...sewn} />
      {([["form", 170, 150], ["phone", 510, 160], ["hospital", 170, 430], ["decide", 510, 440]] as const).map(([name, x, y]) => (
        <g key={name}><circle cx={x} cy={y} r="122" fill={c.mint} /><SpotGroup name={name} x={x - 80} y={y - 80} scale={0.8} /></g>
      ))}
    </motion.svg>
  );
}

/** An open book with the thread as its bookmark. */
export function BookScene() {
  return (
    <motion.svg viewBox="0 0 680 600" {...scene} aria-label="Illustration of an open book with drawings on its pages">
      <path d="M40 150 C140 110 260 120 340 170 C420 120 540 110 640 150 V520 C540 484 420 492 340 540 C260 492 140 484 40 520 Z" fill={c.night} />
      <path d="M66 130 C160 96 270 106 340 156 V506 C270 460 160 452 66 482 Z" fill={c.white} />
      <path d="M614 130 C520 96 410 106 340 156 V506 C410 460 520 452 614 482 Z" fill={c.mint} />
      <SpotGroup name="layers" x={112} y={140} scale={0.9} />
      <path d="M112 350 C170 336 240 340 296 364 M112 390 C170 376 240 380 296 404 M112 430 C160 418 200 420 236 430" fill="none" stroke={c.sage} strokeWidth="9" strokeLinecap="round" />
      <SpotGroup name="question" x={388} y={142} scale={0.95} />
      <path d="M568 372 C510 358 440 362 384 386 M568 412 C510 398 440 402 384 426" fill="none" stroke={c.sage} strokeWidth="9" strokeLinecap="round" />
      <motion.path d="M340 60 V508 C340 560 392 540 388 596" {...sewn} />
    </motion.svg>
  );
}

/** A patient with several hospitals to choose from. */
export function ChoiceScene() {
  return (
    <motion.svg viewBox="0 0 680 640" {...scene} preserveAspectRatio="xMidYMax meet" aria-label="Illustration of a patient joined by threads to three hospitals">
      <motion.path d="M340 420 C250 380 110 380 110 210" {...sewn} />
      <motion.path d="M340 420 V120" {...sewn} />
      <motion.path d="M340 420 C430 380 570 380 570 210" {...sewn} />
      {([[110, 180, c.sage], [340, 104, c.butter], [570, 180, c.sage]] as const).map(([x, y, fill]) => (
        <g key={x}><circle cx={x} cy={y} r="100" fill={fill} /><SpotGroup name="hospital" x={x - 64} y={y - 68} scale={0.64} /></g>
      ))}
      <g transform="translate(340 330) scale(1.06)">
        <Bust skin={c.skinDark} shade={c.skinDarker} clothes={c.thread}
          hair={<path d="M-66 40 C-92 -50 -40 -76 2 -72 C52 -74 90 -44 68 40 C84 120 74 156 56 168 C52 120 62 60 40 -2 C10 -6 -14 -14 -28 -28 C-34 0 -58 60 -54 168 C-78 156 -84 110 -66 40 Z" fill={c.night} />}>
          <path d="M-44 160 C-24 194 24 194 44 160 L56 165 C32 214 -32 214 -56 165 Z" fill={c.coral} />
        </Bust>
      </g>
    </motion.svg>
  );
}
