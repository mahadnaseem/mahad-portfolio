"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const links = [
  {
    label: "Email",
    value: "mahadnaseem900@gmail.com",
    href: "mailto:mahadnaseem900@gmail.com",
    external: false,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/mahad-naseem",
    href: "https://linkedin.com/in/mahad-naseem",
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/mahadnaseem",
    href: "https://github.com/mahadnaseem",
    external: true,
  },
  {
    label: "Phone",
    value: "0330-3901725",
    href: "tel:+923303901725",
    external: false,
  },
  {
    label: "Location",
    value: "Karachi, Pakistan",
    href: null,
    external: false,
  },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="py-32 relative border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-[11px] tracking-[0.3em] uppercase text-accent font-mono">
            05 / Contact
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-28">
          {/* Left — CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h2 className="font-display text-5xl xl:text-7xl font-light text-text-primary leading-[1.05] mb-8 text-balance">
              Let&apos;s build
              <br />
              <span className="italic text-accent">something</span>
              <br />
              together.
            </h2>

            <p className="text-sm text-text-secondary font-mono leading-[1.9] max-w-xs mb-10">
              Open to data engineering roles, AI/ML projects, and meaningful
              collaborations. Based in Karachi, available globally.
            </p>

            <a
              href="mailto:mahadnaseem900@gmail.com"
              className="inline-flex items-center gap-3 text-sm font-mono px-6 py-3.5 bg-accent text-bg hover:bg-accent-bright transition-colors duration-200"
            >
              Send an Email
              <span>→</span>
            </a>
          </motion.div>

          {/* Right — contact links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div>
              {links.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: 16 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.35 + i * 0.08 }}
                  className="flex items-center justify-between py-5 border-t border-border group"
                >
                  <span className="text-[11px] tracking-[0.22em] uppercase text-text-tertiary font-mono">
                    {link.label}
                  </span>

                  {link.href ? (
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="text-xs text-text-secondary font-mono hover:text-accent transition-colors duration-200"
                    >
                      {link.value}
                    </a>
                  ) : (
                    <span className="text-xs text-text-secondary font-mono">
                      {link.value}
                    </span>
                  )}
                </motion.div>
              ))}
              <div className="border-t border-border" />
            </div>

            {/* Resume download */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="mt-8"
            >
              <a
                href="/Mahad Naseem Resume.pdf"
                download
                className="inline-flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase text-text-secondary hover:text-accent font-mono transition-colors duration-200 group"
              >
                <span className="w-8 h-px bg-current transition-colors duration-200" />
                Download Resume
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-24 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <span className="text-[11px] text-text-tertiary font-mono">
            © {new Date().getFullYear()} Mahad Naseem. All rights reserved.
          </span>
          <span className="text-[11px] text-text-tertiary font-mono">
            Built with Next.js · Deployed on Vercel
          </span>
        </motion.div>
      </div>
    </section>
  );
}
