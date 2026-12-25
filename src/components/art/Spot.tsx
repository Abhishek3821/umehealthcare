"use client";

import { m } from "motion/react";
import { useId } from "react";
import { c } from "./colors";
import { paint, Shades } from "./shade";

const line = { fill: "none", stroke: c.night, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const draw = {
  variants: { off: { pathLength: 0 }, on: { pathLength: 1 } },
  transition: { duration: 1.1, delay: 0.25, ease: "easeInOut" },
} as const;
const thread = { fill: "none", stroke: c.thread, strokeWidth: 6, strokeLinecap: "round", strokeLinejoin: "round", ...draw } as const;

type Paint = ReturnType<typeof paint>;

/** A soft contact shadow, so objects sit on a surface instead of floating flat. */
const Floor = ({ u }: { u: Paint }) => <ellipse cx="100" cy="182" rx="80" ry="10" fill={u("shadow")} />;

const MiniHospital = ({ x, y, u }: { x: number; y: number; u: Paint }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width="54" height="58" rx="3" fill={u("wall")} stroke="#aebdc4" strokeWidth="1.5" />
    <path d="M6 32 H48 M6 42 H48" stroke={u("glass")} strokeWidth="6" />
    <path d="M27 9 V25 M19 17 H35" stroke={c.leaf} strokeWidth="5" />
    <rect x="20" y="46" width="14" height="12" fill={c.night} />
  </g>
);

const person = (u: Paint, x: number, y: number, s = 1) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-10 18 H10 V40 H-10 Z" fill={u("skinDark")} />
    <path d="M-58 104 C-58 58 -32 40 -12 36 Q0 48 12 36 C32 40 58 58 58 104 Z" fill={u("teal")} />
    <path d="M-23 -2 C-23 -34 23 -34 23 -2 C23 20 12 32 0 32 C-12 32 -23 20 -23 -2 Z" fill={u("skin")} />
    <path d="M-25 2 C-32 -34 0 -42 14 -33 C30 -30 30 -10 24 4 C22 -12 14 -18 6 -20 C-6 -12 -20 -12 -25 2 Z" fill={u("hair")} />
    <path d="M-12 2 h8 M4 2 h8 M-7 19 q7 4 14 0" {...line} strokeWidth={2} />
  </g>
);

const spots = (u: Paint) => ({
  form: (
    <>
      <Floor u={u} />
      <rect x="42" y="22" width="116" height="156" rx="10" fill={u("navy")} />
      <rect x="50" y="32" width="100" height="138" rx="4" fill={u("cloth")} />
      <path d="M80 18 H120 A6 6 0 0 1 126 24 V40 H74 V24 A6 6 0 0 1 80 18 Z" fill={u("steel")} />
      <path d="M64 60 H136 M64 76 H122" {...line} stroke="#8fa3ab" />
      {[100, 128].map((y) => <g key={y}><rect x="64" y={y - 8} width="14" height="14" rx="3" {...line} stroke={c.leaf} strokeWidth={2} /><path d={`M88 ${y} H134`} {...line} stroke="#c3ced3" /></g>)}
      <m.path d="M66 99 L71 104 L82 90 M66 127 L71 132 L82 118" {...thread} strokeWidth={4} />
      <path d="M150 150 L174 72" stroke={u("steel")} strokeWidth="9" strokeLinecap="round" />
    </>
  ),
  phone: (
    <>
      <Floor u={u} />
      <rect x="62" y="14" width="78" height="164" rx="16" fill={u("navy")} />
      <rect x="67" y="22" width="68" height="148" rx="10" fill={u("cloth")} />
      <path d="M87 27 H115" {...line} strokeWidth={6} />
      <circle cx="101" cy="72" r="24" fill="#dcebe8" />
      {person(u, 101, 70, 0.42)}
      <path d="M80 112 H122 M88 124 H114" {...line} stroke="#b5c3c9" />
      <circle cx="101" cy="148" r="14" fill={u("teal")} />
      <path d="M95 143 C94 151 100 156 108 154" {...line} stroke="#fff" />
      <m.path d="M152 66 C164 82 164 100 152 116 M168 52 C188 76 188 106 168 130" {...thread} />
      <m.path d="M50 66 C38 82 38 100 50 116 M34 52 C14 76 14 106 34 130" {...thread} />
    </>
  ),
  hospital: (
    <>
      <Floor u={u} />
      <rect x="66" y="34" width="68" height="142" fill={u("wall")} stroke="#aebdc4" strokeWidth="1.5" />
      <rect x="18" y="84" width="48" height="92" fill={u("wall")} stroke="#aebdc4" strokeWidth="1.5" />
      <rect x="134" y="84" width="48" height="92" fill={u("wall")} stroke="#aebdc4" strokeWidth="1.5" />
      <path d="M24 100 H60 M24 120 H60 M24 140 H60 M140 100 H176 M140 120 H176 M140 140 H176 M74 80 H126 M74 100 H126 M74 120 H126" stroke={u("glass")} strokeWidth="9" />
      <path d="M100 42 V66 M88 54 H112" stroke={c.leaf} strokeWidth="7" />
      <path d="M70 142 H130 L124 134 H76 Z" fill={u("teal")} />
      <rect x="84" y="144" width="32" height="32" fill={u("glass")} />
      <path d="M100 144 V176" stroke="#fff" strokeWidth="2" />
      <m.path d="M10 177 H190" {...thread} />
    </>
  ),
  decide: (
    <>
      <Floor u={u} />
      {person(u, 100, 70, 1.05)}
      <circle cx="154" cy="134" r="28" fill="#fff" stroke="#c3ced3" strokeWidth="1.5" />
      <m.path d="M154 148 C130 132 140 114 154 126 C168 114 178 132 154 148 Z" {...thread} strokeWidth={5} />
    </>
  ),
  network: (
    <>
      <m.path d="M46 100 C80 100 90 40 130 40 M46 100 H130 M46 100 C80 100 90 160 130 160" {...thread} strokeWidth={4} />
      <circle cx="40" cy="100" r="28" fill={u("cloth")} stroke="#c3ced3" strokeWidth="1.5" />
      {person(u, 40, 96, 0.4)}
      <MiniHospital x={132} y={8} u={u} /><MiniHospital x={132} y={72} u={u} /><MiniHospital x={132} y={136} u={u} />
    </>
  ),
  calendar: (
    <>
      <Floor u={u} />
      <rect x="26" y="36" width="148" height="138" rx="12" fill={u("cloth")} stroke="#c3ced3" strokeWidth="1.5" />
      <path d="M26 72 V48 A12 12 0 0 1 38 36 H162 A12 12 0 0 1 174 48 V72 Z" fill={u("teal")} />
      <path d="M64 26 V48 M136 26 V48" stroke={u("steel")} strokeWidth="8" strokeLinecap="round" />
      {Array.from({ length: 15 }, (_, i) => <rect key={i} x={40 + (i % 5) * 26} y={84 + Math.floor(i / 5) * 28} width="18" height="18" rx="4" fill="#dfe7ea" />)}
      <m.path d="M101 103 C118 101 120 129 101 129 C83 129 83 103 105 101" {...thread} strokeWidth={4} />
    </>
  ),
  risk: (
    <>
      <Floor u={u} />
      <path d="M40 28 A10 10 0 0 1 50 18 H122 L158 54 V168 A10 10 0 0 1 148 178 H50 A10 10 0 0 1 40 168 Z" fill={u("cloth")} stroke="#c3ced3" strokeWidth="1.5" />
      <path d="M122 18 V54 H158 Z" fill="#cdd9de" />
      <path d="M56 44 H104 M56 60 H94 M56 140 H142" {...line} stroke="#a9b9c0" />
      <path d="M99 74 L130 126 H68 Z" fill="#c9604f" stroke="#c9604f" strokeWidth="8" strokeLinejoin="round" />
      <path d="M99 91 V108 M99 119 h.1" {...line} stroke="#fff" strokeWidth={6} />
      <m.path d="M56 158 H142" {...thread} strokeWidth={4} />
    </>
  ),
  chat: (
    <>
      <Floor u={u} />
      <path d="M22 28 H126 A14 14 0 0 1 140 42 V88 A14 14 0 0 1 126 102 H66 L40 126 V102 H22 A14 14 0 0 1 8 88 V42 A14 14 0 0 1 22 28 Z" fill={u("teal")} />
      <path d="M30 52 H116 M30 66 H100 M30 80 H80" {...line} stroke="#ffffff" opacity={0.7} />
      <path d="M82 88 H178 A14 14 0 0 1 192 102 V146 A14 14 0 0 1 178 160 H170 V180 L146 160 H82 A14 14 0 0 1 68 146 V102 A14 14 0 0 1 82 88 Z" fill={u("cloth")} stroke="#c3ced3" strokeWidth="1.5" />
      <m.path d="M86 126 H108 L116 108 L128 142 L138 118 L144 126 H174" {...thread} strokeWidth={4} />
    </>
  ),
  question: (
    <>
      <Floor u={u} />
      <circle cx="100" cy="94" r="76" fill={u("teal")} />
      <ellipse cx="80" cy="64" rx="36" ry="28" fill={u("light")} opacity={0.4} />
      <m.path d="M76 74 C76 44 124 44 124 76 C124 98 100 98 100 120" {...thread} stroke="#fff" strokeWidth={11} />
      <circle cx="100" cy="142" r="7" fill={c.thread} />
    </>
  ),
  bag: (
    <>
      <Floor u={u} />
      <path d="M72 62 V44 A14 14 0 0 1 86 30 H114 A14 14 0 0 1 128 44 V62" {...line} stroke="#4c5a66" strokeWidth={10} />
      <rect x="22" y="58" width="156" height="118" rx="20" fill={u("navy")} />
      <path d="M22 96 C70 108 130 108 178 96" stroke="#fff" strokeWidth="2" fill="none" opacity={0.35} />
      <circle cx="100" cy="126" r="26" fill={u("cloth")} />
      <path d="M100 112 V140 M86 126 H114" stroke={c.leaf} strokeWidth="9" />
      <m.path d="M40 166 H160" {...thread} strokeWidth={3} strokeDasharray="none" />
    </>
  ),
  lock: (
    <>
      <Floor u={u} />
      <path d="M64 92 V62 A36 36 0 0 1 136 62 V92" fill="none" stroke={u("steel")} strokeWidth={15} />
      <rect x="38" y="86" width="124" height="92" rx="14" fill={u("teal")} />
      <circle cx="100" cy="124" r="13" fill={c.night} />
      <path d="M100 128 V150" {...line} strokeWidth={9} />
      <m.path d="M52 165 H148" {...thread} strokeWidth={4} />
    </>
  ),
  layers: (
    <>
      <path d="M10 58 C50 40 90 76 130 58 S180 54 190 58 V100 H10 Z" fill={u("skin")} />
      <path d="M10 76 C50 60 90 94 130 76 S180 72 190 76 V130 H10 Z" fill={u("dermis")} />
      <path d="M10 112 C50 98 90 128 130 112 S180 108 190 112 V150 H10 Z" fill="#f7dc8e" />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={18 + i * 15} cy={132 + (i % 3) * 5} r="9" fill={u("fat")} />)}
      <path d="M10 148 C50 138 90 160 130 148 S180 144 190 148 V180 H10 Z" fill={u("muscle")} />
      <path d="M14 164 C60 152 110 176 186 160" {...line} stroke="#f2b3a8" strokeWidth={2} />
      <m.path d="M100 24 V168" {...thread} strokeDasharray="none" />
    </>
  ),
});

export type SpotName = keyof ReturnType<typeof spots>;

/** Gradient definitions plus the drawing, with ids that stay unique on the page. */
function Drawing({ name }: { name: SpotName }) {
  const id = `p${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return <><Shades id={id} />{spots(paint(id))[name]}</>;
}

/** The same drawing placed inside a larger scene, which supplies the on/off state. */
export function SpotGroup({ name, x, y, scale }: { name: SpotName; x: number; y: number; scale: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}><Drawing name={name} /></g>;
}

export function Spot({ name, className }: { name: SpotName; className?: string }) {
  return (
    <m.svg viewBox="0 0 200 200" className={className} aria-hidden initial="off" whileInView="on" viewport={{ once: true, amount: 0.6 }}>
      <Drawing name={name} />
    </m.svg>
  );
}
