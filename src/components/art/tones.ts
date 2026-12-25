/** Panel colour behind each surgery pair, matched to the image background. */
const tones: Record<string, string> = {
  "breast-augmentation": "bg-[#e4eafc] text-night",
  "breast-reduction": "bg-[#e6ecfc] text-night",
  rhinoplasty: "bg-[#e6ecfc] text-night",
  liposuction: "bg-[#e6ecfc] text-night",
  "lipoma-removal": "bg-[#e2ebfc] text-night",
  "piles-surgery": "bg-[#e4ecf9] text-night",
  "fistula-surgery": "bg-[#e5ebf9] text-night",
};

export const hasArt = (slug: string) => slug in tones;
export const toneOf = (slug: string) => tones[slug] ?? "bg-mint text-night";
