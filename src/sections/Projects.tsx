import { motion } from "motion/react";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";

import { FaGithub } from "react-icons/fa";

import { projects } from "../data/projects";

function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-background px-6 py-28 sm:py-32"
    >
      <div className="absolute left-0 top-1/4 h-72 w-72 rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            <Code2 size={17} />
            My Work
          </span>

          <h2 className="text-4xl font-bold tracking-tight text-text-main sm:text-5xl">
            Projects & <span className="text-primary">Experiments.</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-text-muted sm:text-lg">
            A collection of projects and experiments from my software
            engineering journey. Each one represents an opportunity to learn,
            build, and explore new ideas.
          </p>
        </motion.div>

        {/* Project cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{ y: -6 }}
              className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-primary/50"
            >
              {/* Card header */}
              <div className="mb-7 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                  <Code2 size={23} />
                </div>

                <span className="rounded-full border border-border px-3 py-1 text-xs text-text-muted">
                  {project.status}
                </span>
              </div>

              {/* Project details */}
              <div className="flex-1">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  {project.category}
                </p>

                <h3 className="mb-3 text-xl font-bold text-text-main transition-colors group-hover:text-primary">
                  {project.title}
                </h3>

                <p className="text-sm leading-7 text-text-muted">
                  {project.description}
                </p>
              </div>

              {/* Technologies */}
              <div className="my-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md bg-background px-3 py-1.5 text-xs text-slate-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* Repository link */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-t border-border pt-5 text-sm font-semibold text-text-main transition-colors hover:text-primary"
              >
                <span className="flex items-center gap-2">
                  <FaGithub size={17} />
                  View Repository
                </span>

                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </motion.article>
          ))}
        </div>

        {/* GitHub link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 flex justify-center"
        >
          <a
            href="https://github.com/DulanDhanush?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-xl border border-border px-6 py-3.5 text-sm font-semibold text-text-main transition-all hover:border-primary hover:bg-primary/10"
          >
            Explore More on GitHub
            <ExternalLink size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
