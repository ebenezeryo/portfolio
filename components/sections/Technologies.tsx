import { SiPowerbi, SiMicrosoftexcel,SiTableau, SiTypescript } from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";
import { IoLogoPython } from "react-icons/io5";
import { FaNodeJs, FaReact, FaHtml5, FaCss3Alt, FaDatabase, FaTable, FaCode } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import type { IconType } from "react-icons";
import { technologies } from "@/content/technical-skills";

const technologyIcons: Partial<Record<string, IconType>> = {
  "Power BI": SiPowerbi,
  Excel: SiMicrosoftexcel,
  PostgreSQL: BiLogoPostgresql,
  SQL: FaDatabase,
  Tableau: SiTableau,
  Python: IoLogoPython,
  "Node.js": FaNodeJs,
  React: FaReact,
  "Tailwind CSS": RiTailwindCssFill,
  TypeScript: SiTypescript,
  HTML5: FaHtml5,
  CSS3: FaCss3Alt,
  "Google Sheets": FaTable,
  "Google Apps Script": FaCode,
};

function Technologies() {
  return (
    <section id="technologies" className="section-padding bg-surface text-foreground">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Technologies & Tools</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Tools listed in my professional profile across software engineering, analytics, automation, and education technology.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="professional-card p-6 rounded-xl hover-lift group text-center"
            >
              <div className="flex flex-col items-center space-y-3">
                <div className="text-primary">
                  {(() => {
                    const Icon = technologyIcons[tech.name];
                    if (!Icon) {
                      throw new Error(`Missing technology icon for "${tech.name}".`);
                    }
                    return <Icon size={48} />;
                  })()}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                    {tech.name}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">{tech.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Technologies;
