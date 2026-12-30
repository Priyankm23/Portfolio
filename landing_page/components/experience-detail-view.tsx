"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Globe, Linkedin } from "lucide-react";
import { ExperienceItem } from "@/data/portfolio";
import {
  HatchDivider,
  RailCrosshairs,
  RailSection,
} from "@/components/rail-primitives";
import { RevealSection } from "@/components/reveal-section";
import { useSound } from "@/components/sound-provider";

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-3.5 h-3.5 text-[var(--muted)]"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function ExperienceDetailView({
  exp,
  nextExp,
}: {
  exp: ExperienceItem;
  nextExp: ExperienceItem;
}) {
  const { playClick } = useSound();

  const socialButtons = [
    exp.companyLinks?.website
      ? {
          label: "Website",
          href: exp.companyLinks.website,
          icon: <Globe className="w-3.5 h-3.5 text-[var(--muted)]" />,
        }
      : null,
    exp.companyLinks?.linkedin
      ? {
          label: "LinkedIn",
          href: exp.companyLinks.linkedin,
          icon: <Linkedin className="w-3.5 h-3.5 text-[var(--muted)]" />,
        }
      : null,
    exp.companyLinks?.x
      ? {
          label: "X",
          href: exp.companyLinks.x,
          icon: <XIcon />,
        }
      : null,
  ].filter(Boolean) as {
    label: string;
    href: string;
    icon: React.ReactNode;
  }[];

  return (
    <div>
      <div
        className="h-3 mx-auto max-w-[840px] border-x border-[var(--edge)]"
        aria-hidden="true"
      />

      <RailSection className="relative screen-line-before px-4 sm:px-5 pt-5 pb-6 sm:pt-6 sm:pb-8">
        <RailCrosshairs position="top" />
        <Link
          href="/#experience"
          onClick={() => playClick()}
          className="hit inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to experience
        </Link>

        <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2 text-[11.5px] sm:text-[12.5px] text-[var(--muted)]">
          <span className="px-2 sm:px-2.5 py-0.5 rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--body)] font-medium">
            {exp.domain}
          </span>
          <span className="text-[var(--subtle)]">·</span>
          <span>{exp.dates}</span>
          <span className="text-[var(--subtle)]">·</span>
          <span>{exp.location}</span>
        </div>

        <div className="mt-3.5 sm:mt-4 flex items-start gap-3.5 sm:gap-4">
          <div className="mt-0.5 w-12 h-12 sm:w-16 sm:h-16 rounded-xl border border-[var(--border)] bg-white flex items-center justify-center shrink-0 overflow-hidden">
            {exp.logoUrl ? (
              <img
                src={exp.logoUrl}
                alt={`${exp.company} logo`}
                className="w-full h-full object-contain p-1"
              />
            ) : (
              <span className="font-pixel text-[13px] sm:text-[14px] text-[var(--muted)]">
                {exp.logoInitials}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <h1 className="font-pixel text-[18px] sm:text-[26px] leading-tight text-[var(--heading)]">
              {exp.role}
            </h1>
            <p className="mt-0.5 text-[12.5px] sm:text-[14px] font-medium text-[var(--accent)]">
              {exp.company}
            </p>
          </div>
        </div>

        <p className="mt-3.5 sm:mt-4 text-[12.5px] sm:text-[14.5px] leading-[19.5px] sm:leading-[22.5px] text-[var(--muted)]">
          {exp.companyOverview}
        </p>

        {socialButtons.length > 0 && (
          <div className="mt-3.5 sm:mt-4 flex flex-wrap items-center gap-2">
            {socialButtons.map((btn) => (
              <a
                key={btn.label}
                href={btn.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => playClick()}
                className="inline-flex items-center gap-1.5 h-7 sm:h-8 px-2.5 sm:px-3 rounded-lg border border-[var(--border)] bg-[var(--chip-bg)] hover:bg-[var(--chip-hover)] hover:border-[var(--chip-hover-border)] text-[12px] sm:text-[13px] font-medium text-[var(--body)] hover:text-[var(--heading)] transition-colors"
              >
                {btn.icon}
                <span>{btn.label}</span>
              </a>
            ))}
          </div>
        )}
      </RailSection>

      <HatchDivider />

      <RailSection className="px-4 sm:px-5 py-5 sm:py-8 space-y-6 sm:space-y-7">
        {/* Highlights with clean grey bullets */}
        <RevealSection>
          <section>
            <h2 className="text-[14px] sm:text-[16.5px] font-semibold text-[var(--heading)]">
              Highlights
            </h2>
            <ul className="mt-2.5 sm:mt-3.5 space-y-2.5 sm:space-y-3 text-[12.5px] sm:text-[14px] leading-[19px] sm:leading-[21.5px] text-[var(--muted)]">
              {exp.highlights.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 sm:gap-3">
                  <span
                    aria-hidden="true"
                    className="w-1 h-1 min-w-[4px] min-h-[4px] rounded-full bg-[var(--subtle)] mt-[7.5px] sm:mt-[9px] shrink-0"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </section>
        </RevealSection>

        {/* Tech Stack — shown when disclosed */}
        {exp.stack.length > 0 && (
          <RevealSection>
            <section className="pt-5 sm:pt-6 border-t border-[var(--edge)]">
              <h2 className="text-[14px] sm:text-[16.5px] font-semibold text-[var(--heading)]">
                Tech stack
              </h2>
              <p className="mt-2 sm:mt-2.5 text-[12.5px] sm:text-[14px] leading-[19px] sm:leading-[22px] text-[var(--muted)]">
                {exp.stack.join(" / ")}
              </p>
            </section>
          </RevealSection>
        )}

        <nav
          aria-label="Experience navigation"
          className="pt-5 sm:pt-6 border-t border-[var(--edge)] flex items-center justify-between gap-4"
        >
          <Link
            href="/#experience"
            onClick={() => playClick()}
            className="hit inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All experience
          </Link>

          <Link
            href={`/experience/${nextExp.id}`}
            onClick={() => playClick()}
            className="hit inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
          >
            <span>Next: {nextExp.company}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </nav>
      </RailSection>
    </div>
  );
}
