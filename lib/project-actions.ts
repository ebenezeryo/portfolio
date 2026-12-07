import type { Project } from "@/types/portfolio";

export interface ProjectAction {
  label: string;
  href: string;
}

export function getProjectActions(project: Project): ProjectAction[] {
  const actions: ProjectAction[] = [];

  for (const [label, href] of [
    ["LinkedIn Post", project.externalCaseStudyUrl],
    ["Live Demo", project.liveDemoUrl],
    ["GitHub", project.githubUrl],
  ] as const) {
    if (!href) {
      continue;
    }

    let url: URL;
    try {
      url = new URL(href);
    } catch {
      throw new Error(`Project "${project.slug}" has an invalid ${label} URL.`);
    }

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      throw new Error(`Project "${project.slug}" has an unsupported ${label} URL.`);
    }

    actions.push({ label, href });
  }

  return actions;
}
