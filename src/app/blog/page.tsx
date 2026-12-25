import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/Hero";
import { Photo } from "@/components/Photo";
import { posts } from "@/lib/posts";

export const metadata: Metadata = { title: "Guides", description: "Short guides to help you decide about surgery." };

export default function Blog() {
  return (
    <>
      <PageHead title="Read before you decide"><p>Short guides on choosing, preparing for and recovering from surgery.</p></PageHead>
      <ul>
        {posts.map((post, i) => (
          <li key={post.slug} className={i % 2 ? "bg-porcelain" : ""}>
            <Link href={`/blog/${post.slug}`} className="group wrap grid items-center gap-8 py-12 md:grid-cols-2 lg:gap-16 lg:py-16">
              <div className={`relative aspect-3/2 overflow-hidden ${i % 2 ? "md:order-2" : ""}`}>
                <Photo name={`guides/${post.slug}`} alt="" preload={i === 0} sizes="(min-width: 768px) 40rem, 100vw" className="transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div>
                <h2 className="text-3xl group-hover:text-leaf sm:text-4xl">{post.title}</h2>
                <p className="mt-4 text-xl text-quiet">{post.excerpt}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {post.sections.map((s) => <li key={s.heading} className="rounded-sm border border-line bg-white px-3 py-1 text-base">{s.heading}</li>)}
                </ul>
                <span className="link mt-7 inline-block">Read the guide</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
