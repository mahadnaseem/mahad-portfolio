"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.35 },
  },
};

const item = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: "easeOut" as const },
  },
};

const socials = [
  {
    label: "GitHub",
    tag: "GH",
    href: "https://github.com/mahadnaseem",
    external: true,
  },
  {
    label: "LinkedIn",
    tag: "LI",
    href: "https://linkedin.com/in/mahad-naseem",
    external: true,
  },
  {
    label: "Email",
    tag: "@",
    href: "mailto:mahadnaseem900@gmail.com",
    external: false,
  },
];

const stats = [
  { value: "1+", label: "Years of Experience" },
  { value: "100%", label: "Data Reliability" },
  { value: "3+", label: "Companies" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden grid-bg">
      {/* Radial teal glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 40% 55%, rgba(0,200,184,0.055) 0%, transparent 70%)",
        }}
      />

      {/* Corner accent lines */}
      <div className="absolute top-0 left-0 w-px h-28 bg-gradient-to-b from-accent to-transparent" />
      <div className="absolute top-0 left-0 w-28 h-px bg-gradient-to-r from-accent to-transparent" />
      <div className="absolute bottom-0 right-0 w-px h-28 bg-gradient-to-t from-accent to-transparent" />
      <div className="absolute bottom-0 right-0 w-28 h-px bg-gradient-to-l from-accent to-transparent" />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-28 pb-20">
        <motion.div variants={container} initial="hidden" animate="visible">
          {/* Pre-label */}
          <motion.div variants={item} className="mb-10">
            <div className="flex items-center gap-3">
              <div className="w-6 h-px bg-accent" />
              <span className="text-[11px] tracking-[0.32em] uppercase text-accent font-mono">
                Portfolio · {new Date().getFullYear()}
              </span>
            </div>
          </motion.div>

          {/* Name — dominant element, anchors the role card */}
          <motion.div variants={item} className="relative w-fit mb-8">
            <h1
              className="font-display font-light leading-[0.9] tracking-tight text-text-primary select-none"
              style={{ fontSize: "clamp(3rem, 8vw, 9.5rem)" }}
            >
              MAHAD
              <br />
              <span className="italic" style={{ color: "rgba(237,232,223,0.72)" }}>
                NASEEM
              </span>
            </h1>

            {/* Role card — vertically centered on the name block */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1, duration: 0.9, ease: "easeOut" }}
              className="absolute top-1/2 -translate-y-1/2 hidden xl:block"
              style={{ left: "calc(100% + 33rem)" }}
            >
              <div className="border border-border bg-surface/80 backdrop-blur-sm p-8 min-w-[240px]">
                <div className="text-[10px] text-accent tracking-[0.3em] uppercase font-mono mb-4">
                  Current Role
                </div>
                <div className="text-base text-text-primary font-mono mb-1">
                  BI Analyst
                </div>
                <div className="text-sm text-text-secondary font-mono">
                  Swich · Numbers Pvt. Ltd.
                </div>

                <div className="mt-6 pt-6 border-t border-border">
                  <div className="text-[10px] text-text-tertiary tracking-widest font-mono mb-2">
                    Based in
                  </div>
                  <div className="text-sm text-text-secondary font-mono">
                    Karachi, Pakistan
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-border flex items-center justify-end gap-2">
                  <span
                    className="w-2 h-2 rounded-full bg-accent"
                    style={{ animation: "pulse-dot 2s ease-in-out infinite" }}
                  />
                  <span className="text-[10px] text-accent tracking-widest font-mono uppercase">
                    Available
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Tagline */}
          <motion.div variants={item} className="flex items-center gap-4 mb-12">
            <div className="w-10 h-px bg-accent flex-shrink-0" />
            <span className="text-base text-text-secondary font-mono tracking-wider">
              Data &amp; AI Engineer
            </span>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={item}
            className="flex flex-wrap gap-x-10 gap-y-5 mb-14"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-xl font-semibold text-accent font-mono leading-none">
                  {s.value}
                </div>
                <div className="text-[11px] text-text-tertiary tracking-widest mt-1.5 uppercase font-mono">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Social links */}
          <motion.div variants={item} className="flex flex-wrap items-center gap-5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.external ? "_blank" : undefined}
                rel={s.external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-2.5 group"
              >
                <span className="w-7 h-7 border border-border-light group-hover:border-accent flex items-center justify-center text-[10px] font-mono text-text-secondary group-hover:text-accent transition-all duration-200">
                  {s.tag}
                </span>
                <span className="text-[11px] tracking-[0.22em] uppercase text-text-secondary group-hover:text-accent transition-colors duration-200 font-mono">
                  {s.label}
                </span>
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="absolute bottom-10 right-6 lg:right-10 flex flex-col items-center gap-3"
        >
          <span
            className="text-[9px] tracking-[0.35em] uppercase text-text-tertiary font-mono"
            style={{ writingMode: "vertical-rl" }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-14 bg-gradient-to-b from-accent to-transparent"
          />
        </motion.div>
      </div>

    </section>
  );
}
