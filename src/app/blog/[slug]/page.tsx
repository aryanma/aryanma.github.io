import Link from "next/link";

const POSTS: Record<string, { title: string; date: string; content: string }> = {
  "state-of-ai-agents": {
    title: "The State of AI Agents",
    date: "February 2026",
    content: "coming soon.",
  },
};

export function generateStaticParams() {
  return Object.keys(POSTS).map((slug) => ({ slug }));
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = POSTS[slug];

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h1 className="font-serif text-4xl font-bold">Post not found</h1>
        <Link
          href="/blog"
          className="inline-block mt-6 text-sm underline underline-offset-4 text-[var(--muted)] hover:text-[var(--foreground)]"
        >
          &larr; Back to blog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Link
        href="/blog"
        className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors underline underline-offset-4"
      >
        &larr; Back to blog
      </Link>

      <article className="mt-10">
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight leading-tight">
          {post.title}
        </h1>
        <p className="mt-3 text-sm text-[var(--muted)]">{post.date}</p>

        <hr className="editorial mt-8" />

        <div className="mt-10 space-y-6 text-lg leading-relaxed">
          {post.content.split("\n\n").map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
