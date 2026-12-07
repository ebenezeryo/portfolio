"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from 'react';
import { AiFillGithub, AiFillLinkedin, AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';
import { profile } from "@/content/profile";
import ThemeToggle from "@/components/layout/ThemeToggle";

const socialIcons = {
  github: AiFillGithub,
  linkedin: AiFillLinkedin,
};

function Header() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: "/about", label: "About" },
    { href: "/experience", label: "Experience" },
    { href: "/projects", label: "Projects" },
    { href: "/credentials", label: "Credentials" },
    { href: "/music", label: "Music" },
    { href: "/resume", label: "CV" },
  ];

  return (
    <header
      className={`print:hidden fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background border-b border-border'
          : 'bg-background'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            aria-label={profile.name}
            className="flex items-center text-foreground"
            onClick={() => setIsNavOpen(false)}
          >
            <span className="text-xl font-bold sm:hidden">EO</span>
            <span className="hidden text-lg font-bold sm:inline">{profile.name}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  item.href === pathname ||
                  (item.href === "/projects" && pathname.startsWith("/projects"))
                    ? "page"
                    : undefined
                }
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Social Links & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex space-x-3">
              {profile.socialLinks.map((social) => {
                const Icon = socialIcons[social.platform];
                return (
                  <Link
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-300 hover-lift"
                  >
                    <Icon size={20} />
                  </Link>
                );
              })}
            </div>
            <Link href="/contact" className="btn-primary text-primary-foreground font-semibold py-2 px-4 rounded-lg text-sm ml-4">
              Contact Me
            </Link>
          </div>

          <ThemeToggle />

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={isNavOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isNavOpen}
            aria-controls="mobile-navigation"
            className="lg:hidden text-foreground p-2 hover:bg-surface-hover rounded-lg transition-colors duration-300"
            onClick={toggleNav}
          >
            {isNavOpen ? <AiOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!isNavOpen} className="lg:hidden mt-4 pb-4 border-t border-border">
            <div className="flex flex-col space-y-4 mt-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={
                    item.href === pathname ||
                    (item.href === "/projects" && pathname.startsWith("/projects"))
                      ? "page"
                      : undefined
                  }
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300 py-2"
                  onClick={() => setIsNavOpen(false)}
                >
                  {item.label}
                </Link>
              ))}

              <div className="flex space-x-4 pt-4 border-t border-border">
                {profile.socialLinks.map((social) => {
                  const Icon = socialIcons[social.platform];
                  return (
                    <Link
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-300"
                    >
                      <Icon size={24} />
                    </Link>
                  );
                })}
              </div>

              <Link
                href="/contact"
                className="btn-primary text-primary-foreground font-semibold py-3 px-6 rounded-lg mt-4 w-full text-center"
                onClick={() => setIsNavOpen(false)}
              >
                Contact Me
              </Link>
            </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
