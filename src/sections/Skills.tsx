import { motion } from "motion/react";
import {
  Code2,
  Database,
  Layers3,
  Wrench,
  BrainCircuit,
  ArrowUpRight,
} from "lucide-react";

const skillGroups = [
  {
    icon: Code2,
    number: "01",
    title: "Programming Languages",
    description: "Languages used throughout my learning and development work.",
    skills: ["Java", "JavaScript", "TypeScript", "Python", "PHP", "C#"],
  },
  {
    icon: Layers3,
    number: "02",
    title: "Development",
    description: "Technologies and frameworks for building applications.",
    skills: [
      "React",
      "Spring Boot",
      "Node.js",
      "Express.js",
      "FastAPI",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    icon: Database,
    number: "03",
    title: "Databases",
    description: "Working with relational and NoSQL database technologies.",
    skills: ["MySQL", "Oracle Database", "MongoDB", "SQLite"],
  },
  {
    icon: Wrench,
    number: "04",
    title: "Tools & Environment",
    description: "Tools used for development, testing and collaboration.",
    skills: ["Git", "GitHub", "Docker", "Postman", "Linux", "Maven"],
  },
];

const explorations = [
  "Artificial Intelligence",
  "AI-powered Applications",
  "AI-assisted Development",
  "Intelligent Software",
  "Emerging Technologies",
  "Modern Development Workflows",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-24 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Technical Toolkit
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Technologies I<span className="text-primary"> work with.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-text-muted">
            A collection of technologies I've worked with, studied, and explored
            throughout my software engineering journey. I'm continuously
            expanding this toolkit through practical work and independent
            learning.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group rounded-2xl border border-border bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 sm:p-8"
              >
                {/* Category Header */}
                <div className="mb-7 flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <div>
                      <p className="text-xs font-semibold tracking-widest text-primary">
                        {group.number}
                      </p>

                      <h3 className="mt-1 text-lg font-semibold text-white">
                        {group.title}
                      </h3>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-text-muted transition-colors group-hover:text-primary"
                  />
                </div>

                {/* Description */}
                <p className="mb-6 text-sm leading-7 text-text-muted">
                  {group.description}
                </p>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-slate-300 transition-colors hover:border-primary/40 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Currently Exploring */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-8 overflow-hidden rounded-2xl border border-primary/20 bg-primary/5 p-7 sm:p-10"
        >
          {/* Background Decoration */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-[90px]" />

          <div className="relative">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <BrainCircuit size={25} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Beyond the Current Toolkit
                </p>

                <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                  Currently Exploring
                </h3>
              </div>
            </div>

            <p className="mb-7 max-w-2xl text-sm leading-7 text-text-muted">
              Technology never stands still, and neither does learning. I'm
              particularly interested in artificial intelligence, intelligent
              applications, and the emerging technologies shaping modern
              software development.
            </p>

            <div className="flex flex-wrap gap-3">
              {explorations.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-primary/20 bg-background/60 px-4 py-2 text-sm text-blue-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
