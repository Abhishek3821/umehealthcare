import { c } from "./colors";

/** Soft-light gradients shared by every drawing. `id` keeps them unique on a page. */
const linear: Record<string, { stops: string[]; to: [number, number] }> = {
  skin: { stops: ["#f3cdb0", "#e0a783", "#c4855f"], to: [1, 0.25] },
  skinDark: { stops: ["#bd8560", "#9b6644", "#76492f"], to: [1, 0.25] },
  /** Darker at both sides, lighter in the middle: reads as a rounded body. */
  round: { stops: ["#bf8260", "#e8b693", "#f0c3a1", "#e3ae8a", "#b87b59"], to: [1, 0] },
  hair: { stops: ["#4a342c", "#241815", "#140d0c"], to: [0.7, 1] },
  cloth: { stops: ["#ffffff", "#eef2f3", "#d5dee1"], to: [1, 0.6] },
  teal: { stops: ["#4a9c93", "#2a756d", "#17544f"], to: [0.8, 1] },
  navy: { stops: ["#4b6076", "#2d3f52", "#1c2a39"], to: [0.8, 1] },
  steel: { stops: ["#f7fafb", "#b7c4ca", "#7d8d95"], to: [0, 1] },
  glass: { stops: ["#e3f2f7", "#a9cddb", "#6f9fb3"], to: [0.5, 1] },
  wall: { stops: ["#ffffff", "#e9eef0", "#d3dce0"], to: [1, 0] },
  dermis: { stops: ["#e9a598", "#d9877c"], to: [0, 1] },
  muscle: { stops: ["#c45f5a", "#8f3a3d"], to: [0, 1] },
  lumen: { stops: ["#8d3f4a", "#4f1f2b"], to: [0, 1] },
};

const radial: Record<string, string[]> = {
  fat: ["#fdeeb4", "#f2cc6b", "#d9a441"],
  vein: ["#b66a93", "#8a3a68", "#5c1f48"],
  blush: ["#d9705f66", "#d9705f00"],
  light: ["#ffffff99", "#ffffff00"],
  shadow: [`${c.night}40`, `${c.night}00`],
};

export function Shades({ id }: { id: string }) {
  return (
    <defs>
      {Object.entries(linear).map(([name, { stops, to }]) => (
        <linearGradient key={name} id={`${id}${name}`} x1="0" y1="0" x2={to[0]} y2={to[1]}>
          {stops.map((s, i) => <stop key={i} offset={i / (stops.length - 1)} stopColor={s} />)}
        </linearGradient>
      ))}
      {Object.entries(radial).map(([name, stops]) => (
        <radialGradient key={name} id={`${id}${name}`} cx="0.45" cy="0.4" r="0.6">
          {stops.map((s, i) => <stop key={i} offset={i / (stops.length - 1)} stopColor={s} />)}
        </radialGradient>
      ))}
    </defs>
  );
}

/** `u("skin")` gives the fill for that gradient inside the svg that owns `id`. */
export const paint = (id: string) => (name: keyof typeof linear | keyof typeof radial) => `url(#${id}${name})`;
