import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Hero } from "@/components/Hero";
import { Photo } from "@/components/Photo";
import { getPost, posts } from "@/lib/posts";
import { getProcedure } from "@/lib/procedures";

// Every slug is prerendered, so these pages do not need a loading shell.
export const instant = false;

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
      <Hero title={post.title} long art={<Photo name={`guides/${post.slug}`} alt="" preload />}>
        <p>{post.excerpt}</p>
        <div className="hero-actions"><a href="#guide" className="btn btn-solid">Start reading</a></div>
      </Hero>
      <div id="guide" className="wrap section">
        <div className="max-w-2xl">
          {post.sections.map((s) => (
            <div key={s.heading} className="mb-12">
              <h2 className="text-3xl sm:text-4xl">{s.heading}</h2>
              <p className="mt-4 text-xl leading-relaxed">{s.body}</p>
            </div>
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
