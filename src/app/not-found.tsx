import Link from "next/link";
import { Spot } from "@/components/art/Spot";
import { Hero } from "@/components/Hero";

export default function NotFound() {
  return (
    <Hero title="We couldn't find that page" long tone="bg-mint text-night" art={<Spot name="question" className="h-full w-full p-2 lg:p-20" />}>
      <p>The link may be old or mistyped.</p>
      <div className="hero-actions"><Link href="/procedures" className="btn btn-night">See surgeries</Link></div>
    </Hero>
  );
}
