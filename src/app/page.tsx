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
        <div className="mt-8">
          <Image
            src="/me.jpg"
            alt="Aryan Mahajan"
            width={160}
            height={240}
            className="rounded-sm object-cover float-right ml-6 mb-4"
          />
          <div className="space-y-6 text-lg leading-relaxed">
          <p>
            hi, i&rsquo;m a junior at columbia studying cs and applied math :) currently
            a founding engineer at dedalus labs<a href="#fn1" className="text-xs align-super text-[var(--muted)] hover:text-[var(--foreground)] transition-colors no-underline">[1]</a>, where i spend most of my time building
            the infra for agents and thinking about what agi might look like.
          </p>
          <p>
            i got curious early &mdash; started at 14 building battery management systems
            at deuce drone, an autonomous delivery startup running test pilots with buffalo
            wild wings in boston. through high school i did rl research at georgia tech, built
            search ranking systems at adeptmind (backed by ulta beauty), designed a novel
            interposer architecture for quantum device packaging at monark quantum foundry
            (nsf-funded), and built a sentiment-driven eth trading bot.
          </p>
          <p>
            in college i did crypto quant in south korea, built real-time anomaly detection
            at session ai, and landed at dedalus. this site is just me putting my raw thoughts
            out there &mdash; on products, papers, and whatever else catches my attention.
            when i&rsquo;m not coding i&rsquo;m probably playing tennis, messing around in
            gran turismo or clash royale, scrolling reels, or listening to the weeknd, don
            toliver, the mar&iacute;as, bruno mars, and travis scott. also into fashion
            and working out.
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--muted)]">
            <a href="https://github.com/aryanma" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[var(--foreground)] transition-colors">github</a>
            <a href="https://x.com/itsaryanmahajan" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[var(--foreground)] transition-colors">twitter</a>
            <a href="https://instagram.com/itsaryanmahajan" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[var(--foreground)] transition-colors">instagram</a>
            <a href="https://linkedin.com/in/aryanma" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[var(--foreground)] transition-colors">linkedin</a>
            <a href="https://scholar.google.com/citations?user=t9Q_DMAAAAAJ&hl=en&oi=ao" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[var(--foreground)] transition-colors">google scholar</a>
          </p>
          </div>
        </div>
        <div id="fn1" className="mt-8 pt-4 border-t border-[var(--border)] text-sm text-[var(--muted)]">
          <span className="align-super text-xs">[1]</span>{" "}
          give your agent wings @{" "}
          <a href="https://dedaluslabs.ai" target="_blank" rel="noopener noreferrer" className="underline underline-offset-3 hover:text-[var(--foreground)] transition-colors">
            dedaluslabs.ai
          </a>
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
