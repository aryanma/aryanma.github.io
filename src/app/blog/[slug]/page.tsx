import Link from "next/link";

import Machine from "@/components/Machine";
import { POSTS, postMarkdown } from "@/content/site";

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="wrap prose pt-9 pb-24">
        <h1 className="text-[24px] font-medium tracking-tight">Post not found</h1>
        <p className="mt-4">
          <Link href="/blog">← blog</Link>
        </p>
      </div>
    );
  }

  return (
    <>
      <article className="human-only wrap prose pt-9 pb-24">
        <h1 className="text-[24px] font-medium tracking-tight leading-tight">
          {post.title}
        </h1>
        <p className="mt-2 text-[var(--muted)] text-[14px]">{post.date}</p>

        <div className="mt-10 space-y-5">
          {post.content.split("\n\n").map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <p className="mt-16">
          <Link href="/blog" className="text-[var(--muted)]">
            ← blog
          </Link>
        </p>
      </article>

      <Machine source={postMarkdown(post)} />
    </>
  );
}
