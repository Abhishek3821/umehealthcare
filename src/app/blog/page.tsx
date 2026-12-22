import type { Metadata } from "next";
import { BookScene } from "@/components/art/Scenes";
import { Hero } from "@/components/Hero";
import { PostList } from "@/components/Sections";

export const metadata: Metadata = { title: "Guides", description: "Short guides to help you decide about surgery." };

export default function Blog() {
  return (
    <>
      <Hero title="Read before you decide" tone="bg-coral text-night" art={<BookScene />}>
        <p>Short guides on choosing, preparing for and recovering from surgery.</p>
        <div className="hero-actions"><a href="#all" className="btn btn-night">See the guides</a></div>
      </Hero>
      <div id="all" className="wrap section"><PostList heading="h2" /></div>
    </>
  );
}
