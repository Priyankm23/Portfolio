import { PROJECTS } from "@/data/portfolio";
import { RailCrosshairs, RailSection } from "@/components/rail-primitives";
import { ProjectGrid } from "@/components/project-grid";

export default function ProjectsPage() {
  return (
    <div>
      <div
        className="h-3 mx-auto max-w-[840px] border-x border-[var(--edge)]"
        aria-hidden="true"
      />

      <RailSection className="relative screen-line-before px-4 sm:px-5 pt-5 pb-7 sm:pt-6 sm:pb-8">
        <RailCrosshairs position="top" />
        <div className="mb-4 sm:mb-5">
          <h1 className="font-pixel text-[19px] sm:text-[26px] leading-tight text-[var(--ink)] inline-flex items-baseline gap-2">
            <span>Selected</span>
            <span className="font-redaction italic font-normal text-[var(--accent)]">
              Projects
            </span>
          </h1>
          <p className="mt-1 sm:mt-1.5 text-[12.5px] sm:text-[14px] leading-[18.5px] sm:leading-[21px] text-[var(--muted)]">
            Backend systems, distributed APIs, and real-time platforms. Open any project for screenshots, architecture notes, and benchmarks.
          </p>
        </div>

        <ProjectGrid projects={PROJECTS} />
      </RailSection>
    </div>
  );
}
