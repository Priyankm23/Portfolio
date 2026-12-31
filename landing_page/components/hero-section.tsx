"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { PROFILE } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { VisitorCounter } from "@/components/visitor-counter";

const DESIGNATIONS = ["Backend Developer", "Open Source Contributor"];

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-3.5 h-3.5 text-[var(--accent)]"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const { playClick } = useSound();

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % DESIGNATIONS.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const currentRole = DESIGNATIONS[roleIndex];

  const heroLinks = [
    {
      label: "X",
      href: PROFILE.links.x,
      icon: <XIcon />,
    },
    {
      label: "GitHub",
      href: PROFILE.links.github,
      icon: <Github className="w-3.5 h-3.5 text-[var(--accent)]" />,
    },
    {
      label: "LinkedIn",
      href: PROFILE.links.linkedin,
      icon: <Linkedin className="w-3.5 h-3.5 text-[var(--accent)]" />,
    },
    {
      label: "Email",
      href: `mailto:${PROFILE.email}`,
      icon: <Mail className="w-3.5 h-3.5 text-[var(--accent)]" />,
    },
  ];

  return (
    <div className="min-w-0">
      {/* Top Hero Row: Portrait + Name/Role beside it on mobile; spans left rail column on desktop */}
      <div
        className="rise grid grid-cols-[auto_1fr] sm:grid-rows-[auto_1fr] items-center sm:items-start gap-x-3.5 gap-y-3.5 sm:gap-x-5 sm:gap-y-1.5"
        style={{ "--d": "0s" } as React.CSSProperties}
      >
        <div className="group w-[76px] h-[76px] sm:w-[96px] sm:h-[96px] sm:row-span-2 rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden shrink-0">
          <img
            src="/portrait.jpg"
            alt={PROFILE.name}
            className="w-full h-full object-cover scale-[1.52] origin-[48%_48%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.58]"
          />
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
            <h1 className="display text-[var(--heading)]">
              {PROFILE.name}
            </h1>
            <VisitorCounter />
          </div>

          {/* Animated Designation Cycler: Backend Developer / Open Source Contributor */}
          <div className="mt-1 sm:mt-1.5 text-[13.5px] sm:text-[15px] leading-[1.3] relative h-[19px] sm:h-[20px] overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={currentRole}
                initial={{ y: 12, opacity: 0, filter: "blur(3px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: -12, opacity: 0, filter: "blur(3px)" }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block font-medium text-[var(--accent)] whitespace-nowrap"
              >
                {currentRole}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <div className="col-span-2 sm:col-span-1 sm:col-start-2 min-w-0">
          {/* Concise overview */}
          <p className="text-[13px] sm:text-[14px] leading-[20px] sm:leading-[21px] text-[var(--muted)]">
            Engineering thoughtful software, turning complex problems into reliable products, and contributing to open-source tools people use every day.
          </p>

          {/* Inline Social Links */}
          <div className="mt-3 flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5">
            {heroLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                onClick={() => playClick()}
                className="hit group inline-flex items-center gap-1.5 text-[12.5px] sm:text-[13.5px] font-medium text-[var(--body)] hover:text-[var(--accent)] active:scale-[0.97] transition-all duration-200"
              >
                <span className="transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6">
                  {item.icon}
                </span>
                <span>{item.label}</span>
                <ArrowUpRight className="w-3 h-3 text-[var(--subtle)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
