"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";
import type { ChapterMeta } from "@/lib/chapters";

type ChapterSectionProps = {
  id: string;
  chapter: ChapterMeta;
  children: ReactNode;
  className?: string;
  /** Taller chapters get more breathing room for cinematic pacing */
  tall?: boolean;
};

export function ChapterSection({
  id,
  chapter,
  children,
  className = "",
  tall = true,
}: ChapterSectionProps) {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [48, 0, 0, -32]);
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.88, 1],
    [0, 1, 1, 0.35],
  );
  const contentScale = useTransform(scrollYProgress, [0, 0.2], [0.98, 1]);

  return (
    <section
      ref={ref}
      id={id}
      className={`chapter-section relative scroll-mt-24 px-6 md:px-12 lg:px-20 ${
        tall ? "min-h-[85vh] py-28 lg:py-36" : "py-24 lg:py-32"
      } ${className}`}
    >
      {/* Ambient chapter glow */}
      <div className="chapter-glow pointer-events-none absolute inset-0" />

      <motion.div
        style={{
          y: contentY,
          opacity: contentOpacity,
          scale: contentScale,
        }}
        className="relative mx-auto max-w-6xl"
      >
        <header className="chapter-header mb-14 md:mb-20 lg:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4"
          >
            <span className="font-display text-4xl font-bold text-foreground/10 md:text-5xl">
              {chapter.number}
            </span>
            <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-accent/60 to-transparent" />
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
              Chapter {chapter.number}
            </span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-muted"
          >
            {chapter.label}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.85, delay: 0.15 }}
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground/90 md:text-3xl"
          >
            {chapter.title}
          </motion.h2>
        </header>

        {children}
      </motion.div>
    </section>
  );
}
