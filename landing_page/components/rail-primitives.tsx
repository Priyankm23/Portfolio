import React from "react";

export function RailSection({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-[840px] border-x border-[var(--edge)] ${className}`}
    >
      {children}
    </section>
  );
}

export function HatchDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-w-[840px] border-t border-[var(--edge)]"
    />
  );
}

export function RailCrosshairs({
  position = "bottom",
}: {
  position?: "top" | "bottom";
}) {
  const yClass = position === "top" ? "-top-[6px]" : "-bottom-[6px]";
  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute ${yClass} -left-[6px] z-10 flex items-center justify-center w-3 h-3 text-[var(--subtle)] text-[13px] leading-none select-none`}
      >
        +
      </span>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute ${yClass} -right-[6px] z-10 flex items-center justify-center w-3 h-3 text-[var(--subtle)] text-[13px] leading-none select-none`}
      >
        +
      </span>
    </>
  );
}

/** Renders inline tech stack items separated by generously spaced muted slashes. */
export function TechStackInline({ items }: { items: string[] }) {
  return (
    <div className="mt-2 sm:mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] sm:text-[14px] leading-[20px] sm:leading-[22px] text-[var(--muted)]">
      {items.map((tech, idx) => (
        <span key={tech} className="inline-flex items-center gap-2.5">
          <span>{tech}</span>
          {idx < items.length - 1 && (
            <span aria-hidden="true" className="text-[var(--subtle)]/65">
              /
            </span>
          )}
        </span>
      ))}
    </div>
  );
}
