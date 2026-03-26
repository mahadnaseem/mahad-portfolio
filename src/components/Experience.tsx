"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    index: "01",
    company: "Swich",
    fullName: "Swich · Numbers Pvt. Ltd.",
    role: "Business Intelligence Analyst",
    period: "Jul 2025 — Present",
    type: "Full-time",
    location: "Karachi, PK",
    current: true,
    points: [
      "Scaled transaction reporting 95% — 30K → 400K+ daily records via SQL-based aggregation",
      "Automated monthly TPV reporting across 4 services covering 1.5M+ transactions (Airflow + Docker)",
      "Built AI-driven lead qualification: Urdu voice bot (OpenAI Realtime API) + WhatsApp automation + Azure Functions — ~$0.20/call",
      "Full-stack settlement ETL pipeline (FastAPI + Airflow + Power BI) with merchant costing engine",
      "Fraud detection engine: 1,645 high-risk accounts identified across 460K+ users via multi-factor risk scoring",
      "Pakistani CNIC validation system with layered heuristic checks",
      "Automated Slack & Email notification workflows via n8n",
    ],
  },
  {
    index: "02",
    company: "Liberty Books",
    fullName: "Liberty Books Pvt. Ltd.",
    role: "Data Analyst",
    period: "Nov 2024 — Jul 2025",
    type: "Full-time",
    location: "Karachi, PK",
    current: false,
    points: [
      "Production SSIS ETL pipeline fixing critical data gaps, automated daily refreshes",
      "Enterprise-wide Power BI dashboard serving executive decision-making",
      "30–40% reduction in stock-out incidents through sell-out trend analysis across 200+ titles",
      "Outlet-level performance analytics, dead stock identification, and strategic stock relocation",
    ],
  },
  {
    index: "03",
    company: "Marketlytics",
    fullName: "Marketlytics",
    role: "Data & AI Intern",
    period: "Jun 2024 — Aug 2024",
    type: "Internship",
    location: "Remote",
    current: false,
    points: [
      "Power BI dashboard integrating Google BigQuery + GA4 data for a US-based client",
      "Forecasting in Power BI and YoY comparison metrics",
      "80% reduction in data query times via scheduled incremental refresh",
    ],
  },
];

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="experience"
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
            02 / Experience
          </span>
        </motion.div>

        <div>
          {experiences.map((exp, i) => (
            <ExperienceRow key={exp.company} exp={exp} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceRow({
  exp,
  delay,
}: {
  exp: (typeof experiences)[0];
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className="group border-t border-border py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 hover:bg-surface/40 transition-colors duration-300 -mx-4 px-4 lg:-mx-6 lg:px-6"
    >
      {/* Index */}
      <div className="lg:col-span-1 flex items-start pt-1">
        <span className="text-xs text-text-tertiary font-mono">{exp.index}</span>
      </div>

      {/* Company block */}
      <div className="lg:col-span-3">
        <div className="flex items-start gap-2.5">
          {exp.current && (
            <span
              className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-2"
              style={{ animation: "pulse-dot 2s ease-in-out infinite" }}
            />
          )}
          <div>
            <h3 className="font-display text-3xl xl:text-4xl font-light text-text-primary leading-tight">
              {exp.company}
            </h3>
            <p className="text-[11px] text-text-tertiary font-mono mt-1">
              {exp.location}
            </p>
          </div>
        </div>
      </div>

      {/* Role + accomplishments */}
      <div className="lg:col-span-8">
        <div className="mb-5">
          <div className="text-sm text-text-primary font-mono font-medium mb-1.5">
            {exp.role}
          </div>
          <div className="flex items-center gap-2.5 font-mono">
            <span className="text-[11px] text-accent">{exp.period}</span>
            <span className="text-text-tertiary text-[11px]">/</span>
            <span className="text-[11px] text-text-tertiary">{exp.type}</span>
          </div>
        </div>

        <ul className="space-y-2">
          {exp.points.map((point, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-xs text-text-secondary font-mono leading-[1.8]"
            >
              <span className="text-accent flex-shrink-0 mt-0.5 text-sm leading-none">
                ›
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
