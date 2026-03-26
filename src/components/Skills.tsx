"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  {
    code: "01",
    label: "Data & Visualization",
    skills: ["Python", "Pandas", "SQL", "Power BI", "Tableau", "Looker Studio"],
  },
  {
    code: "02",
    label: "ML / AI & Automation",
    skills: [
      "NumPy",
      "Scikit-Learn",
      "TensorFlow",
      "PyTorch",
      "LangChain",
      "OCR",
      "ChromaDB",
      "FAISS",
      "RAG",
      "OpenAI Realtime",
      "n8n",
    ],
  },
  {
    code: "03",
    label: "Backend & Cloud",
    skills: [
      "Flask",
      "FastAPI",
      "WebRTC",
      "Docker",
      "AWS S3",
      "Azure Functions",
      "Postman",
    ],
  },
  {
    code: "04",
    label: "Data Engineering",
    skills: [
      "ETL Pipeline Design",
      "SSIS",
      "Apache Airflow",
      "Stored Procedures",
    ],
  },
];

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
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
            03 / Skills
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat.code}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.65,
                delay: catIdx * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="bg-bg p-8 xl:p-10 hover:bg-surface transition-colors duration-200 group"
            >
              {/* Category header */}
              <div className="flex items-start justify-between mb-7">
                <div>
                  <div className="text-[10px] text-text-tertiary font-mono mb-2">
                    {cat.code}
                  </div>
                  <h3 className="text-xs tracking-[0.2em] uppercase text-text-primary font-mono font-medium">
                    {cat.label}
                  </h3>
                </div>
                <span className="text-xs text-text-tertiary font-mono">
                  {cat.skills.length}
                </span>
              </div>

              {/* Skill tags */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, skillIdx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.3,
                      delay: catIdx * 0.08 + skillIdx * 0.03 + 0.2,
                    }}
                    whileHover={{
                      borderColor: "#00c8b8",
                      color: "#00c8b8",
                      scale: 1.04,
                    }}
                    className="text-[11px] px-3 py-1.5 border border-border-light text-text-secondary font-mono cursor-default transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
