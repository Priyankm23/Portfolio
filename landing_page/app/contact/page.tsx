import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { RailCrosshairs, RailSection } from "@/components/rail-primitives";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: `Contact — ${PROFILE.name}`,
  description:
    "Get in touch with Priyank Moradiya for freelance projects, engineering roles or internships, or questions about my work.",
};

export default function ContactPage() {
  return (
    <div>
      <div
        className="h-1.5 mx-auto max-w-[840px] border-x border-[var(--edge)]"
        aria-hidden="true"
      />

      <RailSection className="relative screen-line-before px-4 sm:px-5 pt-6 pb-8 sm:pt-7 sm:pb-10">
        <RailCrosshairs position="top" />

        <h1 className="font-pixel text-[20px] sm:text-[26px] leading-tight text-[var(--ink)] inline-flex items-baseline gap-2">
          <span>Get in</span>
          <span className="font-redaction italic font-normal text-[var(--accent)]">
            Touch
          </span>
        </h1>
        <p className="mt-1.5 text-[13px] sm:text-[14px] leading-[20px] sm:leading-[21px] text-[var(--muted)]">
          I&apos;m {PROFILE.name}, a final-year IT student and backend developer based in Surat, India. Feel free to reach out for freelance work, roles or internships, or if you have questions about my projects or what I work on.
        </p>

        <ContactForm />

        <div className="mt-7 space-y-3 text-[13px] sm:text-[13.5px] leading-[20.5px] sm:leading-[21.5px] text-[var(--muted)]">
          <p>
            For freelance work, feel free to share what you&apos;re looking to build, a rough timeline, or a quick brief. If you have any doubts about one of my projects or simply want to know more about my work, I&apos;m always happy to chat.
          </p>
          <p>
            If you&apos;re reaching out about a role or internship, I&apos;d be glad to hear a bit about the work, the location or time zone, and how I might be able to help.
          </p>
          <p>
            Prefer direct email? Write to{" "}
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-medium text-[var(--accent)] hover:underline underline-offset-4"
            >
              <Mail
                className="inline-block w-3.5 h-3.5 align-[-0.18em] mr-1 shrink-0"
                aria-hidden="true"
              />
              {PROFILE.email}
            </a>
            .
          </p>
        </div>
      </RailSection>
    </div>
  );
}
