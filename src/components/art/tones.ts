/** Panel colour behind each surgery drawing. */
const tones: Record<string, string> = {
  "breast-augmentation": "bg-leaf text-white",
  "breast-reduction": "bg-green text-white",
  rhinoplasty: "bg-coral text-night",
  liposuction: "bg-sage text-night",
  "lipoma-removal": "bg-mint text-night",
  "piles-surgery": "bg-leaf text-white",
  "fistula-surgery": "bg-thread text-night",
};

export const hasArt = (slug: string) => slug in tones;
export const toneOf = (slug: string) => tones[slug] ?? "bg-mint text-night";
