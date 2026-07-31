import Link from "next/link";

import Machine from "@/components/Machine";
import { blogMarkdown, POSTS } from "@/content/site";

export default function BlogPage() {
  return (
    <>
      <div className="human-only wrap prose pt-9 pb-24">
        <h1 className="text-[24px] font-medium tracking-tight leading-tight">
          Blog
        </h1>

        {POSTS.length === 0 ? (
          <p className="mt-8 text-[var(--muted)]">nothing published yet.</p>
        ) : (
          <ul className="mt-10 space-y-3">
            {POSTS.map((post) => (
              <li key={post.slug} className="flex justify-between gap-4">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                <span className="text-[var(--muted)] shrink-0">{post.date}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Machine source={blogMarkdown()} />
    </>
  );
}
