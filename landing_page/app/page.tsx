import {
  HatchDivider,
  RailCrosshairs,
  RailSection,
} from "@/components/rail-primitives";
import { HeroSection } from "@/components/hero-section";
import { ExperienceList } from "@/components/experience-list";
import { TechStackSection } from "@/components/tech-stack-section";
import { RevealSection } from "@/components/reveal-section";

export default function HomePage() {
  return (
    <div>
      {/* Top rail bridge to viewport edge matching footer */}
      <div
        className="h-3 mx-auto max-w-[840px] border-x border-[var(--edge)]"
        aria-hidden="true"
      />

      {/* Hero Intro */}
      <RailSection className="relative screen-line-before px-4 sm:px-5 pt-5 pb-6 sm:pt-8 sm:pb-10">
        <RailCrosshairs position="top" />
        <HeroSection />
      </RailSection>

      <HatchDivider />

      {/* About Section — Concise Philosophy Hook */}
      <RailSection id="about" className="px-4 sm:px-5 py-5 sm:py-10">
        <RevealSection>
          <h2 className="font-pixel text-[18px] sm:text-[24px] leading-tight text-[var(--ink)] inline-flex items-baseline gap-2">
            <span>About</span>
            <span className="font-redaction italic font-normal text-[var(--accent)]">
              Me
            </span>
          </h2>

          <p className="mt-2.5 sm:mt-3 text-[12.5px] sm:text-[14px] leading-[19.5px] sm:leading-[22px] text-[var(--muted)]">
            4th-year B.Tech IT student working on getting architecture decisions and system design right. With AI generating code faster than anyone can type, I care less about memorizing syntax and more about understanding why a system is built the way it is—finding bottlenecks, testing under load, and refining earlier work as my thinking sharpens. Everything here is a snapshot of what I was trying to figure out at the time—still learning, still building.
          </p>
        </RevealSection>
      </RailSection>

      <HatchDivider />

      {/* Work Experience — Collapsible Open Rows with Company Logos */}
      <RailSection id="experience" className="px-4 sm:px-5 py-5 sm:py-10">
        <RevealSection>
          <div className="mb-2 sm:mb-3">
            <h2 className="font-pixel text-[18px] sm:text-[24px] leading-tight text-[var(--ink)] inline-flex items-baseline gap-2">
              <span>Work</span>
              <span className="font-redaction italic font-normal text-[var(--accent)]">
                Experience
              </span>
            </h2>
          </div>

          <ExperienceList />
        </RevealSection>
      </RailSection>

      <HatchDivider />

      {/* Tech Stack Section on Home — Clean Borderless 3-Column Directory */}
      <RailSection id="stack" className="px-4 sm:px-5 py-5 sm:py-10">
        <RevealSection>
          <div className="mb-3.5 sm:mb-5">
            <h2 className="font-pixel text-[18px] sm:text-[24px] leading-tight text-[var(--ink)] inline-flex flex-wrap items-baseline gap-x-2">
              <span>Tech Stack</span>
              <span className="font-redaction italic font-normal text-[var(--accent)]">
                I Work With
              </span>
            </h2>
            <p className="mt-1 sm:mt-1.5 text-[12.5px] sm:text-[13.5px] leading-[18.5px] sm:leading-[20px] text-[var(--muted)]">
              Languages, databases, and infrastructure tools I use to design, benchmark, and ship backend systems.
            </p>
          </div>

          <TechStackSection />
        </RevealSection>
      </RailSection>
    </div>
  );
}
