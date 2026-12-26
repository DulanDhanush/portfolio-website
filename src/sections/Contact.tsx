import { motion } from "motion/react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-background px-6 py-28 sm:py-32"
    >
      {/* Background glow */}
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-border bg-surface p-8 text-center sm:p-14"
        >
          <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
            <MessageCircle size={27} />
          </div>

          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Get In Touch
          </span>

          <h2 className="mt-5 text-4xl font-bold tracking-tight text-text-main sm:text-5xl">
            Let's Connect & <span className="text-primary">Collaborate.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-text-muted sm:text-lg">
            I'm always interested in connecting with people, exchanging ideas,
            exploring emerging technologies, and discovering opportunities to
            learn and grow.
          </p>

          {/* Contact buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://www.linkedin.com/in/dulan-dhanush-b76a44300/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-blue-600 sm:w-auto"
            >
              <FaLinkedinIn size={18} />
              Connect on LinkedIn
              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://github.com/DulanDhanush"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-border px-7 py-4 text-sm font-semibold text-text-main transition-all hover:border-primary hover:bg-primary/10 sm:w-auto"
            >
              <FaGithub size={18} />
              Explore GitHub
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* Email placeholder */}
          <div className="mt-9 flex items-center justify-center gap-2 text-sm text-text-muted">
            <Mail size={16} />
            <span>Email contact details will be added soon.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
