import { skillCategories } from "@/content/technical-skills";

const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-background text-foreground">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Technical Competencies</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Technical domains and the tools currently listed in my professional profile.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category) => (
            <article key={category.title} className="professional-card rounded-lg p-6">
              <h3 className="mb-5 text-lg font-semibold">{category.title}</h3>
              {category.skills.length > 0 ? (
                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-border bg-surface px-3 py-2 text-sm text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No specific technologies are listed in this category in the current profile.
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;