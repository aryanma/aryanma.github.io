import Link from "next/link";
import Image from "next/image";

const FEATURED_WRITING = [
  { title: "The State of AI Agents", slug: "state-of-ai-agents" },
];

export default function Home() {
  return (
    <div className="max-w-3xl mx-auto px-6">
      {/* Hero */}
      <section className="py-20 text-center">
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight leading-tight">
          Aryan Mahajan
        </h1>
        <p className="mt-5 text-xl md:text-2xl text-[var(--muted)] italic" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>
          &ldquo;Do you know what my favorite part of the game is? The opportunity to play.&rdquo;
          <br />
          <span className="text-base">&mdash; Mike Singletary</span>
        </p>
      </section>

      {/* Featured writing links */}
      <div className="article-links">
        {FEATURED_WRITING.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        ))}
      </div>

      <hr className="editorial" />

      {/* Intro */}
      <section className="py-16">
        <h2 className="font-serif text-3xl md:text-4xl font-bold leading-snug">
          About
        </h2>
        <div className="mt-8 flex flex-col sm:flex-row gap-8 items-start">
          <div className="space-y-6 text-lg leading-relaxed flex-1">
          <p>
            hi, i&rsquo;m a junior at columbia studying cs and applied math :) currently
            a founding engineer at dedalus labs, where i spend most of my time building
            the infra for agents and thinking about what agi might look like.
          </p>
          <p>
            this site is just me putting my raw thoughts out there &mdash; on products,
            papers, and whatever else catches my attention.
          </p>
          <p>
            when i&rsquo;m not coding i&rsquo;m probably playing tennis, messing around in
            gran turismo or clash royale, scrolling reels, or listening to
            the weeknd, don toliver, the mar&iacute;as, bruno mars, and travis scott.
            also into fashion and working out.
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--muted)]">
            <a href="https://github.com/aryanma" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[var(--foreground)] transition-colors">github</a>
            <a href="https://x.com/itsaryanmahajan" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[var(--foreground)] transition-colors">twitter</a>
            <a href="https://instagram.com/itsaryanmahajan" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[var(--foreground)] transition-colors">instagram</a>
            <a href="https://linkedin.com/in/aryanma" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[var(--foreground)] transition-colors">linkedin</a>
          </p>
          </div>
          <Image
            src="/me.jpg"
            alt="Aryan Mahajan"
            width={200}
            height={300}
            className="rounded-sm object-cover flex-shrink-0"
          />
        </div>
      </section>

      <hr className="editorial" />

      {/* Quick links */}
      <section className="py-16 flex flex-col sm:flex-row gap-8 sm:gap-16">
        <div className="flex-1">
          <h3 className="font-serif text-2xl font-bold">Projects</h3>
          <p className="mt-3 text-[var(--muted)] leading-relaxed">
            Things I&rsquo;ve built &mdash; open source tools, experiments, and
            interesting work.
          </p>
          <Link
            href="/projects"
            className="inline-block mt-4 text-sm underline underline-offset-4 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            View all projects &rarr;
          </Link>
        </div>
        <div className="flex-1">
          <h3 className="font-serif text-2xl font-bold">Blog</h3>
          <p className="mt-3 text-[var(--muted)] leading-relaxed">
            Unfiltered thoughts on emerging AI companies, products, papers,
            and the broader landscape.
          </p>
          <Link
            href="/blog"
            className="inline-block mt-4 text-sm underline underline-offset-4 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Read the blog &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
