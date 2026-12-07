import Image from "next/image";
import { getProjectActions } from "@/lib/project-actions";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const actions = getProjectActions(project);
  const thumbnail = project.media[0];

  return (
    <article className="professional-card flex h-full flex-col rounded-xl p-6">
      {thumbnail && (
        <div className="relative mb-4 h-48 overflow-hidden rounded-lg">
          <Image
            src={thumbnail.src}
            alt={thumbnail.alt}
            width={400}
            height={250}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div className="mb-3 flex flex-wrap gap-2">
        <span className="rounded-full bg-primary px-3 py-1 text-xs text-primary-foreground">
          {project.category}
        </span>
        {project.projectType && (
          <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            {project.projectType.replaceAll("-", " ")}
          </span>
        )}
        {project.status && (
          <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            {project.status.replaceAll("-", " ")}
          </span>
        )}
      </div>

      <h3 className="mb-3 min-h-12 text-lg font-bold text-foreground sm:text-xl">
        {project.title}
      </h3>

      <p className="mb-6 min-h-[4.5rem] text-sm leading-relaxed text-muted-foreground line-clamp-3">
        {project.summary}
      </p>

      {actions.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-3">
        {actions.map((action) => (
          <a
            key={action.label}
            href={action.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex-1 rounded-lg px-4 py-2 text-center text-sm font-semibold"
          >
            {action.label}
          </a>
        ))}
        </div>
      )}
    </article>
  );
}
