import { motion } from "motion/react";
import { ArrowDownToLine, ArrowUpRight, FileText, Eye } from "lucide-react";

const cvPath = `${import.meta.env.BASE_URL}cv/Dulan-Dhanush-CV.pdf`;
const resumePage = `${import.meta.env.BASE_URL}#/resume`;

function CVPreview() {
  return (
    <section
      id="resume"
      className="relative overflow-hidden bg-background px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-12 lg:p-16"
        >
          <div className="grid items-center gap-12 md:grid-cols-[1fr_auto]">
            {/* Resume information */}
            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary-light">
                <FileText size={16} />
                Curriculum Vitae
              </span>

              <h2 className="text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
                Interested in my
                <span className="text-primary-light"> background?</span>
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-text-muted">
                Explore my academic background, technical skills, projects, and
                experience in my latest CV.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={resumePage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-white transition hover:-translate-y-1 hover:bg-blue-600"
                >
                  <Eye size={18} />
                  Preview CV
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href={cvPath}
                  download="Dulan-Dhanush-CV.pdf"
                  className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3.5 font-semibold text-text-main transition hover:border-primary hover:text-primary-light"
                >
                  <ArrowDownToLine size={18} />
                  Download CV
                </a>
              </div>
            </div>

            {/* Decorative document illustration */}
            <div className="hidden md:flex justify-center">
              <div className="relative flex h-64 w-48 rotate-3 flex-col rounded-2xl border border-border bg-background p-6 shadow-2xl transition duration-500 hover:rotate-0">
                <div className="mb-5 flex items-center justify-center rounded-xl bg-primary/10 p-4 text-primary-light">
                  <FileText size={48} strokeWidth={1.3} />
                </div>

                <div className="mb-3 h-3 w-28 rounded-full bg-text-main/80" />
                <div className="mb-2 h-2 w-full rounded-full bg-text-muted/30" />
                <div className="mb-2 h-2 w-4/5 rounded-full bg-text-muted/30" />
                <div className="mb-5 h-2 w-3/5 rounded-full bg-text-muted/30" />

                <div className="mt-auto flex items-center justify-between">
                  <span className="text-xs font-medium text-text-muted">
                    PDF DOCUMENT
                  </span>
                  <span className="text-xs font-bold text-primary-light">
                    CV
                  </span>
                </div>

                <div className="absolute -right-4 -top-4 rounded-full border border-primary/30 bg-primary/10 p-3 text-primary-light shadow-lg">
                  <Eye size={20} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CVPreview;
