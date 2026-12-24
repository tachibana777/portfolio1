"use client";

import type { MouseEvent, ReactNode } from "react";

function handleMouseMove(event: MouseEvent<HTMLElement>) {
  const element = event.currentTarget;
  const bounds = element.getBoundingClientRect();
  element.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
  element.style.setProperty("--my", `${event.clientY - bounds.top}px`);
}

export function CardFrame({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <article
      onMouseMove={handleMouseMove}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-dashed border-neutral-800 bg-panel p-3 transition-[transform,border-color,box-shadow] [transition-duration:200ms,300ms,300ms] hover:-translate-y-[3px] hover:border-neutral-600 hover:shadow-[0_12px_30px_-24px_rgba(0,0,0,0.18)] dark:hover:shadow-[0_12px_30px_-24px_rgba(255,255,255,0.25)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(240px circle at var(--mx, 0px) var(--my, 0px), var(--spotlight-color), transparent 70%)",
        }}
      />
      {children}
    </article>
  );
}
