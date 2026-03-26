"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const highlights = [
  { value: "1+", label: "Years of Experience" },
  { value: "3", label: "Companies" },
  { value: "95%", label: "System Scalability" },
  { value: "100%", label: "Data Reliability" },
];

const building = [
  "Data pipelines & ETL infrastructure",
  "AI/ML driven production grade systems",
  "Business analytics & BI dashboards",
  "Credit Scoring & Anomaly Detection Model",
];

function fadeUp(delay = 0) {
  return {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, delay, ease: "easeOut" as const },
    },
  };
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-32 relative border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section label */}
        <motion.div
          variants={fadeUp()}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-16"
        >
          <span className="text-[11px] tracking-[0.3em] uppercase text-accent font-mono">
            01 / About
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-28">
          {/* Left — statement + bio */}
          <motion.div
            variants={fadeUp(0.1)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <h2 className="font-display text-4xl xl:text-5xl font-light italic text-text-primary leading-[1.2] mb-8 text-balance">
              Building the infrastructure that makes data{" "}
              <span className="text-accent not-italic">tell its story.</span>
            </h2>

            <div className="space-y-4 text-sm text-text-secondary font-mono leading-[1.9]">
              <p>
                BI Analyst at Swich (Numbers Pvt. Ltd.), a Pakistan-based fintech
                startup. Currently building data pipelines, fraud detection
                systems, and AI-driven tools that handle millions of transactions
                daily.
              </p>
              <p>
                Background in Computer &amp; Information Systems Engineering from
                NED University (2020–2024), with hands-on experience spanning ETL
                pipelines, machine learning, business intelligence, and
                LLM-powered applications.
              </p>
              <p>
                Previously: Data Analyst at Liberty Books, Data &amp; AI Intern at
                Marketlytics.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {[
                "Associate Data Scientist — DataCamp",
                "BE CISE · NED University · 2024",
              ].map((badge) => (
                <span
                  key={badge}
                  className="text-[11px] tracking-wider px-3 py-1.5 border border-border text-text-tertiary font-mono"
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — metrics grid + currently building */}
          <motion.div
            variants={fadeUp(0.2)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {/* Metrics */}
            <div className="grid grid-cols-2 gap-px bg-border mb-6">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="bg-bg p-8 hover:bg-surface transition-colors duration-200 group"
                >
                  <div className="text-3xl font-semibold text-accent font-mono mb-2 group-hover:text-accent-bright transition-colors duration-200">
                    {h.value}
                  </div>
                  <div className="text-[11px] tracking-widest text-text-tertiary uppercase font-mono">
                    {h.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Currently building */}
            <div className="border border-border bg-surface p-6">
              <div className="text-[10px] tracking-[0.3em] uppercase text-accent font-mono mb-4">
                Currently Building
              </div>
              <ul className="space-y-2.5">
                {building.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs text-text-secondary font-mono leading-relaxed"
                  >
                    <span className="text-accent mt-0.5 flex-shrink-0 text-sm leading-none">
                      ›
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
