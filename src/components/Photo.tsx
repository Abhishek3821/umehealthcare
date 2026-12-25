import Image from "next/image";

/** A photograph that fills its parent. The parent sets the shape and must be positioned. */
export function Photo({ name, alt, sizes = "(min-width: 1024px) 55vw, 100vw", preload, className = "" }: { name: string; alt: string; sizes?: string; preload?: boolean; className?: string }) {
  return <Image src={`/images/${name}.webp`} alt={alt} fill sizes={sizes} preload={preload} className={`object-cover ${className}`} />;
}
