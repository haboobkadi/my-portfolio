"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { projects } from "@/lib/data";

type ProjectTimelineProps = {
  items: typeof projects;
  containerRef: React.RefObject<HTMLElement | null>;
};

const shortTitles: Record<string, string> = {
  "01": "IoT IDS",
  "02": "Rental Platform",
  "03": "Portfolio",
};

export function ProjectTimeline({ items, containerRef }: ProjectTimelineProps) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-32">
        <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
          Project timeline
        </p>

        <div className="relative pl-6">
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-border" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[7px] top-0 w-px origin-top bg-gradient-to-b from-accent to-indigo-500"
          />

          <ul className="space-y-10">
            {items.map((item) => (
              <li key={item.index} className="relative">
                <a
                  href={`#project-${item.index}`}
                  className="group flex items-start gap-4 transition-colors"
                >
                  <span className="relative z-10 mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border-2 border-border bg-background transition-all group-hover:border-accent group-hover:shadow-[0_0_12px_rgba(34,211,238,0.5)]">
                    <span className="h-1 w-1 rounded-full bg-accent opacity-0 transition-opacity group-hover:opacity-100" />
                  </span>
                  <div>
                    <span className="font-mono text-xs text-accent">
                      {item.index}
                    </span>
                    <p className="mt-0.5 text-sm font-medium text-foreground/90 transition-colors group-hover:text-accent">
                      {shortTitles[item.index] ?? item.title}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-muted">
                      {item.category}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
