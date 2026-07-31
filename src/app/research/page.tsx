import { Fragment } from "react";

import Machine from "@/components/Machine";
import { ME, RESEARCH, researchMarkdown } from "@/content/site";

export default function ResearchPage() {
  return (
    <>
      <div className="human-only wrap prose pt-9 pb-24">
        <h1 className="text-[24px] font-medium tracking-tight leading-tight">
          Research
        </h1>

        <ul className="mt-10 space-y-10">
          {RESEARCH.map((paper) => (
            <li key={paper.title}>
              <p className="font-medium leading-snug">{paper.title}</p>

              <p className="mt-2 text-[var(--muted)]">
                {paper.authors.map((author, i) => (
                  <Fragment key={author}>
                    {i > 0 && ", "}
                    {author === ME ? (
                      <span className="font-medium text-[var(--foreground)]">
                        {author}
                      </span>
                    ) : (
                      author
                    )}
                  </Fragment>
                ))}
              </p>

              <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-[var(--muted)]">
                <span>{paper.venue}</span>
                {paper.links.map((link) => (
                  <Fragment key={link.label}>
                    <span aria-hidden="true">·</span>
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}
                    </a>
                  </Fragment>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <Machine source={researchMarkdown()} />
    </>
  );
}
