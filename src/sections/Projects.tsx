import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderGit2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { projects } from "../data/projects";

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  // Generate categories from the project data.
  const categories = [
    "All",
    ...new Set(projects.map((project) => project.category)),
  ];

  // Filter projects according to the selected category.
  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return projects;
    }

    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setExpandedProject(null);
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-background px-6 py-28 sm:py-32"
    >
      {/* Background decoration */}
      <div className="absolute left-0 top-1/4 h-72 w-72 rounded-full bg-primary/5 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl"
        >
          <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            <FolderGit2 size={17} />
            My Work
          </span>

          <h2 className="text-4xl font-bold tracking-tight text-text-main sm:text-5xl">
            Projects & <span className="text-primary">Experiments.</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-text-muted sm:text-lg">
            A collection of projects and experiments from my software
            engineering journey. Explore the technologies, ideas and practical
            experience behind my work.
          </p>
        </motion.div>

        {/* Category filters */}
        <div className="mb-10 flex flex-wrap items-center gap-3">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                aria-pressed={isActive}
                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "border-primary bg-primary text-white shadow-lg shadow-primary/20"
                    : "border-border bg-surface text-text-muted hover:border-primary/50 hover:text-text-main"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-text-muted">
            Showing{" "}
            <span className="font-semibold text-text-main">
              {filteredProjects.length}
            </span>{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </p>

          <span className="flex items-center gap-2 text-xs text-text-muted">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Selected work
          </span>
        </div>

        {/* Project grid */}
        <motion.div
          layout
          className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isExpanded = expandedProject === project.title;

              return (
                <motion.article
                  layout
                  key={project.title}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.04,
                  }}
                  className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-primary/50"
                >
                  {/* Card header */}
                  <div className="mb-7 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                      <Code2 size={23} />
                    </div>

                    <span className="rounded-full border border-border px-3 py-1 text-xs text-text-muted">
                      {project.status}
                    </span>
                  </div>

                  {/* Project information */}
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

                  {/* Technology tags */}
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

                  {/* Expandable details */}
                  <div className="border-t border-border pt-4">
                    <button
                      onClick={() =>
                        setExpandedProject(isExpanded ? null : project.title)
                      }
                      aria-expanded={isExpanded}
                      className="flex w-full items-center justify-between text-sm font-medium text-text-muted transition-colors hover:text-primary"
                    >
                      Explore project details
                      <ArrowDown
                        size={17}
                        className={`transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-5">
                            <p className="mb-4 text-sm leading-7 text-text-muted">
                              {project.description}
                            </p>

                            <div className="mb-5">
                              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
                                Technologies
                              </p>

                              <div className="flex flex-wrap gap-2">
                                {project.technologies.map((technology) => (
                                  <span
                                    key={technology}
                                    className="rounded-md border border-border px-2.5 py-1 text-xs text-slate-300"
                                  >
                                    {technology}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* GitHub link */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex items-center justify-between rounded-xl border border-border px-4 py-3 text-sm font-semibold text-text-main transition-all hover:border-primary hover:bg-primary/10"
                  >
                    <span className="flex items-center gap-2">
                      <FaGithub size={17} />
                      View Repository
                    </span>

                    <ArrowUpRight size={18} />
                  </a>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* GitHub button */}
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
            <FaGithub size={18} />
            Explore All Repositories
            <ExternalLink size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
