import type { Metadata } from "next";
import Link from "next/link";
import { education } from "@/content/education";
import { employmentHistory } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skillCategories, technologies } from "@/content/technical-skills";
import PrintCVButton from "@/components/resume/PrintCVButton";

export const metadata: Metadata = {
  title: "Online CV",
  description: `Professional CV and experience summary for ${profile.name}.`,
};

export default function ResumePage() {
  const selectedProjects = projects.filter(
    (project) => project.featured || project.category === "Financial Administration",
  );

  return (
    <main>
      <article className="section-padding pt-28 bg-background text-foreground print:bg-white print:text-black">
        <div className="container mx-auto max-w-5xl px-6">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
            <Link href="/experience" className="text-sm font-semibold text-primary hover:underline">
              &larr; View experience page
            </Link>
            <PrintCVButton />
          </div>

          <header className="border-b border-border pb-8 print:border-gray-300">
            <h1 className="text-4xl font-bold">{profile.name}</h1>
            <p className="mt-3 text-xl font-semibold text-primary">{profile.headline}</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <a href={`mailto:${profile.contact.email}`} className="hover:underline">
                {profile.contact.email}
              </a>
              {profile.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </header>

          <section aria-labelledby="cv-profile" className="cv-section">
            <h2 id="cv-profile" className="cv-heading">Professional profile</h2>
            {profile.biography.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </section>

          <section aria-labelledby="cv-experience" className="cv-section">
            <h2 id="cv-experience" className="cv-heading">Employment experience</h2>
            <div className="mt-5 space-y-6">
              {employmentHistory.map((employment) => (
                <section key={employment.id} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">{employment.title}</h3>
                    <p className="text-sm text-muted-foreground">{employment.period}</p>
                  </div>
                  <p className="mt-1 font-medium text-primary">{employment.company}</p>
                  {employment.description?.map((item) => (
                    <p key={item} className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      - {item}
                    </p>
                  ))}
                  {employment.technologies && (
                    <p className="mt-2 text-sm text-muted-foreground">
                      {employment.technologies.join(", ")}
                    </p>
                  )}
                </section>
              ))}
            </div>
          </section>

          <section aria-labelledby="cv-education" className="cv-section">
            <h2 id="cv-education" className="cv-heading">Education and music credentials</h2>
            {education.map((qualification) => (
              <div key={qualification.id} className="mt-4 break-inside-avoid">
                <h3 className="font-semibold">{qualification.qualification}</h3>
                {qualification.period && (
                  <p className="text-sm text-muted-foreground">{qualification.period}</p>
                )}
              </div>
            ))}
          </section>

          <section aria-labelledby="cv-skills" className="cv-section">
            <h2 id="cv-skills" className="cv-heading">Technical competencies</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {skillCategories.map((category) => (
                <section key={category.title} className="break-inside-avoid">
                  <h3 className="font-semibold">{category.title}</h3>
                  {category.skills.length > 0 ? (
                    <p className="mt-2 text-sm text-muted-foreground">
                      {category.skills.join(", ")}
                    </p>
                  ) : (
                    <p className="mt-2 text-sm text-muted-foreground">No specific tools published.</p>
                  )}
                </section>
              ))}
            </div>
            {technologies.length > 0 && (
              <p className="mt-5 text-sm text-muted-foreground">
                Listed tools: {technologies.map((technology) => technology.name).join(", ")}
              </p>
            )}
          </section>

          <section aria-labelledby="cv-projects" className="cv-section">
            <h2 id="cv-projects" className="cv-heading">Selected projects</h2>
            <div className="mt-5 space-y-4">
              {selectedProjects.map((project) => (
                <section key={project.id} className="break-inside-avoid">
                  <h3 className="font-semibold">{project.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                </section>
              ))}
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
