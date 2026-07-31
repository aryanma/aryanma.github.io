import Machine from "@/components/Machine";
import { PROJECTS, projectsMarkdown } from "@/content/site";

export default function ProjectsPage() {
  return (
    <>
      <div className="human-only wrap prose pt-9 pb-24">
        <h1 className="text-[24px] font-medium tracking-tight leading-tight">
          Projects
        </h1>

        <ul className="mt-10 space-y-9">
          {PROJECTS.map((project) => (
            <li key={project.name}>
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                {project.name}
              </a>
              <p className="mt-1 text-[var(--muted)]">{project.description}</p>
              {project.paper && (
                <p className="mt-1">
                  <a
                    href={project.paper}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--muted)]"
                  >
                    paper
                  </a>
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>

      <Machine source={projectsMarkdown()} />
    </>
  );
}
