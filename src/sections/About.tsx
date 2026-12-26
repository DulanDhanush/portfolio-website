import { motion } from "motion/react";
import { Code2, Lightbulb, Rocket, GraduationCap } from "lucide-react";

const principles = [
  {
    icon: Code2,
    title: "Build Through Practice",
    description:
      "I believe practical experience is an important part of understanding software engineering. I learn by experimenting, developing, and solving problems.",
  },
  {
    icon: Lightbulb,
    title: "Stay Curious",
    description:
      "Technology keeps evolving. I enjoy exploring new ideas, understanding how things work, and discovering different approaches to solving problems.",
  },
  {
    icon: Rocket,
    title: "Explore What’s Next",
    description:
      "I am particularly interested in artificial intelligence, intelligent applications, and emerging technologies that are shaping the future.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-24 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            A little about
            <span className="text-primary"> who I am.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-text-muted">
            My journey, the way I approach learning, and what motivates me to
            keep exploring technology.
          </p>
        </motion.div>

        {/* About Content */}
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          {/* Personal Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                <GraduationCap size={22} />
              </div>

              <div>
                <p className="text-sm font-semibold text-white">My Journey</p>
                <p className="text-xs text-text-muted">
                  Software Engineering · NIBM
                </p>
              </div>
            </div>

            <div className="space-y-5 text-base leading-8 text-text-muted">
              <p>
                I'm a Software Engineering student at NIBM, building my
                understanding of software development through academic learning,
                practical projects, and independent exploration.
              </p>

              <p>
                My journey has taken me through programming fundamentals, web
                development, database-driven applications, API integration, and
                full-stack development. Each experience has helped me understand
                different aspects of building software.
              </p>

              <p>
                Beyond the technologies I work with today, I'm interested in how
                the industry continues to evolve. Artificial intelligence,
                intelligent software, and emerging technologies are areas I
                particularly enjoy exploring.
              </p>

              <p>
                I see software engineering as a continuous learning process. My
                goal is to keep improving my technical understanding, challenge
                myself with meaningful problems, and turn what I learn into
                practical solutions.
              </p>
            </div>
          </motion.div>

          {/* Personal Principles */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-5"
          >
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <div
                  key={principle.title}
                  className="group rounded-2xl border border-border bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-surface"
                >
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon size={22} />
                    </div>

                    <div>
                      <span className="text-xs font-semibold tracking-widest text-primary">
                        0{index + 1}
                      </span>

                      <h3 className="mt-1 text-lg font-semibold text-white">
                        {principle.title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-text-muted">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
