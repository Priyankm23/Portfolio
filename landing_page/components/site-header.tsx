"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { PROFILE } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";

export function SiteHeader() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const { enabled: soundEnabled, toggleSound, playClick, playToggle } =
    useSound();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isAboutActive =
    pathname === "/" || pathname?.startsWith("/experience/");
  const isProjectsActive =
    pathname === "/projects" ||
    pathname?.startsWith("/projects/") ||
    pathname?.startsWith("/work/");
  const isContribActive = pathname === "/contributions";
  const isDark = !mounted || resolvedTheme === "dark";

  // Global keyboard shortcuts: D (theme), S (sound)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      const key = e.key.toLowerCase();
      if (key === "d") {
        const nextIsDark = !isDark;
        playToggle(nextIsDark);
        setTheme(nextIsDark ? "dark" : "light");
      } else if (key === "s") {
        toggleSound();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDark, playToggle, setTheme, toggleSound]);

  const navItems = [
    { label: "About", href: "/", active: isAboutActive, external: false },
    {
      label: "Projects",
      href: "/projects",
      active: isProjectsActive,
      external: false,
    },
    {
      label: "Contributions",
      href: "/contributions",
      active: isContribActive,
      external: false,
    },
    {
      label: "Resume",
      href: PROFILE.links.resume,
      active: false,
      external: true,
    },
  ];

  const handleThemeToggle = () => {
    const nextIsDark = !isDark;
    playToggle(nextIsDark);
    setTheme(nextIsDark ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-50 -mx-2 sm:-mx-4 px-2 sm:px-4 pointer-events-none">
      <div className="relative z-10 mx-auto max-w-[840px] border-x border-[var(--edge)] px-2.5 sm:px-5 pt-5 pb-2 sm:pt-5 sm:pb-2.5 flex items-center justify-between sm:justify-center gap-1">
        {/* Feathered frosted glass scrim inside rails blending softly over artwork */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -bottom-3 backdrop-blur-[10px] [mask-image:linear-gradient(to_bottom,black_0%,rgba(0,0,0,0.8)_45%,transparent_100%)]"
          style={{
            background:
              "linear-gradient(to bottom, var(--header-from) 0%, var(--header-mid) 52%, transparent 100%)",
          }}
        />
        <nav
          aria-label="Primary navigation"
          className="relative z-10 pointer-events-auto flex items-center gap-1 sm:gap-5"
        >
          {navItems.map((item) => {
            const cls = `relative px-1.5 sm:px-2.5 py-1 text-[11.5px] sm:text-[13.5px] font-medium whitespace-nowrap transition-colors duration-200 ${
              item.active
                ? "text-[var(--heading)]"
                : "text-[var(--muted)] hover:text-[var(--heading)]"
            }`;

            const inner = (
              <>
                <span>{item.label}</span>
                {item.active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-1 sm:inset-x-1.5 bottom-0 h-[2.5px] rounded-full bg-[var(--accent)]"
                  />
                )}
              </>
            );

            if (item.external) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playClick()}
                  className={cls}
                >
                  {inner}
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => playClick()}
                className={cls}
              >
                {inner}
              </Link>
            );
          })}
        </nav>

        <div className="relative sm:absolute z-10 sm:right-6 pointer-events-auto flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? "Mute UI sounds" : "Enable UI sounds"}
            title={
              soundEnabled
                ? "Mute UI sounds (S)"
                : "Enable UI sounds (S)"
            }
            className="hidden sm:flex w-8 h-8 rounded-full border border-[var(--border)] bg-[var(--chip-bg)] hover:bg-[var(--chip-hover)] hover:border-[var(--chip-hover-border)] text-[var(--muted)] hover:text-[var(--heading)] items-center justify-center transition-colors duration-200 cursor-pointer active:scale-95"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={soundEnabled ? "sound-on" : "sound-off"}
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.16 }}
                className="flex items-center justify-center"
              >
                {soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 opacity-60" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={handleThemeToggle}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={
              isDark
                ? "Switch to light mode (D)"
                : "Switch to dark mode (D)"
            }
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[var(--border)] bg-[var(--chip-bg)] hover:bg-[var(--chip-hover)] hover:border-[var(--chip-hover-border)] text-[var(--muted)] hover:text-[var(--heading)] flex items-center justify-center transition-colors duration-200 cursor-pointer active:scale-95"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? "dark-icon" : "light-icon"}
                initial={{ opacity: 0, rotate: -45, scale: 0.75 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.75 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center justify-center"
              >
                {isDark ? (
                  <Sun className="w-3.5 h-3.5" />
                ) : (
                  <Moon className="w-3.5 h-3.5" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>
    </header>
  );
}
