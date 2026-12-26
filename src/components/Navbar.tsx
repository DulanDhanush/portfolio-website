import { useState } from "react";
import { Menu, X } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/5 bg-background/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <img
            src={`${import.meta.env.BASE_URL}images/dulan-logo.png`}
            alt="Dulan Dhanush personal logo"
            className="h-10 w-10 rounded-full object-cover"
          />

          <span className="text-xl font-bold tracking-tight">
            Dulan<span className="text-primary">.</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm text-text-muted transition-colors hover:text-primary"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Desktop Social Links */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href="https://github.com/DulanDhanush"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-text-muted transition-colors hover:text-white"
          >
            <FaGithub size={19} />
          </a>

          <a
            href="https://linkedin.com/in/dulan-dhanush-b76a44300"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-text-muted transition-colors hover:text-white"
          >
            <FaLinkedinIn size={19} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute left-0 top-full flex w-full flex-col gap-6 border-b border-white/10 bg-surface px-6 py-8 md:hidden">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-sm text-text-muted transition-colors hover:text-primary"
              >
                {item.name}
              </a>
            ))}

            <div className="flex gap-5 border-t border-white/10 pt-5">
              <a
                href="https://github.com/DulanDhanush"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://linkedin.com/in/dulan-dhanush-b76a44300"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn size={20} />
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
