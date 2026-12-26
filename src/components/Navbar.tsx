import { useEffect, useState } from "react";

import {
  Menu,
  X,
  Home,
  UserRound,
  Sparkles,
  FolderGit2,
  BriefcaseBusiness,
  FileText,
  Mail,
} from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "#home", icon: Home },
  { name: "About", href: "#about", icon: UserRound },
  { name: "Skills", href: "#skills", icon: Sparkles },
  { name: "Projects", href: "#projects", icon: FolderGit2 },
  { name: "Experience", href: "#experience", icon: BriefcaseBusiness },
  { name: "Resume", href: "#resume", icon: FileText },
  { name: "Contact", href: "#contact", icon: Mail },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  // Detect the currently visible section.
  useEffect(() => {
    const sections = navLinks
      .filter((link) => link.name !== "Resume")
      .map((link) => document.querySelector(link.href))
      .filter((section): section is Element => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Close menu when pressing Escape.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Prevent background scrolling while the menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="fixed left-0 top-0 z-50 w-full border-b border-border/60 bg-background/90 backdrop-blur-xl">
        <nav
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-10 lg:h-20 lg:px-16"
          aria-label="Main navigation"
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-3"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/dulan-logo.png`}
              alt="Dulan Dhanush logo"
              className="h-10 w-10 rounded-full border border-primary/40 object-cover"
            />

            <span className="text-lg font-bold tracking-tight text-white">
              Dulan<span className="text-primary">.</span>
            </span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative py-2 text-sm font-medium transition-colors duration-200 ${
                  activeSection === link.href.slice(1)
                    ? "text-primary-light"
                    : "text-text-muted hover:text-white"
                }`}
              >
                {link.name}

                {activeSection === link.href.slice(1) && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-primary" />
                )}
              </a>
            ))}
          </div>

          {/* Desktop social links */}
          <div className="hidden items-center gap-4 lg:flex">
            <a
              href="https://github.com/DulanDhanush"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-text-muted transition hover:text-primary-light"
            >
              <FaGithub size={19} />
            </a>

            <a
              href="https://linkedin.com/in/dulan-dhanush-b76a44300"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-text-muted transition hover:text-primary-light"
            >
              <FaLinkedinIn size={19} />
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:border-primary/50 hover:bg-primary/10 lg:hidden"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </nav>

        {/* Mobile dropdown menu */}
        <div
          id="mobile-navigation"
          className={`absolute left-0 top-full w-full border-b border-white/10 bg-[#0B1120]/95 shadow-2xl backdrop-blur-2xl transition-all duration-300 lg:hidden ${
            menuOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-3 opacity-0 pointer-events-none"
          }`}
        >
          <div className="mx-auto max-w-7xl px-5 py-5 sm:px-10">
            <div className="grid grid-cols-1 gap-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.href.slice(1);

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center gap-4 rounded-xl px-4 py-3.5 text-sm font-medium transition ${
                      isActive
                        ? "bg-primary/10 text-primary-light"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon size={19} />
                    <span>{link.name}</span>

                    {isActive && (
                      <span className="ml-auto h-2 w-2 rounded-full bg-primary" />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Mobile social links */}
            <div className="mt-5 flex items-center gap-5 border-t border-white/10 px-4 pt-5">
              <a
                href="https://github.com/DulanDhanush"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
              >
                <FaGithub size={19} />
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/dulan-dhanush-b76a44300"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
              >
                <FaLinkedinIn size={19} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Overlay behind the mobile menu */}
      {menuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenu}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}
    </>
  );
}

export default Navbar;
