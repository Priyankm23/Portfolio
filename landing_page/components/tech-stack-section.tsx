"use client";

import { Terminal } from "lucide-react";
import { motion } from "motion/react";
import { TECH_STACK } from "@/data/portfolio";

function BrandMark({ slug }: { slug?: string }) {
  if (!slug) {
    return (
      <Terminal className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--subtle)] shrink-0 transition-transform duration-200 group-hover:scale-110" />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-current shrink-0 text-[var(--muted)] group-hover:text-[var(--accent)] group-hover:scale-110 transition-all duration-200"
      style={{
        maskImage: `url(https://cdn.simpleicons.org/${slug})`,
        maskRepeat: "no-repeat",
        maskSize: "contain",
        maskPosition: "center",
        WebkitMaskImage: `url(https://cdn.simpleicons.org/${slug})`,
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskSize: "contain",
        WebkitMaskPosition: "center",
      }}
    />
  );
}

export function TechStackSection() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-7 sm:gap-8 pt-2">
      {TECH_STACK.map((group, idx) => {
        const isLastOnMobile = idx === TECH_STACK.length - 1;
        return (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`space-y-3 sm:space-y-3.5 ${
              isLastOnMobile ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <h3 className="text-[10.5px] sm:text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[var(--subtle)]">
              {group.category}
            </h3>

            <ul
              className={
                isLastOnMobile
                  ? "grid grid-cols-2 sm:grid-cols-1 gap-x-5 gap-y-2"
                  : "space-y-2"
              }
            >
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="group flex items-center gap-2 text-[12.5px] sm:text-[14px] text-[var(--body)] hover:text-[var(--accent-ink)] transition-colors"
                >
                  <BrandMark slug={item.slug} />
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        );
      })}
    </div>
  );
}
