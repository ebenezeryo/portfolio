import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/projects/Projects";
import Skills from "@/components/sections/Skills";
import Technologies from "@/components/sections/Technologies";
import { projects } from "@/content/projects";
import { getProjectCategories } from "@/lib/projects";

export default function Home() {
  const projectCategories = getProjectCategories();

  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects
        projects={projects}
        categories={projectCategories}
      />
      <Technologies />
      <Contact />
    </main>
  );
}
