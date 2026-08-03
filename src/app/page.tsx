import Link from "next/link";

import Machine from "@/components/Machine";
import { homeMarkdown, LINKS, NAME, POSTS, PREVIOUSLY } from "@/content/site";

export default function Home() {
  return (
    <>
      <div className="human-only wrap prose pt-9 pb-24">
        <h1 className="text-[24px] font-medium tracking-tight leading-tight">
          {NAME}
        </h1>

        <div className="mt-6 space-y-4 text-[var(--muted)]">
          <p>
            hi :) founding engineer at{" "}
            <a href="https://dedaluslabs.ai" target="_blank" rel="noopener noreferrer">
              dedalus labs
            </a>
            , building the infra for agents (curr. the fastest persistent
            virtual machines) and thinking about what agi might look like.
            egleston scholar at columbia, studying math and cs.
          </p>
          <p>
            this site is where i put raw thoughts on products, papers, and
            whatever else catches my attention.
          </p>
          <p>otherwise: tennis, cubing, edm, fashion.</p>
        </div>

        <p className="label mt-14">Previously</p>
        <ul className="mt-4 space-y-2">
          {PREVIOUSLY.map((role) => (
            <li key={role.where} className="flex gap-4">
              {role.year && (
                <span className="text-[var(--muted)] tabular-nums shrink-0">
                  {role.year}
                </span>
              )}
              <span>
                {role.what}{" "}
                <span className="text-[var(--muted)]">
                  ·{" "}
                  {role.href ? (
                    <a href={role.href} target="_blank" rel="noopener noreferrer">
                      {role.where}
                    </a>
                  ) : (
                    role.where
                  )}
                  {role.extra && (
                    <>
                      {" · "}
                      <a
                        href={role.extra.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {role.extra.label}
                      </a>
                    </>
                  )}
                </span>
              </span>
            </li>
          ))}
        </ul>

        {POSTS.length > 0 && (
          <>
            <p className="label mt-14">Writing</p>
            <ul className="mt-4 space-y-2">
              {POSTS.map((post) => (
                <li key={post.slug} className="flex justify-between gap-4">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  <span className="text-[var(--muted)] shrink-0">{post.date}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        <p className="mt-14 flex flex-wrap gap-x-5 gap-y-1 text-[var(--muted)]">
          {LINKS.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
        </p>
      </div>

      <Machine source={homeMarkdown()} />
    </>
  );
}
