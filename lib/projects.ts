import { projects } from "@/content/projects";

export function getFeaturedProjects() {
  return projects
    .filter((project) => project.featured)
    .sort((left, right) => (left.featuredOrder ?? Number.MAX_SAFE_INTEGER) - (right.featuredOrder ?? Number.MAX_SAFE_INTEGER));
}

export function getProjectCategories() {
  return [...new Set(projects.map((project) => project.category))];
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
