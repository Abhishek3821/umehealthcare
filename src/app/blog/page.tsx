import type { Metadata } from "next";
import { Spot } from "@/components/art/Spot";
import { PageHead, PostList } from "@/components/Sections";

export const metadata: Metadata = { title: "Guides", description: "Short guides to help you decide about surgery." };

export default function Blog() {
  return (
    <>
      <PageHead title="Read before you decide" art={<Spot name="question" className="w-full" />}>Short guides on choosing, preparing for and recovering from surgery.</PageHead>
      <div className="wrap section"><PostList heading="h2" /></div>
    </>
  );
}
