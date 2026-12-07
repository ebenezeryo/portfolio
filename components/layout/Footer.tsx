import Link from 'next/link';
import { AiFillGithub, AiFillLinkedin } from 'react-icons/ai';
import { FaArrowUp, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { profile } from "@/content/profile";

const socialIcons = {
  github: AiFillGithub,
  linkedin: AiFillLinkedin,
};

function Footer() {
  return (
    <footer className="print:hidden bg-background text-foreground">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Contact Info */}
          <div className="min-w-0">
            <h3 className="text-xl font-bold mb-4">Get In Touch</h3>
            <div className="space-y-3">
              <div className="flex min-w-0 items-center gap-3 text-muted-foreground">
                <FaEnvelope className="shrink-0 text-primary" aria-hidden="true" />
                <a className="min-w-0 break-all" href={`mailto:${profile.contact.email}`}>
                  {profile.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <FaMapMarkerAlt className="text-primary" aria-hidden="true" />
                <span>{profile.contact.location}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/about" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                About Me
              </Link>
              <Link href="/projects" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Projects
              </Link>
              <Link href="/#skills" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Skills
              </Link>
              <Link href="/experience" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Experience
              </Link>
              <Link href="/credentials" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Credentials
              </Link>
              <Link href="/music" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Music
              </Link>
              <Link href="/resume" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Online CV
              </Link>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Connect With Me</h3>
            <div className="flex space-x-4 mb-4">
              {profile.socialLinks.map((social) => {
                const Icon = socialIcons[social.platform];
                return (
                  <Link
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-12 h-12 bg-surface-raised rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-surface-hover transition-all duration-300 hover-lift"
                  >
                    <Icon size={24} />
                  </Link>
                );
              })}
            </div>
            <p className="text-muted-foreground text-sm">
              Let&apos;s connect about technology, data, education, and digital transformation.
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p className="text-muted-foreground">
              &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>
            <p className="text-muted-foreground text-sm mt-1">
              {profile.headline}
            </p>
          </div>

          <Link
            href="/#top"
            aria-label="Back to top"
            className="btn-primary text-primary-foreground w-12 h-12 rounded-lg flex items-center justify-center hover-lift"
          >
            <FaArrowUp />
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
