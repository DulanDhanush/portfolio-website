import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24 lg:px-12"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-5 flex items-center gap-3 text-sm font-medium tracking-wide text-primary">
            <span className="h-px w-8 bg-primary" />
            HELLO, WELCOME TO MY PORTFOLIO
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Hello, I'm
            <span className="block text-primary">Dulan Dhanush.</span>
          </h1>

          <h2 className="mt-6 text-xl font-medium text-white sm:text-2xl">
            Junior Software Engineer
            <span className="text-text-muted">
              {" "}
              | Backend & Full-Stack Development
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-text-muted">
            I'm a Software Engineering student passionate about building
            practical software solutions and continuously expanding my technical
            knowledge. I'm particularly interested in backend development,
            artificial intelligence, and emerging technologies.
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-blue-600"
            >
              Explore My Work
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-border px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-primary hover:text-primary"
            >
              Get In Touch
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex items-center gap-6">
            <span className="text-sm text-text-muted">Connect with me</span>

            <a
              href="https://github.com/DulanDhanush"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-text-muted transition-colors hover:text-white"
            >
              <FaGithub size={21} />
            </a>

            <a
              href="https://linkedin.com/in/dulan-dhanush-b76a44300"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-text-muted transition-colors hover:text-white"
            >
              <FaLinkedinIn size={21} />
            </a>
          </div>
        </motion.div>

        {/* Profile Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto flex w-full max-w-md items-center justify-center"
        >
          <div className="absolute h-72 w-72 rounded-full border border-primary/20 sm:h-96 sm:w-96" />

          <div className="absolute h-64 w-64 rounded-full border border-primary/10 sm:h-80 sm:w-80" />

          <div className="flex h-56 w-56 items-center justify-center rounded-full border border-primary/30 bg-surface shadow-2xl shadow-primary/10 sm:h-72 sm:w-72">
            <span className="text-7xl font-bold tracking-tighter text-white sm:text-8xl">
              DD<span className="text-primary">.</span>
            </span>
          </div>

          <div className="absolute -right-2 top-10 rounded-xl border border-border bg-surface px-4 py-3 shadow-xl sm:right-0">
            <p className="text-xs text-text-muted">Currently exploring</p>
            <p className="mt-1 text-sm font-semibold text-white">
              AI & Emerging Tech
            </p>
          </div>

          <div className="absolute -bottom-2 left-0 rounded-xl border border-border bg-surface px-4 py-3 shadow-xl">
            <p className="text-xs text-text-muted">Driven by</p>
            <p className="mt-1 text-sm font-semibold text-white">
              Continuous Learning
            </p>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce text-text-muted transition-colors hover:text-primary md:block"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
