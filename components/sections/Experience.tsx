import { FaCalendarAlt } from 'react-icons/fa';
import { employmentHistory } from "@/content/experience";

const Experience = () => {
  return (
    <section id="experience" className="section-padding bg-surface text-foreground">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Professional Experience</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Current and previous professional appointments.
          </p>
          <p className="text-muted-foreground text-sm mt-4">
            Jimeto Group of Companies and Blooming Greens High School are concurrent appointments.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block"></div>

          <div className="space-y-12">
            {employmentHistory.map((exp) => (
              <div key={exp.id} className="relative">
                {/* Timeline dot */}
                <div className="absolute left-6 w-4 h-4 bg-primary rounded-full hidden md:block"></div>

                <div className="md:ml-20">
                  <div className="professional-card p-8 rounded-lg hover-lift">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-1">{exp.title}</h3>
                        <h4 className="text-lg text-primary mb-2">{exp.company}</h4>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <FaCalendarAlt />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    {exp.description?.length ? (
                      <ul className="space-y-2 mb-6">
                        {exp.description.map((item, itemIndex) => (
                          <li key={itemIndex} className="text-muted-foreground flex items-start gap-2">
                            <span className="text-primary mt-2">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {exp.technologies?.length ? (
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-primary rounded-full text-sm text-primary-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;