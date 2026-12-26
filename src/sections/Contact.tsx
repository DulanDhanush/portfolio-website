import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { useForm, ValidationError } from "@formspree/react";

function Contact() {
  const [state, handleSubmit] = useForm("mvgdoqwp");

  const inputStyles =
    "w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-text-main outline-none transition-all placeholder:text-text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/20";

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
          className="rounded-3xl border border-border bg-surface p-7 sm:p-12 lg:p-14"
        >
          {/* Section heading */}
          <div className="text-center">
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
          </div>

          {/* Contact form */}
          <div className="mx-auto mt-12 max-w-2xl">
            {state.succeeded ? (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-green-500/20 bg-green-500/10 p-8 text-center"
              >
                <CheckCircle2
                  size={42}
                  className="mx-auto mb-4 text-green-400"
                />

                <h3 className="text-xl font-semibold text-text-main">
                  Message Sent Successfully!
                </h3>

                <p className="mt-3 text-sm leading-7 text-text-muted">
                  Thank you for reaching out. Your message has been submitted,
                  and I'll get back to you as soon as possible.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name and email */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-text-main"
                    >
                      Your Name
                    </label>

                    <input
                      id="name"
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      autoComplete="name"
                      required
                      maxLength={100}
                      className={inputStyles}
                    />

                    <ValidationError
                      prefix="Name"
                      field="name"
                      errors={state.errors}
                      className="mt-2 block text-xs text-red-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-text-main"
                    >
                      Email Address
                    </label>

                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                      maxLength={254}
                      className={inputStyles}
                    />

                    <ValidationError
                      prefix="Email"
                      field="email"
                      errors={state.errors}
                      className="mt-2 block text-xs text-red-400"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-medium text-text-main"
                  >
                    Subject
                  </label>

                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    placeholder="What would you like to discuss?"
                    required
                    maxLength={150}
                    className={inputStyles}
                  />

                  <ValidationError
                    prefix="Subject"
                    field="subject"
                    errors={state.errors}
                    className="mt-2 block text-xs text-red-400"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-text-main"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Write your message here..."
                    required
                    maxLength={5000}
                    className={`${inputStyles} resize-y`}
                  />

                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={state.errors}
                    className="mt-2 block text-xs text-red-400"
                  />
                </div>

                {/* General error */}
                {state.errors && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400"
                  >
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    <p>
                      Something went wrong while submitting your message. Please
                      check the fields and try again.
                    </p>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={state.submitting}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {state.submitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      Send Message
                      <ArrowUpRight size={17} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Alternative contact methods */}
          <div className="mt-12 border-t border-border pt-9">
            <p className="text-center text-sm text-text-muted">
              Prefer another way to connect?
            </p>

            <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
              <a
                href="mailto:dulandhanush0@gmail.com"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-border px-6 py-3.5 text-sm font-semibold text-text-main transition-all hover:border-primary hover:bg-primary/10 sm:w-auto"
              >
                <Mail size={18} />
                Send an Email
                <ArrowUpRight size={16} />
              </a>

              <a
                href="https://www.linkedin.com/in/dulan-dhanush-b76a44300/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-border px-6 py-3.5 text-sm font-semibold text-text-main transition-all hover:border-primary hover:bg-primary/10 sm:w-auto"
              >
                <FaLinkedinIn size={18} />
                LinkedIn
                <ArrowUpRight size={16} />
              </a>

              <a
                href="https://github.com/DulanDhanush"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-border px-6 py-3.5 text-sm font-semibold text-text-main transition-all hover:border-primary hover:bg-primary/10 sm:w-auto"
              >
                <FaGithub size={18} />
                GitHub
                <ArrowUpRight size={16} />
              </a>
            </div>

            <p className="mt-6 text-center text-sm text-text-muted">
              <a
                href="mailto:dulandhanush0@gmail.com"
                className="transition-colors hover:text-primary"
              >
                dulandhanush0@gmail.com
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
