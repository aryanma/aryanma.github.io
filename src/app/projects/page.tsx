const PROJECTS = [
  {
    name: "Wingman",
    description:
      "scaling capability quotient. built at dedalus labs.",
    tags: ["TUI"],
    link: "https://github.com/dedalus-labs/wingman",
  },
  {
    name: "CoTran",
    description:
      "an llm-based code translator for whole-program translation, fine-tuned using feedback from compiler and symbolic execution. published at a conference.",
    tags: ["ML", "NLP", "Research"],
    link: "https://github.com/aryanma/CoTran",
    paper: "https://arxiv.org/pdf/2306.06755",
  },
];

export default function ProjectsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight">
        Projects
      </h1>
      <p className="mt-3 text-[var(--muted)] text-lg">
        Things I&rsquo;ve built.
      </p>

      <hr className="editorial mt-8" />

      <div className="mt-10 grid gap-6">
        {PROJECTS.map((project) => (
          <a
            key={project.name}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <div className="project-card">
              <h2 className="font-serif text-xl font-bold">{project.name}</h2>
              <p className="mt-2 text-[var(--muted)] leading-relaxed">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 border border-[var(--border)] text-[var(--muted)]"
                  >
                    {tag}
                  </span>
                ))}
                {"paper" in project && project.paper && (
                  <a
                    href={project.paper}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs underline underline-offset-3 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors ml-2"
                  >
                    read the paper &rarr;
                  </a>
                )}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
