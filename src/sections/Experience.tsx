import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  GraduationCap,
  Users,
  Lightbulb,
} from "lucide-react";

const journey = [
  {
    id: 1,
    period: "2025",
    title: "Started My Software Engineering Journey",
    category: "Education",
    icon: GraduationCap,
    description:
      "Began studying software engineering at NIBM, building a foundation in programming, problem-solving, and software development.",
    details: [
      "Started learning programming fundamentals.",
      "Worked with Java, databases, and web development technologies.",
      "Built early academic and personal development projects.",
    ],
  },
  {
    id: 2,
    period: "2025 – 2026",
    title: "Exploring Software Development",
    category: "Technical Growth",
    icon: Code2,
    description:
      "Expanded my technical knowledge through practical projects and experimentation with different programming languages and development tools.",
    details: [
      "Developed applications using Java, JavaScript, PHP, and Python.",
      "Explored frontend and backend development.",
      "Worked with databases, APIs, and development tools.",
    ],
  },
  {
    id: 3,
    period: "2026",
    title: "Higher National Diploma",
    category: "Education",
    icon: BookOpen,
    description:
      "Continued my Software Engineering education through the Higher National Diploma programme at NIBM.",
    details: [
      "Continued developing software engineering knowledge.",
      "Worked on academic and practical development projects.",
      "Explored modern technologies and software development practices.",
    ],
  },
  {
    id: 4,
    period: "2026",
    title: "Leadership & Community",
    category: "Leadership",
    icon: Users,
    description:
      "Became involved in student leadership and technology communities, contributing to activities and events.",
    details: [
      "Served as an HND Software Engineering batch representative.",
      "Contributed to IEEE NIBM Student Branch activities.",
      "Participated in organising technology events and hackathon activities.",
      "Served in the Leo Club public relations and marketing team.",
    ],
  },
  {
    id: 5,
    period: "Present",
    title: "Exploring AI & Emerging Technologies",
    category: "Current Focus",
    icon: Lightbulb,
    description:
      "Continuing to develop as a software engineering student while exploring AI-powered applications and emerging technologies.",
    details: [
      "Exploring practical applications of artificial intelligence.",
      "Developing and improving personal software projects.",
      "Experimenting with modern development workflows.",
      "Learning continuously through building and research.",
    ],
  },
];

function Experience() {
  const [activeJourney, setActiveJourney] = useState(1);

  const selectedJourney = journey.find((item) => item.id === activeJourney)!;

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-background px-6 py-24 sm:px-10 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            My Journey
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Learning, Building
            <span className="text-primary"> & Growing.</span>
          </h2>

          <p className="mt-5 leading-7 text-text-muted">
            Every project, challenge, and experience contributes to my
            development as a software engineer. Here is a look at that journey.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Journey navigation */}
          <div className="relative">
            <div className="absolute bottom-5 left-[19px] top-5 w-px bg-border" />

            <div className="space-y-3">
              {journey.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeJourney === item.id;

                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    onClick={() => setActiveJourney(item.id)}
                    aria-pressed={isActive}
                    className={`relative flex w-full items-center gap-4 rounded-xl border p-4 text-left transition duration-300 ${
                      isActive
                        ? "border-primary/40 bg-primary/10"
                        : "border-transparent hover:border-border hover:bg-surface"
                    }`}
                  >
                    <span
                      className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${
                        isActive
                          ? "border-primary bg-primary text-white"
                          : "border-border bg-surface text-text-muted"
                      }`}
                    >
                      <Icon size={18} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-medium uppercase tracking-wider text-primary">
                        {item.period}
                      </span>

                      <span className="mt-1 block text-sm font-semibold text-white sm:text-base">
                        {item.title}
                      </span>

                      <span className="mt-1 block text-xs text-text-muted">
                        {item.category}
                      </span>
                    </span>

                    <ArrowUpRight
                      size={17}
                      className={`shrink-0 transition ${
                        isActive ? "text-primary" : "text-text-muted"
                      }`}
                    />
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Selected milestone details */}
          <div className="min-h-[340px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedJourney.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="h-full rounded-2xl border border-border bg-surface p-6 sm:p-9"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
                    {selectedJourney.category}
                  </span>

                  <span className="text-sm text-text-muted">
                    {selectedJourney.period}
                  </span>
                </div>

                <h3 className="mt-8 text-2xl font-bold leading-tight text-white sm:text-3xl">
                  {selectedJourney.title}
                </h3>

                <p className="mt-5 leading-7 text-text-muted">
                  {selectedJourney.description}
                </p>

                <div className="mt-8 border-t border-border pt-7">
                  <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
                    Highlights
                  </h4>

                  <ul className="space-y-4">
                    {selectedJourney.details.map((detail, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm leading-6 text-text-muted"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
