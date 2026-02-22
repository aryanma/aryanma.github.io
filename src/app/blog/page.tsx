import Link from "next/link";

const POSTS = [
  {
    slug: "state-of-ai-agents",
    title: "The State of AI Agents",
    date: "February 2026",
    excerpt:
      "coming soon.",
  },
];

export default function BlogPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight">
        Blog
      </h1>
      <p className="mt-3 text-[var(--muted)] text-lg">
        Unfiltered thoughts on AI.
      </p>

      <hr className="editorial mt-8" />

      <div className="mt-2">
        {POSTS.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="block">
            <article className="blog-card">
              <p className="text-sm text-[var(--muted)]">{post.date}</p>
              <h2 className="font-serif text-2xl font-bold mt-1">
                {post.title}
              </h2>
              <p className="mt-2 text-[var(--muted)] leading-relaxed">
                {post.excerpt}
              </p>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
