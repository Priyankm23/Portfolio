"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";

export function ExperienceList() {
  const { playClick } = useSound();

  return (
    <div className="space-y-2 sm:space-y-1.5">
      {EXPERIENCE.map((exp) => (
        <Link
          key={exp.id}
          href={`/experience/${exp.id}`}
          onClick={() => playClick()}
          className="group flex items-start sm:items-center justify-between gap-4 py-2.5 sm:py-3 -mx-2 px-2 rounded-xl hover:bg-[var(--card)] transition-colors duration-200"
        >
          <div className="min-w-0">
            <div className="text-[14.5px] sm:text-[15.5px] font-medium leading-snug text-[var(--heading)] group-hover:text-[var(--accent)] transition-colors sm:truncate">
              {exp.company}
            </div>
            <div className="text-[12.5px] sm:text-[13px] leading-snug text-[var(--muted)] sm:truncate mt-0.5 sm:mt-0">
              {exp.role}
              {exp.department ? ` · ${exp.department}` : ""}
            </div>
            {/* Mobile date/location line */}
            <div className="sm:hidden mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[11.5px] text-[var(--subtle)]">
              <span>{exp.dates}</span>
              <span>·</span>
              <span>{exp.location}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 pt-1 sm:pt-0">
            <div className="text-right hidden sm:block">
              <div className="text-[13px] font-medium text-[var(--ink)]">
                {exp.dates}
              </div>
              <div className="text-[11.5px] text-[var(--subtle)]">
                {exp.location}
              </div>
            </div>

            <ArrowUpRight className="w-4 h-4 text-[var(--subtle)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0" />
          </div>
        </Link>
      ))}
    </div>
  );
}
