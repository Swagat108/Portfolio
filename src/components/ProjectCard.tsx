import { ExternalLink } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./Icons";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const hasLinks = Boolean(project.liveUrl || project.repoUrl);

  return (
    <article
      style={{ viewTransitionName: `project-card-${project.id}` }}
      className="project-card flex h-full flex-col rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-7"
    >
      <span aria-hidden="true" className="project-card-topbar" />

      {project.label && (
        <span className="mb-3 block font-heading text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-text)]">
          {project.label}
        </span>
      )}

      <h3 className="project-card-title font-heading text-[1.35rem] font-bold leading-snug tracking-[-0.015em] text-[var(--text)]">
        {project.title}
      </h3>

      <p className="mt-3.5 text-[15px] leading-[1.65] text-[var(--muted)]">
        {project.description}
      </p>

      <ul
        className="mt-6 flex flex-wrap gap-2"
        aria-label={`${project.title} technologies`}
      >
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="project-card-tag rounded-full border border-[var(--border)] px-3 py-1 text-[12px] font-medium leading-tight text-[var(--muted)]"
          >
            {tag}
          </li>
        ))}
      </ul>

      {hasLinks && (
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text)] transition-colors hover:text-[var(--accent-text)]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text)] transition-colors hover:text-[var(--accent-text)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
