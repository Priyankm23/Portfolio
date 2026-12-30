"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Github,
  GitMerge,
  GitPullRequest,
  GitPullRequestClosed,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { GitHubCalendar } from "react-github-calendar";
import { useTheme } from "next-themes";
import { OPEN_SOURCE_PRS, OpenSourcePR, PROFILE } from "@/data/portfolio";
import {
  HatchDivider,
  RailCrosshairs,
  RailSection,
} from "@/components/rail-primitives";
import { useSound } from "@/components/sound-provider";

type PlatformFilter = "All" | "KDE" | "GNOME" | "GitHub";

const FILTERS: PlatformFilter[] = ["All", "KDE", "GNOME", "GitHub"];
const ALLOWED_GITHUB_ORGS = new Set([
  "taskforcesh",
  "creativecommons",
  "omegaup",
]);

const GITHUB_CALENDAR_THEME = {
  light: ["#eef2f6", "#b3d0e6", "#76aad0", "#3a87bb", "#0369a1"],
  dark: [
    "#1a1a22",
    "rgba(167, 199, 231, 0.25)",
    "rgba(167, 199, 231, 0.48)",
    "rgba(167, 199, 231, 0.74)",
    "#A7C7E7",
  ],
};

function statusPillClass(pr: OpenSourcePR) {
  if (pr.status === "Merged") {
    // Same border as Open pill; text/icon colored purple (GitHub) or portfolio accent blue (GitLab)
    if (pr.platform === "GitHub") {
      return "bg-transparent text-purple-600 dark:text-purple-400 border border-[var(--border)]";
    }
    return "bg-transparent text-[var(--accent)] border border-[var(--border)]";
  }
  if (pr.status === "Open") {
    return "bg-transparent text-[var(--body)] border border-[var(--border)]";
  }
  return "bg-transparent text-[var(--subtle)] border border-[var(--border)]";
}

function StatusIcon({ status }: { status: OpenSourcePR["status"] }) {
  if (status === "Merged") return <GitMerge className="w-3 h-3 shrink-0" />;
  if (status === "Open") return <GitPullRequest className="w-3 h-3 shrink-0" />;
  return <GitPullRequestClosed className="w-3 h-3 shrink-0" />;
}

function GitLabIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-3.5 h-3.5 text-[var(--accent)]"
      aria-hidden="true"
    >
      <path d="m22 13.29-3.33-10a.42.42 0 0 0-.14-.18.38.38 0 0 0-.22-.11.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18l-2.26 6.67H8.32L6.1 3.26a.42.42 0 0 0-.1-.18.38.38 0 0 0-.26-.08.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18L2 13.29a.74.74 0 0 0 .27.83L12 21l9.69-6.88a.71.71 0 0 0 .31-.83Z" />
    </svg>
  );
}

function formatShortDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export default function ContributionsPage() {
  const [filter, setFilter] = useState<PlatformFilter>("All");
  const [prs, setPrs] = useState<OpenSourcePR[]>(OPEN_SOURCE_PRS);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();
  const { playClick } = useSound();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let active = true;

    const syncLive = async () => {
      const mergedMap = new Map<string, OpenSourcePR>();
      for (const item of OPEN_SOURCE_PRS) {
        mergedMap.set(item.url, item);
      }

      // 1. KDE Invent
      try {
        const kdeUsers = await fetch(
          `https://invent.kde.org/api/v4/users?username=${PROFILE.kdeUsername}`
        ).then((r) => (r.ok ? r.json() : []));
        const kdeId = Array.isArray(kdeUsers) ? kdeUsers[0]?.id : undefined;
        if (kdeId) {
          const kdeMRs = await fetch(
            `https://invent.kde.org/api/v4/merge_requests?scope=all&author_id=${kdeId}&per_page=50`
          ).then((r) => (r.ok ? r.json() : []));
          if (Array.isArray(kdeMRs)) {
            for (const mr of kdeMRs) {
              const repo =
                typeof mr.references?.full === "string"
                  ? mr.references.full.split("!")[0]
                  : "kde";
              mergedMap.set(mr.web_url, {
                id: `kde-${mr.id}`,
                platform: "KDE",
                repo,
                ref: `!${mr.iid}`,
                title: mr.title,
                status:
                  mr.state === "merged"
                    ? "Merged"
                    : mr.state === "opened"
                    ? "Open"
                    : "Closed",
                date: formatShortDate(mr.created_at),
                isoDate: mr.created_at.slice(0, 10),
                url: mr.web_url,
              });
            }
          }
        }
      } catch {
        // Keep seeded KDE list
      }

      // 2. GNOME Maps
      try {
        const gnomeMRs = await fetch(
          `https://gitlab.gnome.org/api/v4/projects/GNOME%2Fgnome-maps/merge_requests?scope=all&author_username=${PROFILE.gnomeUsername}&per_page=50`,
          { headers: { Accept: "application/json" } }
        ).then((r) => (r.ok ? r.json() : []));
        if (Array.isArray(gnomeMRs)) {
          for (const mr of gnomeMRs) {
            mergedMap.set(mr.web_url, {
              id: `gnome-${mr.id}`,
              platform: "GNOME",
              repo: "GNOME/gnome-maps",
              ref: `!${mr.iid}`,
              title: mr.title,
              status:
                mr.state === "merged"
                  ? "Merged"
                  : mr.state === "opened"
                  ? "Open"
                  : "Closed",
              date: formatShortDate(mr.created_at),
              isoDate: mr.created_at.slice(0, 10),
              url: mr.web_url,
            });
          }
        }
      } catch {
        // Keep seeded GNOME Maps list
      }

      // 3. GitHub (BullMQ, Creative Commons Quantifying, omegaUp)
      try {
        const ghRes = await fetch(
          `https://api.github.com/search/issues?q=author:${PROFILE.githubUsername}+type:pr&sort=created&order=desc&per_page=30`
        ).then((r) => (r.ok ? r.json() : null));
        if (Array.isArray(ghRes?.items)) {
          for (const item of ghRes.items) {
            const fullRepo =
              typeof item.repository_url === "string"
                ? item.repository_url.split("/repos/")[1] || ""
                : "";
            const owner = fullRepo.split("/")[0]?.toLowerCase() || "";
            if (!ALLOWED_GITHUB_ORGS.has(owner)) continue;

            const isMerged = Boolean(item.pull_request?.merged_at);
            mergedMap.set(item.html_url, {
              id: `gh-${item.id}`,
              platform: "GitHub",
              repo: fullRepo,
              ref: `#${item.number}`,
              title: item.title,
              status: isMerged
                ? "Merged"
                : item.state === "open"
                ? "Open"
                : "Closed",
              date: formatShortDate(item.created_at),
              isoDate: item.created_at.slice(0, 10),
              url: item.html_url,
            });
          }
        }
      } catch {
        // Keep seeded GitHub list
      }

      if (active) {
        const sorted = Array.from(mergedMap.values()).sort((a, b) =>
          b.isoDate.localeCompare(a.isoDate)
        );
        setPrs(sorted);
      }
    };

    syncLive();
    return () => {
      active = false;
    };
  }, []);

  const visible =
    filter === "All" ? prs : prs.filter((p) => p.platform === filter);
  const isDark = !mounted || resolvedTheme === "dark";

  const activityLinks = [
    {
      label: "KDE Invent",
      href: PROFILE.links.kde,
      icon: <GitLabIcon />,
    },
    {
      label: "GNOME GitLab",
      href: PROFILE.links.gnome,
      icon: <GitLabIcon />,
    },
    {
      label: "GitHub",
      href: PROFILE.links.github,
      icon: <Github className="w-3.5 h-3.5 text-[var(--accent)]" />,
    },
  ];

  return (
    <div>
      <div
        className="h-3 mx-auto max-w-[840px] border-x border-[var(--edge)]"
        aria-hidden="true"
      />

      <RailSection className="relative screen-line-before px-4 sm:px-5 pt-6 pb-7 sm:pt-6 sm:pb-7">
        <RailCrosshairs position="top" />
        <h1 className="font-pixel text-[19px] sm:text-[26px] leading-tight text-[var(--ink)] inline-flex flex-wrap items-baseline gap-x-2">
          <span>Open Source</span>
          <span className="font-redaction italic font-normal text-[var(--accent)]">
            Contributions
          </span>
        </h1>
        <p className="mt-1 sm:mt-1.5 text-[12.5px] sm:text-[14px] leading-[18.5px] sm:leading-[21px] text-[var(--muted)]">
          Upstream pull requests and merge requests across KDE, GNOME Maps, BullMQ, Creative Commons, and omegaUp.
        </p>

        {/* Inline Platform Links matching Home / About */}
        <div className="mt-3 sm:mt-3.5 flex flex-wrap items-center gap-x-3.5 sm:gap-x-5 gap-y-1.5">
          {activityLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              onClick={() => playClick()}
              className="hit group inline-flex items-center gap-1.5 text-[12px] sm:text-[13.5px] font-medium text-[var(--body)] hover:text-[var(--accent)] active:scale-[0.97] transition-all duration-200"
            >
              <span className="transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6">
                {item.icon}
              </span>
              <span>{item.label}</span>
              <ArrowUpRight className="w-3 h-3 text-[var(--subtle)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </a>
          ))}
        </div>
      </RailSection>

      <HatchDivider />

      {/* GitHub Contribution Heatmap */}
      <RailSection className="px-4 sm:px-5 py-6">
        <div className="flex items-baseline justify-between gap-3 mb-3">
          <h2 className="text-[13.5px] sm:text-[15.5px] font-semibold text-[var(--heading)]">
            GitHub Activity
          </h2>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            onClick={() => playClick()}
            className="text-[11.5px] sm:text-[12px] text-[var(--subtle)] hover:text-[var(--accent)] transition-colors"
          >
            @{PROFILE.githubUsername}
          </a>
        </div>

        <div className="overflow-x-auto pb-1 [&_article]:max-w-full [&_svg]:max-w-none text-[var(--muted)]">
          {mounted ? (
            <GitHubCalendar
              username={PROFILE.githubUsername}
              blockSize={11}
              blockMargin={3}
              blockRadius={2}
              fontSize={12}
              colorScheme={isDark ? "dark" : "light"}
              theme={GITHUB_CALENDAR_THEME}
            />
          ) : (
            <div
              className="h-[136px] w-full rounded-lg bg-[var(--card)]/50 animate-pulse"
              aria-hidden="true"
            />
          )}
        </div>
      </RailSection>

      <HatchDivider />

      {/* Filter Bar + PR List */}
      <RailSection className="px-4 sm:px-5 py-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2.5 border-b border-[var(--edge)]">
          <div className="flex flex-wrap items-center gap-3.5 sm:gap-5">
            {FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    playClick();
                    setFilter(tab);
                  }}
                  className={`relative pb-1.5 text-[12px] sm:text-[13.5px] font-medium transition-colors duration-200 cursor-pointer ${
                    active
                      ? "text-[var(--heading)]"
                      : "text-[var(--muted)] hover:text-[var(--heading)]"
                  }`}
                >
                  <span>{tab}</span>
                  {active && (
                    <motion.span
                      layoutId="contrib-filter-underline"
                      transition={{
                        type: "spring",
                        stiffness: 460,
                        damping: 34,
                      }}
                      className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[var(--accent)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <span className="text-[11px] sm:text-[12px] text-[var(--subtle)]">
            {visible.length} entries
          </span>
        </div>

        <ol className="divide-y divide-[var(--edge)]">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((pr) => (
              <motion.li
                key={pr.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playClick()}
                  className="group grid grid-cols-1 sm:grid-cols-[112px_1fr_auto] items-baseline gap-1.5 sm:gap-4 py-3 sm:py-3.5 hover:bg-[var(--card)] -mx-2 px-2 rounded-lg transition-colors duration-200"
                >
                  <div className="flex items-center gap-1.5 sm:flex-col sm:items-start sm:gap-0.5">
                    <span className="text-[11.5px] sm:text-[13px] text-[var(--muted)]">
                      {pr.date}
                    </span>
                    <span
                      aria-hidden="true"
                      className="sm:hidden text-[11px] text-[var(--subtle)]"
                    >
                      ·
                    </span>
                    <span className="text-[11px] sm:text-[11.5px] text-[var(--subtle)]">
                      {pr.platform}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <p className="text-[12.5px] sm:text-[14px] font-medium leading-[18.5px] sm:leading-[20.5px] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                      {pr.title}
                    </p>
                    <span className="hidden sm:inline-block text-[11.5px] text-[var(--subtle)] mt-0.5">
                      {pr.repo} {pr.ref}
                    </span>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 pt-0.5 sm:pt-0 min-w-0">
                    <span className="sm:hidden text-[11px] text-[var(--subtle)] truncate">
                      {pr.repo} {pr.ref}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] sm:text-[11.5px] font-medium px-2 py-0.5 rounded-full ${statusPillClass(
                          pr
                        )}`}
                      >
                        <StatusIcon status={pr.status} />
                        {pr.status}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--subtle)] group-hover:text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </a>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </RailSection>
    </div>
  );
}
