import { ArrowUp, Heart } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-3">
          <img
            src={`${import.meta.env.BASE_URL}images/dulan-logo.png`}
            alt="Dulan Dhanush logo"
            className="h-9 w-9 rounded-full object-cover"
          />

          <span className="text-sm font-bold text-text-main">
            Dulan<span className="text-primary">.</span>
          </span>
        </a>

        {/* Copyright */}
        <p className="flex flex-wrap items-center justify-center gap-1 text-center text-xs text-text-muted">
          © {currentYear} Dulan Dhanush. Built with
          <Heart size={13} className="mx-1 fill-primary text-primary" />
          and curiosity.
        </p>

        {/* Social links and back to top */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/DulanDhanush"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-text-muted transition-colors hover:text-primary"
          >
            <FaGithub size={19} />
          </a>

          <a
            href="https://www.linkedin.com/in/dulan-dhanush-b76a44300/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-text-muted transition-colors hover:text-primary"
          >
            <FaLinkedinIn size={19} />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-muted transition-all hover:border-primary hover:text-primary"
          >
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
