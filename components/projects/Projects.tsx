"use client";

import { useState } from "react";
import ProjectCard from "@/components/projects/ProjectCard";
import type { Project } from "@/types/portfolio";

interface ProjectsProps {
  projects: Project[];
  categories: string[];
}

export default function Projects({ projects, categories }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const visibleProjects =
    selectedCategory === null
      ? projects
          .filter((project) => project.featured)
          .sort(
            (left, right) =>
              (left.featuredOrder ?? Number.MAX_SAFE_INTEGER) -
              (right.featuredOrder ?? Number.MAX_SAFE_INTEGER),
          )
      : projects.filter((project) => project.category === selectedCategory);

  const filters = [
    { value: null, label: "Featured" },
    ...categories.map((category) => ({ value: category, label: category })),
  ];

  return (
    <section id="projects" className="section-padding bg-background text-foreground">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore selected education technology, financial administration, assessment automation,
            and data-analysis work.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="flex flex-wrap gap-4 p-2 bg-surface-raised rounded-lg">
            {filters.map((filter) => (
              <button
                key={filter.label}
                type="button"
                onClick={() => setSelectedCategory(filter.value)}
                aria-pressed={selectedCategory === filter.value}
                className={`rounded-lg px-4 py-2 text-sm transition-colors duration-200 ${
                  selectedCategory === filter.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-surface-hover"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
