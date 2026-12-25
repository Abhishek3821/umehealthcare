import type { Metadata } from "next";
import { PageHead } from "@/components/Hero";
import { PostList } from "@/components/Sections";

export const metadata: Metadata = { title: "Guides", description: "Short guides to help you decide about surgery." };

export default function Blog() {
  return (
    <>
      <PageHead title="Read before you decide"><p>Short guides on choosing, preparing for and recovering from surgery.</p></PageHead>
      <div className="wrap section"><PostList heading="h2" /></div>
    </>
  );
}
