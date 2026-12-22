import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Spot } from "@/components/art/Spot";
import { Reveal } from "@/components/Reveal";
import { Hero } from "@/components/Hero";
import { getPost, posts } from "@/lib/posts";
import { getProcedure } from "@/lib/procedures";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const related = getProcedure(post.related);
  return (
    <article>
      <Hero title={post.title} long tone="bg-mint text-night" art={<Spot name={post.art} className="mx-auto h-full w-full p-2 lg:p-16" />}>
        <p>{post.excerpt}</p>
        <div className="hero-actions"><a href="#guide" className="btn btn-night">Start reading</a></div>
      </Hero>
      <div id="guide" className="wrap section">
        <div className="max-w-2xl">
          {post.sections.map((s) => (
            <Reveal key={s.heading} className="mb-12">
              <h2 className="text-3xl sm:text-4xl">{s.heading}</h2>
              <p className="mt-4 text-xl leading-relaxed">{s.body}</p>
            </Reveal>
          ))}
          <p className="text-quiet">General information, not advice for your case.</p>
          <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {related && <Link className="link" href={`/procedures/${related.slug}`}>Read about {related.name.toLowerCase()}</Link>}
            <Link className="link" href="/blog">All guides</Link>
          </p>
        </div>
      </div>
    </article>
  );
}
