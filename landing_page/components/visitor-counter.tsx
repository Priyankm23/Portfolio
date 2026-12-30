"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

const SESSION_KEY = "portfolio-visited-v1";

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    const loadVisitors = async () => {
      try {
        let alreadyVisited = false;
        try {
          alreadyVisited = window.sessionStorage.getItem(SESSION_KEY) === "1";
        } catch {
          // Ignore storage restrictions
        }

        const res = await fetch("/api/visitors", {
          method: alreadyVisited ? "GET" : "POST",
          cache: "no-store",
        });

        if (!res.ok) return;
        const data = (await res.json()) as { count?: number };

        if (active && typeof data.count === "number") {
          setCount(data.count);
          if (!alreadyVisited) {
            try {
              window.sessionStorage.setItem(SESSION_KEY, "1");
            } catch {
              // Ignore storage restrictions
            }
          }
        }
      } catch {
        // Keep clean when offline
      }
    };

    loadVisitors();
    return () => {
      active = false;
    };
  }, []);

  return (
    <span
      title="Total portfolio visits"
      className="inline-flex items-center gap-1.5 text-[12px] sm:text-[12.5px] text-[var(--subtle)] tabular-nums shrink-0"
    >
      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
      <span>{count !== null ? count.toLocaleString("en-US") : "—"}</span>
    </span>
  );
}
