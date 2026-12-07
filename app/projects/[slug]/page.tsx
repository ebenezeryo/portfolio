import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { getProjectActions } from "@/lib/project-actions";
import { getProjectBySlug } from "@/lib/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  return {
    title: project ? project.title : "Project",
    description: project?.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const thumbnail = project.media[0];
  const actions = getProjectActions(project);
  const projectEvidence = [
    { title: "Repository findings", items: project.repositoryFindings },
    { title: "Owner-confirmed capabilities", items: project.ownerConfirmedCapabilities },
    { title: "Owner-confirmed intended scope", items: project.ownerConfirmedFutureScope },
  ].filter((section) => section.items && section.items.length > 0);

  return (
    <main>
      <article className="section-padding pt-28 bg-background text-foreground">
        <div className="container mx-auto max-w-5xl px-6">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "CreativeWork",
                name: project.title,
                description: project.summary,
                url: `https://ebenezeroluwafemiportfolio.vercel.app/projects/${project.slug}`,
                creator: {
                  "@type": "Person",
                  name: "Ebenezer Oluwafemi",
                },
              }),
            }}
          />
          <Link
            href="/projects"
            className="mb-8 inline-flex text-sm font-semibold text-primary hover:underline"
          >
            &larr; All projects
          </Link>

          {thumbnail && (
            <div className="relative mb-8 h-64 overflow-hidden rounded-xl sm:h-96">
              <Image
                src={thumbnail.src}
                alt={thumbnail.alt}
                fill
                sizes="(max-width: 768px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          )}

          <div className="mb-4 flex flex-wrap items-center gap-3">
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
            {project.featured && (
              <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                Featured
              </span>
            )}
          </div>

          <h1 className="mb-6 text-4xl font-bold">{project.title}</h1>
          <p className="mb-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {project.detailedDescription ?? project.summary}
          </p>

          {project.technologies && (
            <section className="mb-8" aria-labelledby="project-technologies">
              <h2 id="project-technologies" className="mb-3 text-xl font-semibold">
                Technologies
              </h2>
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.solution && (
            <section className="mb-8" aria-labelledby="project-solution">
              <h2 id="project-solution" className="mb-3 text-xl font-semibold">
                Approach
              </h2>
              <p className="max-w-3xl leading-relaxed text-muted-foreground">{project.solution}</p>
            </section>
          )}

          {project.contribution && (
            <section className="mb-8" aria-labelledby="project-contribution">
              <h2 id="project-contribution" className="mb-3 text-xl font-semibold">
                Contribution
              </h2>
              <p className="max-w-3xl leading-relaxed text-muted-foreground">
                {project.contribution}
              </p>
            </section>
          )}

          {project.architecture && (
            <section className="mb-8" aria-labelledby="project-architecture">
              <h2 id="project-architecture" className="mb-3 text-xl font-semibold">
                Architecture and workflow
              </h2>
              <p className="max-w-3xl leading-relaxed text-muted-foreground">
                {project.architecture}
              </p>
            </section>
          )}

          {projectEvidence.map(({ title, items }) => (
            <section key={title} className="mb-8" aria-label={title}>
              <h2 className="mb-3 text-xl font-semibold">{title}</h2>
              <ul className="max-w-3xl list-disc space-y-2 pl-5 text-muted-foreground">
                {items?.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}

          {project.implementationNote && (
            <p className="mb-8 max-w-3xl border-l-2 border-border pl-4 text-sm leading-relaxed text-muted-foreground">
              {project.implementationNote}
            </p>
          )}

          {actions.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {actions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary rounded-lg px-5 py-3 text-sm font-semibold"
                >
                  {action.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </article>
    </main>
  );
}
