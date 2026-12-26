import { motion } from "motion/react";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32 lg:px-12"
    >
      {/* Background Effects */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#94A3B8 1px, transparent 1px), linear-gradient(90deg, #94A3B8 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Left: Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Introduction Label */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />

            <span className="text-xs font-medium tracking-wide text-blue-300">
              SOFTWARE ENGINEERING STUDENT
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            Hello, I'm
            <span className="mt-2 block text-primary">Dulan Dhanush.</span>
          </h1>

          {/* Professional Direction */}
          <h2 className="mt-7 text-xl font-semibold leading-relaxed text-white sm:text-2xl">
            Exploring technology.
            <span className="block text-text-muted">
              Building ideas into reality.
            </span>
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-8 text-text-muted">
            I'm passionate about software engineering, problem-solving, and
            exploring how emerging technologies can create meaningful solutions.
            Currently, I'm particularly interested in AI-powered applications,
            AI-assisted development, and intelligent software. I believe in
            learning through experimentation and building.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-blue-600"
            >
              Explore My Work
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-lg border border-border px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:border-primary hover:text-primary"
            >
              Get In Touch
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex items-center gap-6">
            <span className="text-sm text-text-muted">Find me on</span>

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
        {/* Right: Personal Brand Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto flex w-full max-w-lg items-center justify-center"
        >
          {/* Blue Glow */}
          <div className="absolute h-64 w-64 rounded-full bg-primary/20 blur-[100px] sm:h-80 sm:w-80" />

          {/* Logo Container */}
          <div className="relative w-full max-w-[320px] overflow-hidden rounded-full border border-primary/30 shadow-2xl shadow-primary/20 sm:max-w-[380px]">
            <img
              src={`${import.meta.env.BASE_URL}images/dulan-logo.png`}
              alt="Dulan Dhanush personal brand logo"
              className="block h-auto w-full object-contain"
            />
          </div>

          {/* Floating Label */}
          <div className="absolute -bottom-5 right-0 rounded-xl border border-border bg-surface px-5 py-3 shadow-xl sm:right-2">
            <p className="text-xs text-text-muted">Personal Portfolio</p>

            <p className="mt-1 text-sm font-semibold text-white">
              Dulan Dhanush
            </p>
          </div>
        </motion.div>{" "}
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 animate-bounce text-text-muted transition-colors hover:text-primary md:block"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
