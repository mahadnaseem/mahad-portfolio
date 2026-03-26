"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const projects = [
  {
    id: "01",
    title: "Weather Predictor",
    description:
      "Weather prediction application utilizing advanced machine learning techniques and multi-class classification models.",
    image: "/images/weather-predictor.png",
    tags: ["Python", "ML", "Classification"],
  },
  {
    id: "02",
    title: "Skin Type Prediction",
    description:
      "Fine-tuned ResNet50 model to predict skin type (oily, normal, dry) based on a user-uploaded image.",
    image: "/images/skin-type-prediction.png",
    tags: ["PyTorch", "ResNet50", "Computer Vision"],
  },
  {
    id: "03",
    title: "Global Terrorism Analysis",
    description:
      "EDA on the Global Terrorism dataset to highlight countries that suffered the most and years with the most tragedies.",
    image: "/images/global-terrorism-analysis.png",
    tags: ["Python", "Pandas", "EDA"],
  },
  {
    id: "04",
    title: "Chat with Multiple PDFs",
    description:
      "Streamlit app enabling users to query multiple PDFs via LangChain, FAISS embeddings, and a HuggingFace LLM.",
    image: "/images/chat-with-multiple-pdfs.png",
    tags: ["LangChain", "FAISS", "Streamlit", "RAG"],
  },
  {
    id: "05",
    title: "Heart Attack Analysis",
    description:
      "Data analysis identifying key risk factors, with predictive models using logistic regression, KNN, and random forest.",
    image: "/images/heat-attack-analysis.png",
    tags: ["Python", "Scikit-learn", "EDA", "ML"],
  },
];

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="projects"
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
            04 / Projects
          </span>
        </motion.div>

        {/* Grid: 3 cols desktop, 2 tablet, 1 mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              isInView={isInView}
            />
          ))}

          {/* Filler cell to maintain grid harmony with odd project count */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="hidden lg:flex bg-bg items-center justify-center p-10 group"
          >
            <div className="text-center">
              <div className="text-5xl font-display font-light italic text-text-tertiary mb-3">
                More
              </div>
              <div className="text-[11px] tracking-[0.2em] uppercase text-text-tertiary font-mono">
                on GitHub
              </div>
              <div className="mt-4">
                <a
                  href="https://github.com/mahadnaseem"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-accent font-mono hover:text-accent-bright transition-colors"
                >
                  github.com/mahadnaseem →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  isInView,
}: {
  project: (typeof projects)[0];
  index: number;
  isInView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.65,
        delay: index * 0.09,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="group relative bg-bg overflow-hidden cursor-default flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden flex-shrink-0">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-cover transition-all duration-500 ${
            hovered ? "scale-110 opacity-70" : "scale-100 opacity-35"
          }`}
        />
        {/* Gradient overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg transition-opacity duration-300 ${
            hovered ? "opacity-60" : "opacity-90"
          }`}
        />

        {/* ID badge */}
        <span className="absolute top-4 left-4 text-[11px] text-accent font-mono">
          {project.id}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3
          className={`font-display text-2xl font-light leading-tight mb-2.5 transition-colors duration-200 ${
            hovered ? "text-accent" : "text-text-primary"
          }`}
        >
          {project.title}
        </h3>

        <p className="text-[11px] text-text-secondary font-mono leading-[1.9] mb-5 flex-1">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2 py-0.5 border border-border text-text-tertiary font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom teal line on hover */}
      <div
        className={`absolute bottom-0 left-0 h-px bg-accent transition-all duration-400 ${
          hovered ? "w-full" : "w-0"
        }`}
      />
    </motion.div>
  );
}
