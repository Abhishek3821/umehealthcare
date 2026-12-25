import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlayArt } from "@/components/art/SurgeryArt";
import { toneOf } from "@/components/art/tones";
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

const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const related = getProcedure(post.related);
  const next = posts[(posts.indexOf(post) + 1) % posts.length];
  return (
    <article>
      <Hero title={post.title} long art={<Photo name={`guides/${post.slug}`} alt="" preload />}>
        <p>{post.excerpt}</p>
        <div className="hero-actions"><a href="#guide" className="btn btn-solid">Start reading</a></div>
      </Hero>
      <div id="guide" className="wrap section grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <aside className="grid content-start gap-6 lg:sticky lg:top-28 lg:self-start">
          <nav aria-label="In this guide">
            <h2 className="mb-3 text-xl">In this guide</h2>
            <ul className="border-t border-night">
              {post.sections.map((s) => <li key={s.heading} className="border-b border-line"><a href={`#${anchor(s.heading)}`} className="block py-3 hover:text-leaf">{s.heading}</a></li>)}
            </ul>
          </nav>
          {related && (
            <Link href={`/procedures/${related.slug}`} className="panel group grid grid-cols-[6rem_1fr] items-center gap-4 p-3 shadow-lift max-lg:hidden">
              <div className={`overflow-hidden ${toneOf(related.slug)}`}><PlayArt slug={related.slug} className="aspect-square" /></div>
              <span><span className="block font-semibold group-hover:text-leaf">{related.name}</span><span className="block text-base leading-snug text-quiet">{related.summary}</span></span>
            </Link>
          )}
        </aside>
        <div>
          {post.sections.map((s) => (
            <section key={s.heading} id={anchor(s.heading)} className="mb-10 border-b border-line pb-10">
              <h2 className="text-3xl sm:text-4xl">{s.heading}</h2>
              <p className="mt-4 text-xl leading-relaxed">{s.body}</p>
            </section>
          ))}
          <p className="text-quiet">General information, not advice for your case.</p>
          <div className="on-dark mt-10 rounded-sm bg-night p-6 text-white sm:p-10">
            <p className="text-2xl leading-tight font-medium tracking-tight sm:text-3xl">Still have a question?</p>
            <p className="mt-3 text-sage">Send one enquiry and ask us to call you.</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href={related ? `/contact?surgery=${related.slug}` : "/contact"} className="btn btn-solid">Patient enquiry</Link>
              {related && <Link className="link" href={`/procedures/${related.slug}`}>Read about {related.name.toLowerCase()}</Link>}
            </p>
          </div>
        </div>
      </div>
      <Link href={`/blog/${next.slug}`} className="on-dark group relative flex min-h-80 items-end overflow-hidden bg-night text-white">
        <Photo name={`guides/${next.slug}`} alt="" sizes="100vw" className="opacity-35 transition-transform duration-700 group-hover:scale-105" />
        <div className="wrap relative py-12">
          <p className="text-thread">Next guide</p>
          <p className="mt-3 max-w-3xl text-3xl leading-tight font-medium tracking-tight sm:text-5xl">{next.title}</p>
        </div>
      </Link>
    </article>
  );
}
