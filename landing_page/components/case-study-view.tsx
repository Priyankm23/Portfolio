"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Github, Globe } from "lucide-react";
import { ProjectCaseStudy } from "@/data/portfolio";
import {
  RailCrosshairs,
  RailSection,
} from "@/components/rail-primitives";
import { RevealSection } from "@/components/reveal-section";
import { useSound } from "@/components/sound-provider";

export function CaseStudyView({
  project,
  nextProject,
}: {
  project: ProjectCaseStudy;
  nextProject: ProjectCaseStudy;
}) {
  const { playClick } = useSound();

  return (
    <div>
      <div
        className="h-3 mx-auto max-w-[840px] border-x border-[var(--edge)]"
        aria-hidden="true"
      />

      <RailSection className="relative screen-line-before px-4 sm:px-5 pt-6 pb-9 sm:pt-6 sm:pb-10">
        <RailCrosshairs position="top" />
        <Link
          href="/projects"
          onClick={() => playClick()}
          className="hit inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to projects
        </Link>

        {/* Meta pill & date */}
        <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2 text-[11.5px] sm:text-[12.5px] text-[var(--muted)]">
          <span className="px-2 sm:px-2.5 py-0.5 rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--body)] font-medium">
            {project.domain}
          </span>
          <span className="text-[var(--subtle)]">·</span>
          <span>{project.dates}</span>
        </div>

        {/* Title & tagline */}
        <h1 className="mt-2 sm:mt-2.5 font-pixel text-[19px] sm:text-[28px] leading-tight text-[var(--heading)]">
          {project.title}
        </h1>
        <p className="mt-1.5 text-[12.5px] sm:text-[14.5px] leading-[19px] sm:leading-[22px] text-[var(--muted)]">
          {project.tagline}
        </p>

        {/* Double-framed Hero Screenshot — shown only on dedicated project page */}
        <div className="mt-4 sm:mt-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-1 sm:p-1.5">
          <div className="relative aspect-[16/9] sm:aspect-[1200/630] w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] select-none">
            <img
              src={project.screenshot}
              alt={`${project.title} preview`}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Outlined Action Buttons */}
        <div className="mt-3.5 sm:mt-4 flex flex-wrap items-center gap-2">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => playClick()}
            className="inline-flex items-center gap-1.5 h-7 sm:h-8 px-2.5 sm:px-3 rounded-lg border border-[var(--border)] bg-[var(--chip-bg)] hover:bg-[var(--chip-hover)] hover:border-[var(--chip-hover-border)] text-[12px] sm:text-[13px] font-medium text-[var(--body)] hover:text-[var(--heading)] transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-[var(--muted)]" />
            <span>Website</span>
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => playClick()}
            className="inline-flex items-center gap-1.5 h-7 sm:h-8 px-2.5 sm:px-3 rounded-lg border border-[var(--border)] bg-[var(--chip-bg)] hover:bg-[var(--chip-hover)] hover:border-[var(--chip-hover-border)] text-[12px] sm:text-[13px] font-medium text-[var(--body)] hover:text-[var(--heading)] transition-colors"
          >
            <Github className="w-3.5 h-3.5 text-[var(--muted)]" />
            <span>GitHub</span>
          </a>
        </div>
      {/* Single-column case study flow (no lines between sections) */}
      <div className="mt-8 sm:mt-9 space-y-7 sm:space-y-8">
        {/* Overview */}
        <section>
          <h2 className="text-[14px] sm:text-[16.5px] font-semibold text-[var(--heading)]">
            Overview
          </h2>
          <div className="mt-2 sm:mt-2.5 space-y-2.5 sm:space-y-3 text-[12.5px] sm:text-[14px] leading-[19px] sm:leading-[22px] text-[var(--muted)]">
            {project.overviewParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </section>

        {/* Highlights */}
        <RevealSection>
          <section>
            <h2 className="text-[14px] sm:text-[16.5px] font-semibold text-[var(--heading)]">
              Highlights
            </h2>
            <ul className="mt-2.5 sm:mt-3 space-y-2 sm:space-y-2.5 text-[12.5px] sm:text-[14px] leading-[19px] sm:leading-[21.5px] text-[var(--muted)]">
              {project.highlights.map((item) => (
                <li key={item.title} className="flex items-start gap-2.5 sm:gap-3">
                  <span
                    aria-hidden="true"
                    className="w-1 h-1 min-w-[4px] min-h-[4px] rounded-full bg-[var(--subtle)] mt-[7.5px] sm:mt-[9px] shrink-0"
                  />
                  <span>
                    <strong className="font-medium text-[var(--heading)]">
                      {item.title}:
                    </strong>{" "}
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </RevealSection>

        {/* How it works */}
        <RevealSection>
          <section>
            <h2 className="text-[14px] sm:text-[16.5px] font-semibold text-[var(--heading)]">
              How it works
            </h2>
            <ol className="mt-2.5 sm:mt-3 space-y-2 sm:space-y-2.5 text-[12.5px] sm:text-[14px] leading-[19px] sm:leading-[21.5px] text-[var(--muted)]">
              {project.howItWorks.map((step, idx) => (
                <li key={idx} className="flex items-baseline gap-2.5 sm:gap-3">
                  <span className="w-4 shrink-0 text-[11.5px] sm:text-[12.5px] font-medium tabular-nums text-[var(--subtle)]">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </RevealSection>

        {/* Benchmarks */}
        <RevealSection>
          <section>
            <h2 className="text-[14px] sm:text-[16.5px] font-semibold text-[var(--heading)]">
              Benchmarks
            </h2>
            <dl className="mt-2.5 sm:mt-3 space-y-2 sm:space-y-2.5 text-[12.5px] sm:text-[14px] leading-[19px] sm:leading-[21.5px]">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="grid grid-cols-[105px_1fr] sm:grid-cols-[140px_1fr] gap-2.5 sm:gap-4 items-baseline"
                >
                  <dt className="font-medium tabular-nums text-[var(--heading)]">
                    {metric.value}
                  </dt>
                  <dd className="text-[var(--muted)]">{metric.label}</dd>
                </div>
              ))}
            </dl>
          </section>
        </RevealSection>

        {/* Tech stack */}
        <RevealSection>
          <section>
            <h2 className="text-[14px] sm:text-[16.5px] font-semibold text-[var(--heading)]">
              Tech stack
            </h2>
            <p className="mt-2 sm:mt-2.5 text-[12.5px] sm:text-[14px] leading-[19px] sm:leading-[22px] text-[var(--muted)]">
              {project.tags.join(" / ")}
            </p>
          </section>
        </RevealSection>

        {/* Project Navigation */}
        <nav
          aria-label="Project navigation"
          className="pt-3 sm:pt-4 flex items-center justify-between gap-4"
        >
          <Link
            href="/projects"
            onClick={() => playClick()}
            className="hit inline-flex items-center gap-1.5 text-[12.5px] sm:text-[13.5px] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All projects
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            onClick={() => playClick()}
            className="hit inline-flex items-center gap-1.5 text-[12.5px] sm:text-[13.5px] font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
          >
            <span>Next: {nextProject.title}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </nav>
      </div>
      </RailSection>
    </div>
  );
}
