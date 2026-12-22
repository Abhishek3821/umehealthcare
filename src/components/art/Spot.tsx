"use client";

import { motion } from "motion/react";
import { c } from "./colors";

const line = { fill: "none", stroke: c.night, strokeWidth: 6, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const draw = {
  variants: { off: { pathLength: 0 }, on: { pathLength: 1 } },
  transition: { duration: 1.1, delay: 0.25, ease: "easeInOut" },
} as const;
const thread = { fill: "none", stroke: c.thread, strokeWidth: 8, strokeLinecap: "round", strokeLinejoin: "round", ...draw } as const;

const MiniHospital = ({ x, y, fill }: { x: number; y: number; fill: string }) => (
  <g transform={`translate(${x} ${y})`}><rect width="52" height="58" rx="6" fill={fill} /><path d="M26 12 V32 M16 22 H36" stroke={c.white} strokeWidth="7" strokeLinecap="round" /><rect x="19" y="40" width="14" height="18" fill={c.night} /></g>
);

const spots = {
  form: (
    <>
      <rect x="46" y="24" width="112" height="150" rx="12" fill={c.white} />
      <rect x="78" y="12" width="48" height="26" rx="9" fill={c.leaf} />
      <path d="M68 68 H136 M68 96 H118" {...line} stroke={c.sage} />
      <motion.path d="M72 136 L90 152 L130 118" {...thread} />
    </>
  ),
  phone: (
    <>
      <rect x="62" y="18" width="84" height="160" rx="18" fill={c.night} />
      <rect x="70" y="34" width="68" height="120" rx="6" fill={c.mint} />
      <circle cx="104" cy="82" r="21" fill={c.coral} />
      <path d="M95 74 C93 88 102 96 114 93" {...line} stroke={c.white} strokeWidth={7} />
      <motion.path d="M156 62 C168 78 168 98 156 114 M174 48 C194 74 194 104 174 128" {...thread} />
      <motion.path d="M52 62 C40 78 40 98 52 114 M34 48 C14 74 14 104 34 128" {...thread} />
    </>
  ),
  hospital: (
    <>
      <rect x="40" y="58" width="120" height="118" rx="10" fill={c.coral} />
      <circle cx="100" cy="52" r="30" fill={c.white} />
      <path d="M100 37 V67 M85 52 H115" stroke={c.coral} strokeWidth="10" strokeLinecap="round" />
      <path d="M58 98 h20 v22 h-20z M122 98 h20 v22 h-20z" fill={c.butter} />
      <path d="M82 176 V146 A18 18 0 0 1 118 146 V176 Z" fill={c.night} />
      <motion.path d="M10 176 H190" {...thread} />
    </>
  ),
  decide: (
    <>
      <circle cx="100" cy="56" r="34" fill={c.skin} />
      <path d="M64 56 C58 18 84 10 104 14 C132 14 142 32 136 58 C128 40 112 36 98 38 C82 38 70 44 64 56 Z" fill={c.night} />
      <path d="M36 180 C36 126 64 104 100 104 S164 126 164 180 Z" fill={c.leaf} />
      <motion.path d="M100 128 C84 110 62 130 78 148 L100 168 L122 148 C138 130 116 110 100 128 Z" {...thread} />
    </>
  ),
  network: (
    <>
      <motion.path d="M46 100 C80 100 90 40 130 40 M46 100 H130 M46 100 C80 100 90 160 130 160" {...thread} />
      <circle cx="40" cy="100" r="26" fill={c.coral} />
      <path d="M30 100 L38 108 L52 92" {...line} stroke={c.white} />
      <MiniHospital x={132} y={8} fill={c.leaf} /><MiniHospital x={132} y={72} fill={c.coral} /><MiniHospital x={132} y={136} fill={c.leaf} />
    </>
  ),
  calendar: (
    <>
      <rect x="28" y="36" width="144" height="136" rx="14" fill={c.white} />
      <path d="M28 76 V50 A14 14 0 0 1 42 36 H158 A14 14 0 0 1 172 50 V76 Z" fill={c.coral} />
      <path d="M66 24 V48 M134 24 V48" {...line} strokeWidth={9} />
      <path d="M58 100 h.1 M86 100 h.1 M114 100 h.1 M142 100 h.1 M58 124 h.1 M86 124 h.1 M142 124 h.1 M58 148 h.1 M86 148 h.1 M114 148 h.1" stroke={c.sage} strokeWidth="14" strokeLinecap="round" />
      <motion.path d="M114 106 C134 104 136 142 114 142 C94 142 94 106 118 104" {...thread} />
    </>
  ),
  risk: (
    <>
      <path d="M40 30 A12 12 0 0 1 52 18 H120 L156 54 V166 A12 12 0 0 1 144 178 H52 A12 12 0 0 1 40 166 Z" fill={c.white} />
      <path d="M120 18 V54 H156 Z" fill={c.sage} />
      <path d="M98 66 L138 134 H58 Z" fill={c.coral} stroke={c.coral} strokeWidth="10" strokeLinejoin="round" />
      <path d="M98 88 V108 M98 124 h.1" {...line} stroke={c.white} strokeWidth={9} />
      <motion.path d="M62 158 H134" {...thread} />
    </>
  ),
  chat: (
    <>
      <path d="M22 30 H124 A16 16 0 0 1 140 46 V88 A16 16 0 0 1 124 104 H66 L38 130 V104 H22 A16 16 0 0 1 6 88 V46 A16 16 0 0 1 22 30 Z" fill={c.leaf} />
      <path d="M44 67 h.1 M73 67 h.1 M102 67 h.1" stroke={c.white} strokeWidth="14" strokeLinecap="round" />
      <path d="M84 86 H178 A16 16 0 0 1 194 102 V142 A16 16 0 0 1 178 158 H172 V182 L146 158 H84 A16 16 0 0 1 68 142 V102 A16 16 0 0 1 84 86 Z" fill={c.white} />
      <motion.path d="M92 122 C102 104 112 104 120 122 S140 140 148 122 S162 106 172 120" {...thread} />
    </>
  ),
  question: (
    <>
      <circle cx="100" cy="96" r="78" fill={c.leaf} />
      <path d="M54 156 L46 190 L88 172 Z" fill={c.leaf} />
      <motion.path d="M76 76 C76 44 126 44 126 78 C126 100 100 100 100 122" {...thread} strokeWidth={13} />
      <circle cx="100" cy="146" r="8" fill={c.thread} />
    </>
  ),
  bag: (
    <>
      <path d="M72 62 V46 A16 16 0 0 1 88 30 H112 A16 16 0 0 1 128 46 V62" {...line} strokeWidth={10} />
      <rect x="24" y="60" width="152" height="112" rx="16" fill={c.coral} />
      <path d="M24 104 H176" stroke={c.white} strokeWidth="6" />
      <circle cx="100" cy="104" r="24" fill={c.white} />
      <motion.path d="M100 92 V116 M88 104 H112" {...thread} />
    </>
  ),
  lock: (
    <>
      <path d="M62 92 V62 A38 38 0 0 1 138 62 V92" {...line} stroke={c.sage} strokeWidth={16} />
      <rect x="34" y="86" width="132" height="96" rx="18" fill={c.coral} />
      <circle cx="100" cy="126" r="15" fill={c.night} />
      <path d="M100 130 V156" {...line} strokeWidth={12} />
      <motion.path d="M52 166 H148" {...thread} />
    </>
  ),
  layers: (
    <>
      <path d="M10 60 C50 40 90 78 130 58 S180 56 190 60 V120 H10 Z" fill={c.skin} />
      <path d="M10 96 C50 82 90 112 130 96 S180 92 190 96 V160 H10 Z" fill={c.butter} />
      <path d="M10 136 C50 126 90 146 130 136 S180 132 190 136 V172 H10 Z" fill={c.coral} />
      <motion.path d="M100 20 V166" {...thread} strokeDasharray="none" />
    </>
  ),
};

export type SpotName = keyof typeof spots;

/** The same drawing placed inside a larger scene, which supplies the on/off state. */
export function SpotGroup({ name, x, y, scale }: { name: SpotName; x: number; y: number; scale: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>{spots[name]}</g>;
}

export function Spot({ name, className }: { name: SpotName; className?: string }) {
  return (
    <motion.svg viewBox="0 0 200 200" className={className} aria-hidden initial="off" whileInView="on" viewport={{ once: true, amount: 0.6 }}>
      {spots[name]}
    </motion.svg>
  );
}
