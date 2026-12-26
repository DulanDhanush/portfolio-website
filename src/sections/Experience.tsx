import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  CalendarDays,
  GraduationCap,
  Users,
} from "lucide-react";

import { experiences } from "../data/experience";

function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-surface px-6 py-28 sm:py-32"
    >
      <div className="absolute right-0 top-1/4 h-72 w-72 rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            <Users size={17} />
            My Journey
          </span>

          <h2 className="text-4xl font-bold tracking-tight text-text-main sm:text-5xl">
            Experience & <span className="text-primary">Leadership.</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-text-muted sm:text-lg">
            Beyond writing code, I value collaboration, responsibility and
            learning through involvement. These experiences have helped me
            develop communication, coordination and teamwork skills.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative ml-3 border-l border-border sm:ml-5">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.role}
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              className="relative pb-12 pl-8 last:pb-0 sm:pl-12"
            >
              {/* Timeline marker */}
              <div className="absolute -left-[17px] top-0 flex h-9 w-9 items-center justify-center rounded-full border border-primary/30 bg-background text-primary">
                <BriefcaseBusiness size={16} />
              </div>

              {/* Experience card */}
              <div className="rounded-2xl border border-border bg-background p-6 transition-colors duration-300 hover:border-primary/40 sm:p-8">
                <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {experience.category}
                    </span>

                    <h3 className="mt-2 text-xl font-bold text-text-main sm:text-2xl">
                      {experience.role}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-text-muted">
                      {experience.organization}
                    </p>
                  </div>

                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs text-text-muted">
                    <CalendarDays size={14} />
                    {experience.period}
                  </span>
                </div>

                <p className="mb-6 text-sm leading-7 text-text-muted">
                  {experience.description}
                </p>

                <div className="space-y-3">
                  {experience.responsibilities.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 flex flex-col gap-4 rounded-2xl border border-border bg-background p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <GraduationCap size={25} />
          </div>

          <div>
            <h3 className="text-lg font-bold text-text-main">
              Software Engineering Student
            </h3>
            <p className="mt-1 text-sm leading-6 text-text-muted">
              National Institute of Business Management (NIBM) — Higher National
              Diploma in Software Engineering.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;
