"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { c } from "./colors";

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
    <div ref={ref} className={className}><svg viewBox="0 0 680 640" className="block h-full w-full" role="img" aria-label="Illustration of a doctor with a stethoscope talking with a patient">
      <motion.g style={{ y: far }}>
        <path d="M110 640 V270 C110 130 214 40 350 40 S590 130 590 270 V640 Z" fill={c.leaf} />
        <path d="M150 640 V276 C150 156 236 80 350 80 S550 156 550 276 V640 Z" fill={c.sage} />
        <path d="M350 80 V640 M150 330 H550" stroke={c.leaf} strokeWidth={12} />
      </motion.g>
      <motion.g style={{ y: near }}>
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
export function HospitalScene({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 0.7"] });
  const pathLength = useTransform(scrollYProgress, [0.25, 1], [still ? 1 : 0, 1]);
  const far = useTransform(scrollYProgress, [0, 1], [still ? 0 : 60, 0]);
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
      <motion.path d="M-10 250 C40 120 90 150 115 218 C160 300 260 20 415 128 C520 210 610 60 720 188 C800 280 920 -30 1065 108 C1120 160 1170 130 1210 60" fill="none" stroke={c.thread} strokeWidth="9" strokeLinecap="round" style={{ pathLength }} />
    </svg></div>
  );
}
