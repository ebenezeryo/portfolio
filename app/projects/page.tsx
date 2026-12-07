import type { Metadata } from "next";
import Link from "next/link";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <main>
      <section className="section-padding pt-28 bg-background text-foreground">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
              Portfolio
            </p>
            <h1 className="mb-4 text-4xl font-bold">Projects</h1>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Browse all 24 project records, including original analytics work and owner-confirmed education, financial administration and assessment-automation case studies.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div key={project.id} className="flex flex-col">
                <ProjectCard project={project} />
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`View details for ${project.title}`}
                  className="mt-3 rounded-lg border border-border px-4 py-2 text-center text-sm font-semibold text-primary hover:bg-surface-hover"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
