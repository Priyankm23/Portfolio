"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { PROJECTS, ProjectCaseStudy } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";

export function ProjectGrid({
  projects = PROJECTS,
}: {
  projects?: ProjectCaseStudy[];
}) {
  const { playClick } = useSound();

  return (
    <div className="space-y-1.5 sm:space-y-2">
      {projects.map((project, idx) => (
        <motion.article
          key={project.slug}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.35,
            delay: idx * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="group relative -mx-2 sm:-mx-2.5 px-2 sm:px-2.5 py-3 sm:py-3.5 rounded-xl hover:bg-[var(--card)] transition-colors duration-200"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 sm:gap-x-4 gap-y-1">
            <h2 className="text-[14px] sm:text-[16.5px] font-medium leading-snug text-[var(--heading)] group-hover:text-[var(--accent)] transition-colors">
              <Link
                href={`/projects/${project.slug}`}
                onClick={() => playClick()}
                className="after:absolute after:inset-0 focus:outline-none"
              >
                {project.title}
              </Link>
            </h2>

            <div className="relative z-10 flex items-center gap-3 sm:gap-3.5 shrink-0">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => playClick()}
                className="hit inline-flex items-center gap-1 py-0.5 text-[11.5px] sm:text-[12.5px] text-[var(--subtle)] hover:text-[var(--accent)] transition-colors"
              >
                <span>Website</span>
                <ArrowUpRight className="w-3 h-3 opacity-80" />
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => playClick()}
                className="hit inline-flex items-center gap-1 py-0.5 text-[11.5px] sm:text-[12.5px] text-[var(--subtle)] hover:text-[var(--accent)] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 opacity-80" />
              </a>
            </div>
          </div>

          <p className="mt-1 sm:mt-1.5 text-[12.5px] sm:text-[14px] leading-[18.5px] sm:leading-[21px] text-[var(--muted)]">
            {project.tagline}
          </p>
        </motion.article>
      ))}
    </div>
  );
}
