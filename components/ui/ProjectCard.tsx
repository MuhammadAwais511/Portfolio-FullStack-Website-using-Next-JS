"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

type ProjectCardProps = {
  title: string;
  description: string;
  stack: string[];
  github: string;
  demo: string;
  accent: string;
};

export function ProjectCard({
  title,
  description,
  stack,
  github,
  demo,
  accent,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5 }}
      className={`group overflow-hidden rounded-3xl border border-(--border) bg-(--card) p-6 shadow-xl backdrop-blur-xl ${accent}`}
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-sky-300/80">
            Featured Project
          </p>
          <h3 className="mt-3 text-xl font-semibold text-(--text)">{title}</h3>
        </div>
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-(--card) text-(--text) transition hover:bg-(--border)"
        >
          <Github size={18} />
        </a>
      </div>

      <p className="mb-6 text-(--muted)">{description}</p>
      <div className="mb-6 flex flex-wrap gap-2">
        {stack.map((item) => (
          <span
            key={item}
            className="rounded-full bg-(--card) px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-(--muted)"
          >
            {item}
          </span>
        ))}
      </div>
      <a
        href={demo}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 transition hover:text-sky-200"
      >
        Live demo <ArrowUpRight size={16} />
      </a>
    </motion.article>
  );
}
