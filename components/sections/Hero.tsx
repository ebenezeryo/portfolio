import { FaArrowDown, FaLinkedin, FaGithub } from 'react-icons/fa';
import { profile } from "@/content/profile";

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
};

function Hero() {
  return (
    <section className="min-h-screen bg-background flex items-center justify-center pt-20 md:pt-0">
      <div className="container mx-auto px-6 text-center text-foreground">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight tracking-tight">
            {profile.name}
          </h1>
          <h2 className="text-2xl md:text-3xl font-light mb-8 text-muted-foreground">
            {profile.headline}
          </h2>
          <p className="text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed text-muted-foreground">
            {profile.heroSummary}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="#projects"
              className="btn-primary text-primary-foreground font-semibold py-4 px-8 rounded-lg hover-lift flex items-center gap-2"
            >
              View My Work
              <FaArrowDown aria-hidden="true" />
            </a>
            <a
              href="#about"
              className="border-2 border-border text-foreground font-semibold py-4 px-8 rounded-lg hover:bg-surface-hover transition-all duration-300"
            >
              About Me
            </a>
          </div>

          <div className="flex justify-center space-x-6">
            {profile.socialLinks.map((social) => {
              const Icon = socialIcons[social.platform];
              return (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 hover-lift"
                >
                  <Icon size={28} />
                </a>
              );
            })}
          </div>
      </div>
    </section>
  );
}

export default Hero;
