import Image from "next/image";

/**
 * Page scenes as photographs. The people are generated, so never caption them as
 * real staff or patients. Each scene fills its parent; the aspect class only
 * applies when the parent gives no height.
 */
type Props = { className?: string };

function Photo({ src, alt, className, aspect = "aspect-square", preload }: Props & { src: string; alt: string; aspect?: string; preload?: boolean }) {
  return (
    <div className={className}>
      <div className={`relative h-full w-full overflow-hidden ${aspect}`}>
        <Image src={`/images/${src}.webp`} alt={alt} fill preload={preload} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
    </div>
  );
}

export function HeroScene({ className }: Props) {
  return <Photo src="home-hero" alt="A doctor talking with a patient in a consultation room" className={className} preload />;
}

/** `play` is accepted for existing callers; a photograph has nothing to play. */
export function HospitalScene({ className }: Props & { play?: boolean }) {
  return <Photo src="hospitals" alt="The entrance of a modern hospital building" className={className} aspect="aspect-[12/5]" />;
}

export function ChoiceScene({ className }: Props) {
  return <Photo src="about" alt="A patient holding a folder, listening to a doctor" className={className ?? "h-full w-full"} />;
}

export function BookScene({ className }: Props) {
  return <Photo src="step-decide" alt="Two people reading papers together at home" className={className ?? "h-full w-full"} />;
}

const steps = [
  ["step-enquiry", "A man filling in a form on his phone"],
  ["step-call", "A care coordinator on a call"],
  ["step-exam", "A doctor examining a patient's arm"],
  ["step-decide", "Two people reading papers together before deciding"],
];

/** The four steps, in reading order. */
export function StepsScene({ className }: Props) {
  return (
    <div className={className ?? "h-full w-full"}>
      <ol className="grid h-full w-full grid-cols-2 grid-rows-2 gap-3">
        {steps.map(([src, alt]) => (
          <li key={src} className="min-h-0"><Photo src={src} alt={alt} className="h-full w-full" /></li>
        ))}
      </ol>
    </div>
  );
}
