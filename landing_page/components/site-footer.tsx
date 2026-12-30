"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { PROFILE } from "@/data/portfolio";
import { RailCrosshairs } from "@/components/rail-primitives";
import { useSound } from "@/components/sound-provider";

const MOTIVATIONS = ["fun.", "innovation.", "learning.", "collaboration."];

function formatIST() {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

export function SiteFooter() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { playClick } = useSound();
  const [istTime, setIstTime] = useState<string>("");
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    setIstTime(formatIST());
    const timeId = setInterval(() => {
      setIstTime(formatIST());
    }, 30000);
    const wordId = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % MOTIVATIONS.length);
    }, 2200);
    return () => {
      clearInterval(timeId);
      clearInterval(wordId);
    };
  }, []);

  const currentWord = MOTIVATIONS[wordIndex];

  const footerLinks = [
    { label: "Email", href: `mailto:${PROFILE.email}`, external: false },
    { label: "X", href: PROFILE.links.x, external: true },
    { label: "LinkedIn", href: PROFILE.links.linkedin, external: true },
  ];

  return (
    <footer className="mt-auto">
      {/* Signature Closing Tagline Band strictly on About/Home page below Tech Stack */}
      {isHome && (
        <div className="mx-auto max-w-[840px] border-x border-[var(--edge)] screen-line-before px-4 sm:px-5 py-3 sm:py-4 flex items-center justify-center">
          <div className="text-[15px] sm:text-[20px] leading-[1.3] flex flex-wrap items-baseline justify-center gap-x-1.5 sm:gap-x-2">
            <span className="font-pixel">Building systems for</span>
            <span className="relative inline-flex items-baseline overflow-hidden">
              {/* Fixed to widest word so "Building systems for" stays completely rigid */}
              <span
                aria-hidden="true"
                className="font-redaction italic font-normal opacity-0 select-none pointer-events-none whitespace-nowrap"
              >
                collaboration.
              </span>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={currentWord}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="font-redaction italic font-normal text-[var(--accent)] absolute inset-0 flex items-baseline whitespace-nowrap"
                >
                  {currentWord}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
        </div>
      )}

      {/* Copyright, Live Surat IST Time & Footer Links */}
      <div className="relative mx-auto max-w-[840px] border-x border-[var(--edge)] screen-line-before screen-line-after px-4 sm:px-5 py-4 sm:py-6 flex flex-col items-center text-center sm:flex-row sm:justify-between sm:text-left gap-2.5 sm:gap-3">
        <RailCrosshairs />
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 sm:gap-x-2.5 gap-y-1 text-[11.5px] sm:text-[13px] text-[var(--muted)]">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          {istTime && (
            <>
              <span className="text-[var(--subtle)]" aria-hidden="true">
                ·
              </span>
              <span className="text-[11px] sm:text-[12.5px] text-[var(--subtle)] tabular-nums">
                {PROFILE.location} · {istTime} IST
              </span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3.5 sm:gap-5">
          {footerLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
              onClick={() => playClick()}
              className="hit text-[12px] sm:text-[13px] text-[var(--muted)] hover:text-[var(--accent-ink)] transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
      <div className="h-5 mx-auto max-w-[840px] border-x border-[var(--edge)]" />
    </footer>
  );
}
